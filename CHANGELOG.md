# Changelog

## 2.4.0 — 2026-12-23
- Added `data/iso15424_registry.json` cross-referencing ISO/IEC 15424:2025 `]cm` data carrier identifier codes against existing canonical records (29 entries; no duplicate symbologies added).
- Added `#iso15424` International Symbology Registry page to `site/index.html` and `site/app.js`.
- Wired `data/iso15424_registry.json` into `scripts/validate_database.py` and `scripts/build_site_data.py`.

## 2.3.0 — 2026-12-23
- Added machine-readable `data/coverage_audit.json` generated automatically by `scripts/audit_completeness.py`.
- Updated `coop-2-of-5` to record its `NEC 2 of 5` alias rather than creating a duplicate entry.
- Documented `UPU S10` and `DPD` parcel routing barcodes as Code 128 application profiles rather than separate optical symbologies.

## 2.2.0 — 2026-12-23
- Cross-diffed `data/symbologies.json` against `formats/taxonomy.json` and open-source ecosystems (`zint`, `bwipp`).
- Added 9 newly discovered/missing records: `flattermarken`, `patch-code`, `code-93i`, `dataglyphs`, `hcc2d`, `upnqr`, `cepnet`, `aztec-mesa`, and `codablock-a`.
- Total catalog expanded to **108 records** (**101** optical barcode records + **7** non-optical related technologies).

## 2.1.0 — 2026-12-23
- Added `scripts/audit_completeness.py` checking the Master Catalog checklist (now **93 / 93** items present).
- Added 13 previously missing records across `data/symbologies_1d.json`, `data/symbologies_2d.json`, and `data/symbologies_other.json`: `isbt-128`, `anker-code`, `usps-fim`, `cpc-4-state`, `data-matrix-ecc000-140`, `dmre`, `datastrip-2d`, `supercode`, `hccb`, `ocr-a`, `ocr-b`, `micr-e-13b`, and `cmc-7` (keeping OCR/MICR strictly under `Related Technology`, `is_barcode_symbology: false`).
- Added `MISSING_AND_UNCOVERED_FORMATS.md` documenting added items and remaining research-pending/excluded candidates.

## 2.0.0 — 2026-12-23
- Shallow-cloned and source-inspected all three primary repositories directly:
  - `PostalDecode@efa46d9` (**Apache-2.0**): **9 / 9** registered format IDs mapped to `.cpp` decoder files (`PRIMARY_REPO_POSTALDECODE.md`).
  - `universal-qr-barcode-reader@bc9a9a8` (**MIT**): **100 / 100** registered C API IDs mapped to `.cpp` decoder files (`PRIMARY_REPO_UNIVERSAL_QR.md`).
  - `universal-1d-barcode-decoder@3a0786d` (**MIT**): **81 / 81** registered C API IDs mapped to `.cpp` decoder files (`PRIMARY_REPO_UNIVERSAL_1D.md`).
- Rebuilt `data/primary_repos.json` (`schema_version: 2.0.0`) with complete enum IDs, decoder file paths, and 83-row master compatibility matrix.
- Upgraded `#repo/<id>` website pages with complete searchable/filterable format tables, enum IDs, decoder `.cpp` file paths, and inspected commit SHAs.

## 1.3.0 — 2026-12-23
- Added **three completely separate primary repository pages** (`#repo/postaldecode`, `#repo/universal-qr-barcode-reader`, `#repo/universal-1d-barcode-decoder`) in `site/index.html` and `site/app.js`, plus three independent per-format tables in `SCANNER_REPOSITORIES.md` and `data/primary_repos.json`.
- Updated `#compare-scanners` to display all three primary repositories individually alongside external open-source decoders.
- Added `Sythos/JS_Barcode_Universal` (MIT, zero runtime dependencies) to both `data/scanner_repositories.json` and `data/generator_repositories.json`, recording `Pharmacode` as write-only by design.
- Updated `WebReflection/barcode` with confirmed 1D (`EAN-13`, `EAN-8`, `UPC-A`, `UPC-E`, `Code 128`) and 2D (`QR`, `Data Matrix`, `Aztec`, `PDF417`) entries.
- Expanded `VALID_COMPAT_STATUS` in `scripts/validate_database.py`.

## 1.2.0 — 2026-12-23
- Added `data/gs1_validators.json` separating GS1 payload parsers/validators (`gs1/gs1-syntax-engine`, `gs1/gs1-syntax-dictionary`, `gs1/digital-link.js`) from optical scanners and image generators.
- Added `WebReflection/barcode` (MIT, WASM/WebGPU Workers) to scanner and generator inventories.
- Added GS1 Parsers/Validators section to the website (`#gs1`) and markdown matrices.
- Deduplicated `data/symbologies_1d.json` back to 40 unique 1D records after an editor buffer overwrite.
- Re-validated all datasets with 0 errors and 0 warnings.

## 1.1.0 — 2026-12-23
- Added verified gallery/image vs. direct camera integration distinctions for the 3 primary repositories (`PostalDecode`, `universal-qr-barcode-reader`, `universal-1d-barcode-decoder`).
- Expanded scanner inventory with Tapirscan, Quagga2, ZXing-JS (`@zxing/library`), and `html5-qrcode`, recording implementation types (Independent, Fork, Port, Wrapper, Commercial Sample).
- Expanded generator inventory with Nayuki QR Code Generator, `python-qrcode`, and Go `barcode` (`boombuler/barcode`).
- Added separate symbology records for distinct variants (`pharmacode-two-track`, `datalogic-2-of-5`, `coop-2-of-5`, `posicode`, `gs1-databar-truncated`, `gs1-databar-stacked`, `gs1-databar-stacked-omnidirectional`, `gs1-databar-expanded-stacked`, `swiss-qr-code`, `gs1-dotcode`) to eliminate all dangling reference warnings.
- Updated `SCANNER_REPOSITORIES.md`, `GENERATOR_REPOSITORIES.md`, and `site/app.js`.

## 1.0.0 — 2026-12-23
- Added structured JSON database under `data/` covering 1D, 2D, stacked, composite, postal, color, and related non-barcode technologies.
- Added JSON Schema (`data/schema/symbology.schema.json`) and automated validator (`scripts/validate_database.py`).
- Added separate research documents: `SCANNER_REPOSITORIES.md` and `GENERATOR_REPOSITORIES.md`.
- Added reference datasets and docs for standards, character sets, checksum algorithms, GS1 Application Identifiers, glossary, methodology, and sources.
- Added open-source governance files, GitHub issue/PR templates, and GitHub Actions CI workflow.
- Added responsive, offline-capable static documentation website (`site/`).
