# Generator Repositories Research

**Last verified:** 2026-12-23  
**Scope:** Open-source barcode **encoding / generation** libraries and CLI writers. Decoding/scanning capabilities are documented separately in [`SCANNER_REPOSITORIES.md`](SCANNER_REPOSITORIES.md).

---

### 1. Zint Barcode Generator (`libzint`)

- **Overview:** Comprehensive open-source C barcode encoding suite with library (`libzint`), CLI (`zint`), and Qt GUI (Zint Barcode Studio) covering 50+ symbologies.
- **GitHub URL:** https://github.com/zint/zint
- **Official docs:** https://www.zint.org.uk/
- **License:** BSD-3-Clause (`libzint` core; check frontend/utility licensing separately)
- **Languages:** C, Qt/C++ (GUI)
- **Platforms:** Linux, macOS, Windows
- **Maintenance status:** Active
- **Color generation:** Yes
- **GS1 support:** Full (GS1-128, GS1 DataBar, GS1 DataMatrix, GS1 QR, GS1 DotCode, GS1 Composite)
- **Output formats:** SVG, EPS, EMF, PNG, BMP, GIF, TIF/TIFF, PCX
- **Encoding API / CLI:** `ZBarcode_Create()`, `ZBarcode_Encode()`, `ZBarcode_Print()`, `zint` CLI
- **Dependencies:** Core minimal; `libpng`/`zlib` optional for PNG; Qt for GUI
- **Verification evidence:** Official GitHub repository and Zint user manual

| Category | Supported Symbologies (selected) | Verification |
|---|---|---|
| 1D Linear | Code 11, Code 128, GS1-128, Code 39/Ext/32, Code 93, EAN-8/13, UPC-A/E, Codabar, MSI, Plessey, Telepen, Pharmacode 1/2-Track, PZN, Standard/ITF/ITF-14/IATA/Matrix 2 of 5, Channel Code, all GS1 DataBar variants | Official manual |
| 2D / Matrix | QR Code, Micro QR, rMQR, Data Matrix ECC 200, GS1 DataMatrix, Aztec & Rune, PDF417/Compact/Micro, MaxiCode, Han Xin, Grid Matrix, DotCode/GS1 DotCode, Code One, Code 49, Code 16K, Codablock F, Ultracode, GS1 Composite CC-A/B/C | Official manual |
| Postal | USPS IMb, POSTNET, PLANET, RM4SCC, Mailmark, Australia Post, Japan Post, Korea Post, KIX, Identcode, Leitcode | Official manual |

---

### 2. BWIPP (Barcode Writer in Pure PostScript)

- **Overview:** Industry-standard pure PostScript Level 2 generator supporting 100+ symbologies, wrapped across many language ecosystems (`bwip-js`, `treepoem`, LaTeX `pst-barcode`).
- **GitHub URL:** https://github.com/bwipp/postscriptbarcode
- **Official docs:** https://bwipp.terryburton.co.uk/
- **License:** MIT
- **Languages:** PostScript Level 2
- **Platforms:** Cross-platform (Ghostscript, PostScript printers, RIPs)
- **Maintenance status:** Active
- **Color generation:** Yes
- **GS1 support:** Extensive (GS1-128, DataBar, DataMatrix, QR, Composite)
- **Output formats:** PostScript (EPS/PDF via Ghostscript or Distiller)
- **Encoding API:** PostScript `barcode` procedure dispatch
- **Dependencies:** PostScript Level 2 interpreter
- **Verification evidence:** Official `bwipp/postscriptbarcode` repository and documentation

| Category | Supported Symbologies (selected) | Verification |
|---|---|---|
| 1D Linear | Code 11, 128, GS1-128, 39/Ext/32, 93/Ext, EAN-2/5/8/13, UPC-A/E, Codabar, MSI, Plessey, Telepen, Pharmacode 1/2-Track, PZN, BC412, 2 of 5 family, COOP 2 of 5, Channel Code, PosiCode, GS1 DataBar family | Official docs |
| 2D / Matrix | QR Code, Micro QR, rMQR, Swiss QR, Data Matrix ECC 200, GS1 DataMatrix, Aztec/Rune, PDF417/Compact/Micro, MaxiCode, Han Xin, DotCode, Code One, Code 49, Code 16K, Codablock F, Ultracode, GS1 Composite, TLC-39 | Official docs |
| Postal | USPS IMb, POSTNET, PLANET, RM4SCC, Mailmark, Australia Post, Japan Post, KIX, Identcode, Leitcode | Official docs |

---

### 3. `bwip-js`

