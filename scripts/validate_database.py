#!/usr/bin/env python3
"""Validate all structured JSON datasets in data/ for Barcode Details."""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"

VALID_CATEGORIES = {
    "1D", "2D", "Stacked", "Composite", "Postal", "Color", "Specialized", "Related Technology"
}
VALID_LENGTH_TYPES = {"fixed", "variable", "fixed-set", "not-applicable"}
VALID_CHECK_DIGITS = {"required", "optional", "absent", "per-variant", "not-applicable"}
VALID_VERIFICATION = {
    "Verified (standard)", "Verified (ecosystem)", "Limited verification", "Documented (proprietary)", "Unknown"
}
VALID_COMPAT_STATUS = {
    "Verified",
    "Verified by independent fixture",
    "Verified by upstream test",
    "Implemented / Not independently tested",
    "Implemented and independently verified",
    "Implemented, verification limited",
    "Documented by upstream",
    "Partial support",
    "Partial",
    "Read-only",
    "Write-only",
    "Unsupported",
    "Requires frontend integration",
    "Unknown",
    "Not independently tested",
    "Proprietary restriction",
}

REQUIRED_SYMBOLOGY_FIELDS = [
    "id", "name", "category", "family", "standard", "is_barcode_symbology",
    "numeric_support", "uppercase_support", "lowercase_support",
    "alphanumeric_support", "special_characters", "ascii_support",
    "unicode_support", "binary_support", "character_encoding",
    "input_length", "length_type", "capacity", "encoding_modes",
    "checksum", "error_correction", "check_digit", "orientation",
    "color_support", "gs1_support", "applications", "verification_status",
    "source_ids",
]


def load_json(path: Path):
    return json.loads(path.read_text(encoding="utf-8"))


