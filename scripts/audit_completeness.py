#!/usr/bin/env python3
"""Audit data/symbologies.json against the Universal Barcode Master Catalog checklist."""
import json
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SYMS_PATH = ROOT / "data" / "symbologies.json"

MANDATORY_ITEMS = [
    # 1D
    ("UPC-A", ["upc-a"]),
    ("UPC-E", ["upc-e"]),
    ("EAN-8", ["ean-8"]),
    ("EAN-13", ["ean-13"]),
    ("EAN-2", ["ean-2"]),
    ("EAN-5", ["ean-5"]),
    ("Code 11", ["code-11"]),
    ("Standard 2 of 5", ["standard-2-of-5"]),
    ("Interleaved 2 of 5", ["interleaved-2-of-5"]),
    ("IATA 2 of 5", ["iata-2-of-5"]),
    ("Matrix 2 of 5", ["matrix-2-of-5"]),
    ("Datalogic 2 of 5", ["datalogic-2-of-5"]),
    ("Code 39", ["code-39"]),
    ("Code 39 Extended", ["code-39-extended"]),
    ("Code 32", ["code-32"]),
    ("Code 93", ["code-93"]),
    ("Code 93 Extended", ["code-93-extended"]),
    ("Code 128", ["code-128"]),
    ("GS1-128", ["gs1-128"]),
    ("ISBT 128", ["isbt-128"]),
    ("Codabar", ["codabar"]),
    ("MSI Plessey", ["msi-plessey"]),
    ("Plessey", ["plessey"]),
    ("Anker Code", ["anker-code"]),
    ("Telepen", ["telepen"]),
    ("Telepen Numeric", ["telepen-numeric"]),
    ("Pharmacode One-Track", ["pharmacode"]),
    ("Pharmacode Two-Track", ["pharmacode-two-track"]),
    ("Channel Code", ["channel-code"]),
    ("PosiCode", ["posicode"]),
    ("BC412", ["bc412"]),
    ("DX Film Edge", ["dx-film-edge"]),
    ("GS1 DataBar Omnidirectional", ["gs1-databar-omnidirectional"]),
    ("GS1 DataBar Truncated", ["gs1-databar-truncated"]),
    ("GS1 DataBar Stacked", ["gs1-databar-stacked"]),
    ("GS1 DataBar Stacked Omnidirectional", ["gs1-databar-stacked-omnidirectional"]),
    ("GS1 DataBar Limited", ["gs1-databar-limited"]),
    ("GS1 DataBar Expanded", ["gs1-databar-expanded"]),
    ("GS1 DataBar Expanded Stacked", ["gs1-databar-expanded-stacked"]),
    # Postal
    ("POSTNET", ["postnet"]),
    ("PLANET", ["planet"]),
    ("USPS IMb", ["usps-imb"]),
    ("USPS FIM", ["usps-fim"]),
    ("Australia Post 4-State", ["australia-post-4-state"]),
    ("RM4SCC", ["rm4scc"]),
    ("Royal Mail Mailmark", ["royal-mail-mailmark-4-state"]),
    ("KIX", ["kix"]),
    ("Japan Post", ["japan-post"]),
    ("Korea Post", ["korean-postal-authority"]),
    ("Deutsche Post Identcode", ["deutsche-post-identcode"]),
    ("Deutsche Post Leitcode", ["deutsche-post-leitcode"]),
    ("Canada Post CPC 4-State", ["cpc-4-state"]),
    # 2D Matrix & Color
    ("QR Code Model 1", ["qr-code-model-1"]),
    ("QR Code Model 2", ["qr-code-model-2"]),
    ("Micro QR", ["micro-qr"]),
    ("rMQR", ["rmqr"]),
    ("SQRC", ["sqrc"]),
    ("Frame QR", ["frame-qr"]),
    ("iQR Code", ["iqr-code"]),
    ("Data Matrix ECC 200", ["data-matrix-ecc200"]),
    ("Data Matrix ECC 000-140", ["data-matrix-ecc000-140"]),
    ("DMRE", ["dmre"]),
    ("Aztec Code", ["aztec-code"]),
    ("Aztec Rune", ["aztec-rune"]),
    ("MaxiCode", ["maxicode"]),
    ("Han Xin Code", ["han-xin-code"]),
    ("Grid Matrix", ["grid-matrix"]),
    ("DotCode", ["dotcode"]),
    ("JAB Code", ["jab-code"]),
    ("Ultracode", ["ultracode"]),
    ("Code One", ["code-one"]),
    ("VeriCode", ["vericode"]),
    ("CP Code", ["cp-code"]),
    ("Datastrip 2D", ["datastrip-2d"]),
    ("SuperCode", ["supercode"]),
    ("Microsoft Tag / HCCB", ["hccb"]),
    # Stacked & Composite
    ("PDF417", ["pdf417"]),
    ("Compact PDF417", ["compact-pdf417"]),
    ("MicroPDF417", ["micropdf417"]),
    ("Code 16K", ["code-16k"]),
    ("Code 49", ["code-49"]),
    ("Codablock F", ["codablock-f"]),
    ("TLC-39", ["tlc-39"]),
    ("GS1 Composite CC-A", ["gs1-composite-cc-a"]),
    ("GS1 Composite CC-B", ["gs1-composite-cc-b"]),
    ("GS1 Composite CC-C", ["gs1-composite-cc-c"]),
    # Related non-barcode technologies
    ("DPM Profile", ["dpm-profile"]),
    ("RFID UHF", ["rfid-uhf"]),
    ("NFC", ["nfc-integration"]),
    ("OCR-A", ["ocr-a"]),
    ("OCR-B", ["ocr-b"]),
    ("MICR E-13B", ["micr-e-13b"]),
    ("CMC-7", ["cmc-7"]),
]