- **Overview:** Pure JavaScript port/translation of BWIPP supporting 100+ barcode types in Node.js, browsers, and React Native.
- **GitHub URL:** https://github.com/metafloor/bwip-js
- **Official docs:** https://bwip-js.metafloor.com/
- **License:** MIT
- **Languages:** JavaScript (with TypeScript definitions)
- **Platforms:** Node.js, Browser, React Native, Generic JS
- **Maintenance status:** Active (`v4.11.x`)
- **Color generation:** Yes
- **GS1 support:** Inherits full BWIPP GS1 suite
- **Output formats:** PNG (Node/RN), SVG (all platforms), HTML5 Canvas (browser)
- **Encoding API:** `bwipjs.toBuffer()`, `bwipjs.toSVG()`, `bwipjs.toCanvas()`
- **Dependencies:** Zero external core runtime dependencies
- **Verification evidence:** Official GitHub repository and npm scoped packages (`@bwip-js/*`)

---

### 4. OkapiBarcode

- **Overview:** Pure Java barcode generator written in Java based on Zint's encoding algorithms, supporting 50+ standards.
- **GitHub URL:** https://github.com/woo-j/OkapiBarcode
- **License:** Apache-2.0
- **Languages:** Java
- **Platforms:** JVM (Linux, macOS, Windows)
- **Maintenance status:** Active (Maven Central rolling releases)
- **Color generation:** Yes
- **GS1 support:** GS1-128, GS1 DataBar, GS1 Composite, GS1 DataMatrix
- **Output formats:** SVG, EPS, Java2D / `BufferedImage` (PNG/JPEG/etc.)
- **Encoding API:** Java `Symbol` classes + `Java2DRenderer` / `SvgRenderer` / `PostScriptRenderer`
- **Dependencies:** Pure Java
- **Verification evidence:** Official GitHub repository and Maven Central artifacts

---

### 5. Barcode4J

- **Overview:** Classic Java barcode generator with Apache FOP/Batik integration. Original SourceForge project is inactive (2012–2015); community GitHub forks (e.g., `SingingBush/barcode4j`) maintain JDK 11+ builds.
- **GitHub URL (active fork):** https://github.com/SingingBush/barcode4j
- **Original website:** https://barcode4j.sourceforge.net/
- **License:** Apache-2.0
- **Languages:** Java
- **Platforms:** JVM
- **Color generation:** No
- **GS1 support:** GS1-128 (EAN-128)
- **Output formats:** SVG, EPS, PNG/JPEG/GIF/TIFF/BMP (Java2D), Plain Text
- **Supported formats:** Code 39, Code 128/GS1-128, ITF/ITF-14, Codabar, UPC-A/E, EAN-8/13, POSTNET, RM4SCC, USPS IMb, Data Matrix, PDF417 (QR requires optional integration)
- **Verification evidence:** SourceForge docs and `SingingBush/barcode4j` repository

---

### 6. ZXing-C++ (Writer API)

- **GitHub URL:** https://github.com/zxing-cpp/zxing-cpp
- **License:** Apache-2.0
- **Output formats:** `BitMatrix`, SVG, image output (optional `zint` backend for expanded formats)
- **Encoding API:** `CreateBarcode()`, `WriteBarcodeToSVG()`, `WriteBarcodeToImage()`
- **Write support:** EAN-13/8/5/2, UPC-A/E, ISBN, Code 39/Ext/32/PZN, Code 93, Code 128, ITF/ITF-14/Identcode/Leitcode, Codabar, GS1 DataBar, Telepen, QR Code Model 2, Micro QR, rMQR, Data Matrix, Aztec & Rune, PDF417/Compact/Micro.
- **Read-only exceptions (not written natively):** QR Code Model 1, DX Film Edge, MaxiCode (partial read).

---

### 7. ZXing (Java Writer API)

- **GitHub URL:** https://github.com/zxing/zxing
- **License:** Apache-2.0
- **Maintenance status:** Maintenance mode (`3.5.4`)
- **Output formats:** `BitMatrix`, PNG/JPEG via `javase` `MatrixToImageWriter`
- **Write support:** EAN-8, EAN-13, UPC-A, UPC-E, Code 39, Code 93, Code 128, Codabar, ITF, QR Code Model 2, Data Matrix, Aztec, PDF417.

---

### 8. `libqrencode`

- **GitHub URL:** https://github.com/fukuchi/libqrencode
- **License:** LGPL-2.1-or-later
- **Maintenance status:** Active / Stable
- **Output formats:** Raw module matrix (API); PNG, EPS, SVG, ASCII/ANSI (`qrencode` CLI)
- **Write support:** QR Code Model 2; experimental Micro QR. (Model 1 unsupported.)

---

### 9. `libdmtx` (Encoder API)

