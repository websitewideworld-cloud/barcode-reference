#!/usr/bin/env python3
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TAXONOMY = ROOT / "formats" / "taxonomy.json"
TXT_FILES = [
    ("1D Barcodes (Linear)", ROOT / "formats" / "1d-barcodes.txt"),
    ("2D Barcodes (Matrix & Stacked)", ROOT / "formats" / "2d-barcodes.txt"),
    ("QR Codes", ROOT / "formats" / "qr-codes.txt"),
]
REQUIRED = ["1D Barcodes (Linear)", "2D Barcodes (Matrix & Stacked)", "QR Codes"]
ESSENTIAL_FAMILIES = ["EAN/UPC Family", "Code 128 Family", "GS1 DataBar Family", "Data Matrix Family", "PDF417 Family", "GS1 Composite Family", "Standard QR Code Family"]

def parse_txt(path):
    sections, category, family = [], None, None
    for raw in path.read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        if not line or line.startswith("#"): continue
        if line in REQUIRED:
            category, family = line, None; sections.append((category, []))
        elif line.endswith(" Family") or line in {"Linked and Application-Specific 2D", "Color and Proprietary 2D", "Specialized and Legacy Linear"}:
            family = line
            if not sections: raise ValueError(f"{path}: family before category")
            sections[-1][1].append((family, []))
        elif line.startswith("├") or line.startswith("└"):
            if not sections or family is None: raise ValueError(f"{path}: format before family")
            sections[-1][1][-1][1].append(line[4:])
        else: raise ValueError(f"{path}: invalid names-only line: {line}")
    return sections

def main():
    errors = []
    print("BARCODE & QR TAXONOMY VALIDATION")
    try:
        data = json.loads(TAXONOMY.read_text(encoding="utf-8")); print("[PASS] JSON syntax")
    except Exception as exc:
        print(f"[FAIL] JSON syntax: {exc}"); return 1
    categories = data.get("categories")
    if not isinstance(categories, list) or [c.get("name") for c in categories] != REQUIRED:
        errors.append("Category order or required categories are incorrect")
    else: print("[PASS] Category ordering")
    family_names, format_locations, json_sections = [], {}, []
    for category in categories or []:
        families = category.get("families")
        if not isinstance(families, list) or not families: errors.append(f"Empty or invalid families in {category.get('name')}"); continue
        cat_sections = []
        for family in families:
            name, formats = family.get("name"), family.get("formats")
            if name in family_names: errors.append(f"Duplicate family: {name}")
            family_names.append(name)
            if not isinstance(formats, list) or not formats: errors.append(f"Empty format array: {name}")
            if len(formats) != len(set(formats)): errors.append(f"Duplicate format in family: {name}")
            cat_sections.append((name, formats))
            for fmt in formats:
                if fmt in format_locations: errors.append(f"Duplicate format across families: {fmt}")
                format_locations[fmt] = f"{category.get('name')} / {name}"
        json_sections.append((category.get("name"), cat_sections))
    if not errors: print("[PASS] Family validation"); print("[PASS] Duplicate detection")
    for category_name, path in TXT_FILES:
        try:
            parsed = parse_txt(path)
            expected = next(x[1] for x in json_sections if x[0] == category_name)
            actual = next(x[1] for x in parsed if x[0] == category_name)
            if expected != actual: errors.append(f"TXT/JSON parity mismatch: {path.name}")
        except Exception as exc: errors.append(str(exc))
    if not errors: print("[PASS] TXT/JSON parity")
    if not all(f in set(family_names) for f in ESSENTIAL_FAMILIES): errors.append("Missing essential GS1/ISO family")
    else: print("[PASS] GS1 and ISO family coverage")
    if "Code One Family" not in set(family_names) or "QR Codes" not in {c.get("name") for c in categories}: errors.append("Open-source ecosystem coverage is missing")
    else: print("[PASS] Open-source ecosystem coverage")
    if errors:
        print("[FAIL] Validation errors")
        for error in errors: print(f" - {error}")
        print("RESULT: FAIL"); return 1
    print(f"Families: {len(family_names)}"); print(f"Unique formats: {len(format_locations)}"); print("RESULT: PASS"); return 0

if __name__ == "__main__": sys.exit(main())