def main() -> int:
    data = json.loads(SYMS_PATH.read_text(encoding="utf-8"))
    syms = data["symbologies"]
    ids = {s["id"] for s in syms}

    cat_counts = Counter(s["category"] for s in syms)
    optical = sum(1 for s in syms if s.get("is_barcode_symbology"))
    non_optical = len(syms) - optical

    missing = []
    for label, id_list in MANDATORY_ITEMS:
        if not any(i in ids for i in id_list):
            missing.append(label)

    print("UNIVERSAL BARCODE MASTER CATALOG AUDIT")
    print(f"Total records: {len(syms)}")
    print(f"Optical barcode records: {optical}")
    print(f"Related non-optical technologies: {non_optical}")
    print("By category:")
    for k, v in sorted(cat_counts.items()):
        print(f"  - {k}: {v}")
    print(f"Checklist covered: {len(MANDATORY_ITEMS) - len(missing)} / {len(MANDATORY_ITEMS)}")
    if missing:
        print("Missing from database:")
        for m in missing:
            print(f"  - {m}")
    else:
        print("All mandatory checklist items present!")
    report = {
        "schema_version": "1.0.0",
        "audited_at": "2026-12-23",
        "total_records": len(syms),
        "optical_barcode_records": optical,
        "related_non_optical_technologies": non_optical,
        "by_category": dict(sorted(cat_counts.items())),
        "mandatory_checklist_total": len(MANDATORY_ITEMS),
        "mandatory_checklist_covered": len(MANDATORY_ITEMS) - len(missing),
        "missing": missing,
        "classification_notes": [
            "NEC 2 of 5 is an alias of COOP 2 of 5 (grouped under coop-2-of-5, not duplicated).",
            "UPU S10 is a 13-character tracking identifier carried over Code 128 (application format, not a separate symbology).",
            "DPD parcel routing barcode is an application profile carried over Code 128 (~28 chars, not a separate symbology)."
        ]
    }
    report_path = ROOT / "data" / "coverage_audit.json"
    report_path.write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Wrote {report_path.relative_to(ROOT).as_posix()}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