- **GitHub URL:** https://github.com/dmtx/libdmtx
- **License:** BSD-2-Clause (core library); LGPL-2.1 (utilities)
- **Output formats:** Raw pixel buffer (API); PNG/PNM (`dmtxwrite` CLI)
- **Write support:** Data Matrix ECC 200 (incl. GS1 FNC1 codeword support).

---

### 10. BoofCV (Generator API)

- **GitHub URL:** https://github.com/lessthanoptimal/BoofCV
- **License:** Apache-2.0
- **Maintenance status:** Active (`v1.6.0`)
- **Output formats:** `BufferedImage`, PDF, SVG
- **Write support:** QR Code, Micro QR Code, Aztec Code.

---

### 11. Nayuki QR Code Generator

- **GitHub URL:** https://github.com/nayuki/QR-Code-generator
- **Type:** Independent implementation (zero external dependencies)
- **Languages:** Java, TypeScript/JavaScript, Python, Rust, C++, C
- **License:** MIT
- **Maintenance status:** Active / Stable
- **Output formats:** Module matrix API (plus SVG helper examples)
- **Write support:** QR Code Model 2 (all 40 versions, EC levels L/M/Q/H). Does **not** support Micro QR or Model 1.
- **Verification:** Verified against upstream README and MIT license.

---

### 12. `python-qrcode` (`lincolnloop/python-qrcode`)

- **GitHub URL:** https://github.com/lincolnloop/python-qrcode
- **Type:** Independent implementation
- **Languages:** Python 3
- **License:** BSD-3-Clause
- **Maintenance status:** Active
- **Color generation:** Yes (via Pillow styled image factories)
- **Output formats:** PNG (via Pillow), SVG, ASCII (`qr` CLI)
- **Write support:** QR Code Model 2.
- **Verification:** Documented by upstream and BSD-3-Clause license.

---

### 13. Go `barcode` (`boombuler/barcode`)

- **GitHub URL:** https://github.com/boombuler/barcode
- **Type:** Independent implementation
- **Languages:** Go
- **License:** MIT
- **Maintenance status:** Stable / low maintenance
- **Output formats:** Go `image.Image` (PNG/JPEG via standard library)
- **Write support:** 2 of 5, Interleaved 2 of 5, Codabar, Code 128, Code 39, Code 93, EAN-8, EAN-13, Aztec Code, Data Matrix, PDF417, QR Code.
### 14. `WebReflection/barcode` (`@webreflection/barcode`)

- **GitHub URL:** https://github.com/WebReflection/barcode
- **Type:** Independent implementation (JS / Rust-WASM)
- **License:** MIT
- **Maintenance status:** Active
- **Output formats:** SVG / Canvas / module output
- **Write support:** QR Code Model 2, Data Matrix ECC 200, Aztec Code, PDF417, EAN-13, EAN-8, UPC-A, UPC-E, Code 128 (upstream reports 19 canonical symbologies total; remaining entries pending direct source/test inspection).
- **Verification:** Documented by upstream (`WebReflection/barcode`).

---

### 15. `Sythos/JS_Barcode_Universal` (Encoder / Renderer)

- **GitHub URL:** https://github.com/Sythos/JS_Barcode_Universal
- **Website:** https://sythos.net/
- **Type:** Independent implementation (zero runtime dependencies; Browser, Web Workers, Node.js, Bun)
- **License:** MIT
- **Maintenance status:** Active
- **Color generation:** Yes (incl. JAB Code via subpath)
- **GS1 support:** GS1-128, GS1 DataBar (Stacked/Omni/Composite), Swiss QR-bill / SEPA payload helpers
- **Output formats:** SVG, Canvas / module matrix
- **Write support (1D):** EAN-8, EAN-13, UPC-A, UPC-E, Code 39, Code 93, Code 128, GS1-128, GS1 DataBar (Omni/Stacked), Codabar, ITF, Code 11, MSI Plessey, Telepen Alpha/Numeric, **Pharmacode (write-only by design)**.
- **Write support (2D):** QR Code, Micro QR, rMQR, Data Matrix ECC 200, Aztec Code, Aztec Rune, PDF417, MaxiCode, DotCode, Han Xin Code, JAB Code, Swiss QR Code.
- **Write support (Postal):** USPS IMb, POSTNET, PLANET.
- **Verification:** Documented by upstream (`Sythos/JS_Barcode_Universal` README & docs).

---

> **Note:** `gs1/gs1-syntax-engine`, `gs1/gs1-syntax-dictionary`, and `gs1/digital-link.js` are payload parsers/validators/URI builders — **not** optical barcode image generators. See [`data/gs1_validators.json`](data/gs1_validators.json).
