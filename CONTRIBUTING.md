# Contributing to Barcode Details

Thank you for helping keep Barcode Details accurate and useful for developers worldwide.

## Before You Open a Pull Request
1. Follow [`RESEARCH_METHODOLOGY.md`](RESEARCH_METHODOLOGY.md) — never guess technical values or copy marketing claims without source verification.
2. Edit the authoritative JSON files in `data/` rather than generated files (`data/symbologies.json` and `site/data.js`).
3. Keep scanner and generator inventories strictly separate (`SCANNER_REPOSITORIES.md` vs. `GENERATOR_REPOSITORIES.md`).
4. Run all checks locally:
   ```bash
   python scripts/verify_taxonomy.py
   python scripts/validate_database.py
   python scripts/build_site_data.py
   ```
5. Record the source URL, access date, and verification level in your PR description.

## Adding a Symbology
- Verify it is a real, documented optical symbology (not a payload format or fiducial marker).
- Add it to `data/symbologies_1d.json`, `data/symbologies_2d.json`, or `data/symbologies_other.json` conforming to `data/schema/symbology.schema.json`.
- Distinguish user input length, encoded length, symbol capacity, and check digits explicitly.