def main() -> int:
    errors = []
    warnings = []

    print("BARCODE DETAILS DATABASE VALIDATION")
    json_files = [
        "categories.json",
        "primary_repos.json",
        "scanner_repositories.json",
        "generator_repositories.json",
        "standards.json",
        "character_sets.json",
        "checksums.json",
        "gs1_reference.json",
        "gs1_validators.json",
        "iso15424_registry.json",
        "glossary.json",
        "symbologies_1d.json",
        "symbologies_2d.json",
        "symbologies_other.json",
    ]
    loaded = {}
    for fname in json_files:
        p = DATA / fname
        if not p.exists():
            errors.append(f"Missing required data file: data/{fname}")
            continue
        try:
            loaded[fname] = load_json(p)
        except Exception as exc:
            errors.append(f"Invalid JSON in data/{fname}: {exc}")

    if errors:
        for e in errors:
            print(f"[FAIL] {e}")
        return 1

    print(f"[PASS] Parsed {len(loaded)} JSON dataset files")

    # Known reference IDs from standards.json + scanner/generator repos + legacy sources
    known_source_ids = {s["id"] for s in loaded["standards.json"]["standards"]}
    known_source_ids.update(r["id"] for r in loaded["scanner_repositories.json"]["repositories"])
    known_source_ids.update(r["id"] for r in loaded["generator_repositories.json"]["repositories"])
    known_source_ids.update({"bc412-guide", "tlc39-doc", "cp-code-ref"})

    # Merge and validate symbologies
    all_symbologies = []
    for fname in ["symbologies_1d.json", "symbologies_2d.json", "symbologies_other.json"]:
        all_symbologies.extend(loaded[fname]["symbologies"])

    seen_ids = set()
    id_pattern = re.compile(r"^[a-z0-9-]+$")
    for sym in all_symbologies:
        sid = sym.get("id", "<missing>")
        if not id_pattern.match(sid):
            errors.append(f"Invalid symbology id format: {sid}")
        if sid in seen_ids:
            errors.append(f"Duplicate symbology id: {sid}")
        seen_ids.add(sid)

        for field in REQUIRED_SYMBOLOGY_FIELDS:
            if field not in sym:
                errors.append(f"Symbology '{sid}' missing required field '{field}'")

        if sym.get("category") not in VALID_CATEGORIES:
            errors.append(f"Symbology '{sid}' invalid category: {sym.get('category')}")
        if sym.get("length_type") not in VALID_LENGTH_TYPES:
            errors.append(f"Symbology '{sid}' invalid length_type: {sym.get('length_type')}")
        if sym.get("check_digit") not in VALID_CHECK_DIGITS:
            errors.append(f"Symbology '{sid}' invalid check_digit: {sym.get('check_digit')}")
        if sym.get("verification_status") not in VALID_VERIFICATION:
            errors.append(f"Symbology '{sid}' invalid verification_status: {sym.get('verification_status')}")

        for src in sym.get("source_ids", []):
            if src not in known_source_ids:
                warnings.append(f"Symbology '{sid}' references unknown source_id '{src}'")

    # Validate primary repo compatibility statuses
    primary = loaded["primary_repos.json"]
    repo_ids = {r["id"] for r in primary["repositories"]}
    if len(repo_ids) != 3:
        errors.append(f"Expected 3 primary repositories, found {len(repo_ids)}")
    for sid, statuses in primary["compatibility_matrix"].items():
        if sid not in seen_ids:
            errors.append(f"primary_repos.json matrix references unknown symbology '{sid}'")
        for rid, status in statuses.items():
            if rid not in repo_ids:
                errors.append(f"primary_repos.json matrix references unknown repo '{rid}'")
            if status not in VALID_COMPAT_STATUS:
                errors.append(f"Invalid primary compatibility status '{status}' for {sid}/{rid}")

    # Validate scanner & generator format references
    for label, fname in [("scanner", "scanner_repositories.json"), ("generator", "generator_repositories.json")]:
        for repo in loaded[fname]["repositories"]:
            if "is_open_source" not in repo:
                errors.append(f"{label} repo '{repo.get('id')}' missing is_open_source boolean")
            for list_key in ("supported_1d", "supported_2d", "supported_postal", "partial_formats", "read_only_formats"):
                for sid in repo.get(list_key, []):
                    if sid not in seen_ids:
                        warnings.append(f"{label} repo '{repo['id']}' {list_key} references '{sid}' not in core symbology records")

    # Validate required markdown docs exist
    required_docs = [
        "README.md", "LICENSE", "CONTRIBUTING.md", "CODE_OF_CONDUCT.md",
        "SECURITY.md", "CHANGELOG.md", "CITATION.cff", "AUTHORS.md",
        "SCANNER_REPOSITORIES.md", "GENERATOR_REPOSITORIES.md",
        "BARCODE_STANDARDS.md", "BARCODE_GLOSSARY.md",
        "RESEARCH_METHODOLOGY.md", "DATA_SOURCES.md", "DATA_SCHEMA.md",
    ]
    for doc in required_docs:
        if not (ROOT / doc).exists():
            warnings.append(f"Required open-source doc not yet present: {doc}")

    print(f"[INFO] Symbologies validated: {len(all_symbologies)}")
    print(f"[INFO] Optical barcode symbologies: {sum(1 for s in all_symbologies if s.get('is_barcode_symbology'))}")
    print(f"[INFO] Related non-barcode technologies: {sum(1 for s in all_symbologies if not s.get('is_barcode_symbology'))}")
    print(f"[INFO] Scanner repos: {len(loaded['scanner_repositories.json']['repositories'])}")
    print(f"[INFO] Generator repos: {len(loaded['generator_repositories.json']['repositories'])}")
    print(f"[INFO] Standards: {len(loaded['standards.json']['standards'])}")
    print(f"[INFO] GS1 parser/validator repos: {len(loaded['gs1_validators.json']['repositories'])}")
    print(f"[INFO] ISO/IEC 15424:2025 entries: {len(loaded['iso15424_registry.json']['entries'])}")

    for w in warnings:
        print(f"[WARN] {w}")

    if errors:
        for e in errors:
            print(f"[FAIL] {e}")
        print("RESULT: FAIL")
        return 1

    print("RESULT: PASS")
    return 0


if __name__ == "__main__":
    sys.exit(main())
