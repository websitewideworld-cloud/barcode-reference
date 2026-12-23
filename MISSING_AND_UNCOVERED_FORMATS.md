# Missing and Uncovered Formats Audit

**Last audited:** 2026-12-23  
**Audit script:** `python scripts/audit_completeness.py`

## 1. Added in v2.1.0 (Previously Missing — Now Present)

| Format | Category | Standard | Status | Notes |
|---|---|---|---|---|
| ISBT 128 | 1D (Code 128 profile) | ICCBBA / ISO/IEC 15417 | Added (`isbt-128`) | Blood, tissue, cellular therapy |
| Anker Code | 1D (legacy) | Anker Werke (obsolete) | Added (`anker-code`) | Pre-EAN European POS |
| USPS FIM | Postal | USPS DMM | Added (`usps-fim`) | 5 fixed patterns (A–E) |
| Canada Post CPC 4-State | Postal | Canada Post | Added (`cpc-4-state`) | Limited verification (spec not public) |
| Data Matrix ECC 000–140 | 2D (legacy) | Legacy RVSI/Acuity | Added (`data-matrix-ecc000-140`) | Odd-dimension convolutional EC (deprecated) |
| DMRE | 2D | ISO/IEC 21471:2020 | Added (`dmre`) | Extended rectangular Data Matrix |
| Datastrip 2D | 2D (proprietary) | Datastrip / Cauzin | Added (`datastrip-2d`) | Historical paper binary strips |
| SuperCode | 2D (historical) | Public domain (1994) | Added (`supercode`) | Limited verification |
| Microsoft Tag / HCCB | Color (proprietary) | Microsoft (discontinued 2015) | Added (`hccb`) | 4/8-color triangle grid |
| OCR-A | Related Technology (non-barcode) | ISO 1073-1:1976 | Added (`ocr-a`) | Optical font, NOT a barcode |
| OCR-B | Related Technology (non-barcode) | ISO 1073-2:1976 | Added (`ocr-b`) | MRZ optical font, NOT a barcode |
| MICR E-13B | Related Technology (non-barcode) | ISO 1004-1:2013 | Added (`micr-e-13b`) | Magnetic ink check font, NOT a barcode |
| CMC-7 | Related Technology (non-barcode) | ISO 1004-2:2013 | Added (`cmc-7`) | Magnetic ink check font, NOT a barcode |

## 2. Still Research-Pending / Intentionally Excluded

| Candidate | Reason | Priority |
|---|---|---|
| Bokode | Experimental MIT optical lens-array micro-tag (not a mainstream passive symbology) | Low |
| DMRC Code | Insufficient independent normative specification retrieved in this session | Low |
| Codablock A | Legacy variant grouped under `codablock-f` record | Low |
| Code 93i | Variant grouped under `code-93` record | Low |
| LOGMARS | Application profile grouped under `code-39` record | Low |
| ArUco / AprilTag | Computer vision fiducial markers, intentionally outside barcode catalog | Excluded |
| CM Code | No primary source retrieved; excluded rather than fabricated | Excluded |

## 3. Added in v2.2.0 (Independent Taxonomy & Ecosystem Cross-Diff)

| Format | Category | Standard | Status |
|---|---|---|---|
| Flattermarken | Specialized | European printing/bookbinding | Added (`flattermarken`) |
| Patch Code | Specialized | Kodak Document Imaging Control | Added (`patch-code`) |
| Code 93i | 1D | AIM USS-Code 93i | Added (`code-93i`) |
| DataGlyphs | 2D (proprietary) | Xerox PARC (1990s) | Added (`dataglyphs`) |
| HCC2D | Color | Experimental QR extension | Added (`hcc2d`) |
| UPNQR | 2D (app profile) | ZBS Slovenia (QR V15-M, ISO-8859-2) | Added (`upnqr`) |
| CEPNet | Postal | Correios Brazil (POSTNET-derived) | Added (`cepnet`) |
| Aztec Mesa | Composite | AIM / Aztec extension | Added (`aztec-mesa`) |
| Codablock A | Stacked (legacy) | AIM ISS-Codablock A | Added (`codablock-a`) |

## 4. Classification Audit Notes (v2.3.0 — Avoided Duplicate Inflation)

| Candidate | Finding | Action |
|---|---|---|
| NEC 2 of 5 | Same symbology as COOP 2 of 5 | Added alias to `coop-2-of-5` (no duplicate) |
| UPU S10 | 13-character tracking identifier carried inside Code 128 | Classified as application format (not a separate symbology) |
| DPD Parcel Barcode | Carrier routing payload (~28 chars) carried inside Code 128 | Classified as application profile (not a separate symbology) |
