# Barcode Technical Glossary

Machine-readable source: [`data/glossary.json`](data/glossary.json).

- **Module (X-dimension):** Narrowest element (bar, space, or matrix cell) in a barcode symbol.
- **Quiet Zone:** Clear unprinted margin required around a symbol so scanners distinguish finder/guard patterns from background graphics.
- **Symbology:** Standardized optical encoding scheme specifying geometry, character sets, framing, and error detection/correction.
- **Check Digit / Checksum:** Calculated character(s) or codeword(s) added to detect transcription or scanning errors.
- **Error Correction (EC):** Redundant codewords (typically Reed-Solomon or LDPC) enabling damaged symbols to be reconstructed mathematically.
- **Finder Pattern:** Distinctive geometric marker (QR corner squares, Aztec bullseye, Data Matrix solid L-border) used to locate and orient a 2D symbol.
- **Timing / Clock Pattern:** Alternating dark/light modules defining module pitch and sampling grid.
- **FNC1 (Function Code 1):** Control codeword marking GS1 element string framing or separating variable-length AI fields.
- **ECI (Extended Channel Interpretation):** Escape mechanism declaring payload character encoding (e.g., `000026` = UTF-8).
- **GS1 Digital Link:** HTTPS URI syntax embedding GS1 keys (GTIN, lot, expiry, serial) inside web links carried by standard QR Code or Data Matrix symbols.
- **DPM (Direct Part Marking):** Permanent marking directly onto metal, plastic, or glass (laser etching, dot peening). Not a separate symbology.
- **Codeword:** Unit of data or error correction (8-bit byte in QR/Data Matrix; base-929 value in PDF417).
- **Self-Checking Symbology:** Symbology where a single print defect within one character cannot turn it into another valid character.
- **Continuous vs. Discrete:** Continuous symbologies leave no inter-character gap; discrete symbologies separate characters with non-data gaps.
- **4-State Postal Barcode:** Height-modulated symbol with 4 bar states: Tracker (T), Ascender (A), Descender (D), Full (F).
- **Structured Append:** Splitting a large payload across multiple linked symbols.
- **AIM Code Identifier:** 3-character prefix (`]` + letter + modifier) emitted by scanners to identify decoded symbology and mode.
