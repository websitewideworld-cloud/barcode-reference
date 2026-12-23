# Barcode Details — Universal Barcode Knowledge Base

> **Every Barcode. Every Format. Every Detail.**

An open-source, evidence-backed technical reference repository covering 1D, 2D, stacked, composite, postal, color, and specialized barcode symbologies, alongside separate inventories of open-source scanner and generator ecosystems.

## Quick Links

- **Interactive Website:** Open [`site/index.html`](site/index.html) in any browser (works offline via `file://` and on GitHub Pages)
- **Scanner Repositories Research:** [`SCANNER_REPOSITORIES.md`](SCANNER_REPOSITORIES.md)
- **Generator Repositories Research:** [`GENERATOR_REPOSITORIES.md`](GENERATOR_REPOSITORIES.md)
- **Barcode Standards:** [`BARCODE_STANDARDS.md`](BARCODE_STANDARDS.md)
- **Technical Glossary:** [`BARCODE_GLOSSARY.md`](BARCODE_GLOSSARY.md)
- **Research Methodology:** [`RESEARCH_METHODOLOGY.md`](RESEARCH_METHODOLOGY.md)
- **Data Sources:** [`DATA_SOURCES.md`](DATA_SOURCES.md)
- **Data Schema:** [`DATA_SCHEMA.md`](DATA_SCHEMA.md)

## Legacy Taxonomy Files

- [1D Barcodes (Linear)](formats/1d-barcodes.txt)
- [2D Barcodes (Matrix & Stacked)](formats/2d-barcodes.txt)
- [QR Codes](formats/qr-codes.txt)
- [Machine-readable taxonomy](formats/taxonomy.json)
- [Verification sources](verification/sources.json)

## Primary Comparison Group

Compatibility columns are tracked separately for three owner repositories:

1. `universal-qr-barcode-reader` (C++17, MIT)
2. `PostalDecode` (C/C++)
3. `universal-1d-barcode-decoder` (C++17)

See [`data/primary_repos.json`](data/primary_repos.json) and [`SCANNER_REPOSITORIES.md`](SCANNER_REPOSITORIES.md) for current verification status.

## Structured Database (`data/`)

All records are stored as validated JSON under `data/`:

- `data/categories.json`
- `data/symbologies_1d.json`, `data/symbologies_2d.json`, `data/symbologies_other.json` → merged into `data/symbologies.json`
- `data/primary_repos.json`
- `data/scanner_repositories.json`
- `data/generator_repositories.json`
- `data/standards.json`, `data/character_sets.json`, `data/checksums.json`, `data/gs1_reference.json`, `data/glossary.json`

## Validation & Build

```bash
python scripts/verify_taxonomy.py
python scripts/validate_database.py
python scripts/build_site_data.py
```

## Contributing & License

Contributions are welcome — see [`CONTRIBUTING.md`](CONTRIBUTING.md) and [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md).  
Original code and documentation are released under the [MIT License](LICENSE). Third-party specifications, names, and trademarks remain the property of their respective owners.
