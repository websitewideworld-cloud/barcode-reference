# Data Schema

Authoritative JSON Schema: [`data/schema/symbology.schema.json`](data/schema/symbology.schema.json).

## Directory Layout
- `data/categories.json` — Top-level category taxonomy (1D, 2D, Stacked, Composite, Postal, Color, Specialized, Related Technology).
- `data/symbologies_1d.json` — Linear / 1D symbology records.
- `data/symbologies_2d.json` — Matrix / 2D and Color symbology records.
- `data/symbologies_other.json` — Stacked, Composite, Postal, and Related Technology records.
- `data/symbologies.json` — Combined generated catalogue (produced by `scripts/build_site_data.py`).
- `data/primary_repos.json` — Metadata and compatibility matrix for the 3 primary repositories.
- `data/scanner_repositories.json` — Open-source scanner library inventory (plus segregated commercial sample reference).
- `data/generator_repositories.json` — Open-source generator library inventory.
- `data/standards.json` — ISO/IEC, GS1, AIM, and postal standards.
- `data/character_sets.json` — Character sets, ECI, FNC1, Code 128 A/B/C.
- `data/checksums.json` — Checksum and error-correction algorithms.
- `data/gs1_reference.json` — GS1 Application Identifiers and carrier mappings.
- `data/glossary.json` — Technical glossary.

## Validation Commands
```bash
python scripts/verify_taxonomy.py
python scripts/validate_database.py
python scripts/build_site_data.py
```
