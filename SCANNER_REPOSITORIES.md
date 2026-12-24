# Scanner Repositories Research

**Last verified:** 2026-12-23  
**Scope:** Independent open-source barcode **decoding / reading** libraries, plus our three primary comparison repositories. Generator/encoder capabilities are documented separately in [`GENERATOR_REPOSITORIES.md`](GENERATOR_REPOSITORIES.md).

> Commercial sample repositories (such as Dynamsoft's GitHub sample repos) are explicitly segregated and **not** classified as open-source decoder engines.

---

## Primary Comparison Group (Owner Repositories)

| Repository | GitHub URL | Commit | Language | License | Formats (Decoder `.cpp` Verified) | Gallery / Image | Direct Camera | Full Report |
|---|---|---|---|---|---:|---|---|---|
| `PostalDecode` | https://github.com/websitewideworld-cloud/PostalDecode | `efa46d9` | C/C++ (CMake) | Apache-2.0 | **9 / 9** | Supported | Supported | [`PRIMARY_REPO_POSTALDECODE.md`](PRIMARY_REPO_POSTALDECODE.md) |
| `universal-qr-barcode-reader` | https://github.com/websitewideworld-cloud/universal-qr-barcode-reader | `bc9a9a8` | C++17 (C API, CMake) | MIT | **100 / 100** | Supported | Requires additional frontend integration | [`PRIMARY_REPO_UNIVERSAL_QR.md`](PRIMARY_REPO_UNIVERSAL_QR.md) |
| `universal-1d-barcode-decoder` | https://github.com/websitewideworld-cloud/universal-1d-barcode-decoder | `3a0786d` | C++17 (C API, CMake) | MIT | **81 / 81** | Supported | Requires additional frontend integration | [`PRIMARY_REPO_UNIVERSAL_1D.md`](PRIMARY_REPO_UNIVERSAL_1D.md) |

> **Fair evidence standard (applied identically to primary and external repos):** Source-file presence, unit-test existence, independent-fixture existence, and runtime test execution are tracked as separate dimensions. `cmake`/`ctest`/`ninja` are not installed in this local audit environment (only `C:\MinGW\bin\g++.exe` was found), so CMake test suites were **not executed** here for either primary or external C/C++ repositories.

| Primary Repository | Commit | Gallery / Image | Direct Camera | Frontend Integration | Real-Device Camera Opt. | Dev Testing | Audit Env Re-run |
|---|---|---|---|---|---|---|---|
| `PostalDecode` | `efa46d9` | Tested and working | Tested and working | Included | Can improve | Previously tested | Not re-run (`cmake`/`ctest` absent) |
| `universal-qr-barcode-reader` | `bc9a9a8` | Tested and working | Tested and working | Additional setup required | Can improve | Previously tested | Not re-run (`cmake`/`ctest` absent) |
| `universal-1d-barcode-decoder` | `3a0786d` | Tested and working | Tested and working | Additional setup required | Can improve | Previously tested | Not re-run (`cmake`/`ctest` absent) |

> **Source-verification note (2026-12-23):** All three repositories were shallow-cloned and directly inspected. The tables below are summary highlights; open each linked `PRIMARY_REPO_*.md` file (or `#repo/<id>` on the website) for the **complete** registered format inventory with exact C API enum IDs and decoder `.cpp` file paths.

### Primary Repo 1 — PostalDecode

- **GitHub URL:** https://github.com/websitewideworld-cloud/PostalDecode
- **Language / Build:** C/C++ (CMake)
- **License:** Other (verify `LICENSE` file in repository)
- **Gallery / image decoding:** Supported
- **Direct camera:** Supported
- **Generator capability:** None (decoder-only)

| Barcode format | Category | Decoder status | Gallery | Camera | Verification |
|---|---|---|---|---|---|
| POSTNET | Postal | Documented by upstream | Supported | Supported | Not independently tested |
| PLANET | Postal | Documented by upstream | Supported | Supported | Not independently tested |
| USPS IMb | Postal | Documented by upstream | Supported | Supported | Not independently tested |
| Australia Post 4-State | Postal | Documented by upstream | Supported | Supported | Not independently tested |
| RM4SCC | Postal | Documented by upstream | Supported | Supported | Not independently tested |
| KIX | Postal | Documented by upstream | Supported | Supported | Not independently tested |
| Japan Post Customer Barcode | Postal | Documented by upstream | Supported | Supported | Not independently tested |
| Korean Postal Authority Code | Postal | Documented by upstream | Supported | Supported | Not independently tested |
| Royal Mail Mailmark | Postal | Partial | Supported | Supported | Not independently tested |

### Primary Repo 2 — `universal-qr-barcode-reader`

- **GitHub URL:** https://github.com/websitewideworld-cloud/universal-qr-barcode-reader
- **Language / Build:** C++17 (stable C API, CMake)
- **License:** MIT
- **Gallery / image decoding:** Supported
- **Direct camera:** Requires additional frontend integration
- **Generator capability:** None (decoder-only)

| Barcode format | Category | Decoder status | Gallery | Camera | Verification |
|---|---|---|---|---|---|
| QR Code Model 2 | 2D | Documented by upstream | Supported | Requires frontend integration | Not independently tested |
| Data Matrix ECC 200 | 2D | Unknown | Supported | Requires frontend integration | Not independently tested |
| Aztec Code | 2D | Unknown | Supported | Requires frontend integration | Not independently tested |
| PDF417 | Stacked | Unknown | Supported | Requires frontend integration | Not independently tested |
| Code 128 | 1D | Unknown | Supported | Requires frontend integration | Not independently tested |
| EAN-13 | 1D | Unknown | Supported | Requires frontend integration | Not independently tested |

### Primary Repo 3 — `universal-1d-barcode-decoder`

- **GitHub URL:** https://github.com/websitewideworld-cloud/universal-1d-barcode-decoder
- **Language / Build:** C++17 (stable C API, CMake)
- **License:** Verify `LICENSE` file in repository
- **Gallery / image decoding:** Supported
- **Direct camera:** Requires additional frontend integration
- **Generator capability:** None (decoder-only)

| Barcode format | Category | Decoder status | Gallery | Camera | Verification |
|---|---|---|---|---|---|
| EAN-13 | 1D | Unknown | Supported | Requires frontend integration | Not independently tested |
| EAN-8 | 1D | Unknown | Supported | Requires frontend integration | Not independently tested |
| UPC-A | 1D | Unknown | Supported | Requires frontend integration | Not independently tested |
| UPC-E | 1D | Unknown | Supported | Requires frontend integration | Not independently tested |
| Code 128 | 1D | Unknown | Supported | Requires frontend integration | Not independently tested |
| Code 39 | 1D | Unknown | Supported | Requires frontend integration | Not independently tested |
| Code 93 | 1D | Unknown | Supported | Requires frontend integration | Not independently tested |
| Interleaved 2 of 5 | 1D | Unknown | Supported | Requires frontend integration | Not independently tested |
| Codabar | 1D | Unknown | Supported | Requires frontend integration | Not independently tested |
| QR Code Model 2 | 2D | Unsupported | Unsupported | Unsupported | 1D-only library scope |
| Data Matrix ECC 200 | 2D | Unsupported | Unsupported | Unsupported | 1D-only library scope |

---

## Open-Source Scanner Libraries

### 1. ZXing-C++

1. **Overview:** Modern pure C++20 multi-format 1D/2D barcode reader (with C++17-compatible public API) and zero mandatory core dependencies.
2. **GitHub URL:** https://github.com/zxing-cpp/zxing-cpp
3. **License:** Apache-2.0
4. **Programming languages:** C++20/17, Python, Kotlin/Android, Swift/iOS, WebAssembly, .NET
5. **Maintenance status:** Active (latest release: **v3.2.2**, December 2026)
6. **Installation:** CMake `FetchContent`, `vcpkg install zxing-cpp`, `pip install zxing-cpp`, or npm `zxing-wasm`
7. **Supported platforms:** Linux, macOS, Windows, Android, iOS, WebAssembly
8. **Supported formats:** See table below
9. **Partial support:** MaxiCode (read-only, partial)
10. **Unsupported formats:** Postal 4-state codes (USPS IMb, POSTNET, PLANET, RM4SCC, Mailmark, Australia Post, Japan Post, KIX), Han Xin Code, Grid Matrix, DotCode, Code One, JAB Code, Ultracode, GS1 Composite
11. **Decoder API:** `ReadBarcodes(image, options)` / `ReadBarcode(image, options)` with `ImageView` and `BarcodeFormats` bitmask
12. **Dependencies:** None for core decoding
13. **Verification evidence:** Official README, `core/src/BarcodeFormat.h`, CI test suite (v3.2.2)
14. **Official documentation:** https://github.com/zxing-cpp/zxing-cpp

| Barcode | Category | Decode Support | Verification |
|---|---|---|---|
| QR Code Model 2 | 2D | Yes | Official tests |
| QR Code Model 1 | 2D | Yes (read-only) | Official tests |
| Micro QR Code | 2D | Yes | Official tests |
| rMQR Code | 2D | Yes | Official tests |
| Data Matrix ECC 200 | 2D | Yes | Official tests |
| Aztec Code & Rune | 2D | Yes | Official tests |
| PDF417 / Compact / MicroPDF417 | Stacked | Yes | Official tests |
| MaxiCode | 2D | Partial (read-only) | Limited |
| Code 128 | 1D | Yes | Official tests |
| Code 39 / Extended / Code 32 / PZN | 1D | Yes | Official tests |
| Code 93 | 1D | Yes | Official tests |
| EAN-13 / EAN-8 / UPC-A / UPC-E | 1D | Yes | Official tests |
| ITF / ITF-14 / Identcode / Leitcode | 1D | Yes | Official tests |
| GS1 DataBar (Omni, Stacked, Limited, Expanded) | 1D | Yes | Official tests |
| Codabar | 1D | Yes | Official tests |
| Telepen Alpha / Numeric | 1D | Yes | Official tests |
| DX Film Edge | 1D | Yes (read-only) | Official tests |

---

### 2. ZXing (Java)

1. **Overview:** Original "Zebra Crossing" multi-format 1D/2D Java barcode processing library.
2. **GitHub URL:** https://github.com/zxing/zxing
3. **License:** Apache-2.0
4. **Programming languages:** Java
5. **Maintenance status:** Maintenance mode / DIY (community bug fixes only; latest: **3.5.4**, November 11, 2025)
6. **Installation:** Maven `com.google.zxing:core:3.5.4` / Gradle
7. **Supported platforms:** JVM (Linux, macOS, Windows), Android (core library; legacy app deprecated)
8. **Supported formats:** UPC-A, UPC-E, EAN-8, EAN-13, UPC/EAN Extension 2/5, Code 39, Code 93, Code 128, Codabar, ITF, RSS-14, RSS-Expanded, QR Code, Data Matrix, Aztec, PDF417
9. **Partial support:** MaxiCode (read-only, partial)
10. **Unsupported formats:** Micro QR, rMQR, Postal barcodes, GS1 DataBar Limited, MicroPDF417, Han Xin, DotCode, JAB Code, Code 11, MSI/Plessey, Telepen
11. **Decoder API:** `MultiFormatReader.decode(new BinaryBitmap(new HybridBinarizer(source)))`
12. **Dependencies:** Java SE (no external core runtime dependencies)
13. **Verification evidence:** Official GitHub README, Maven Central release 3.5.4
14. **Official documentation:** https://github.com/zxing/zxing

| Barcode | Category | Decode Support | Verification |
|---|---|---|---|
| QR Code Model 2 | 2D | Yes | Official tests |
| Data Matrix ECC 200 | 2D | Yes | Official tests |
| Aztec Code | 2D | Yes | Official tests |
| PDF417 | Stacked | Yes | Official tests |
| MaxiCode | 2D | Partial (read-only) | Limited |
| Code 128 / Code 93 / Code 39 | 1D | Yes | Official tests |
| EAN-13 / EAN-8 / UPC-A / UPC-E | 1D | Yes | Official tests |
| ITF / Codabar | 1D | Yes | Official tests |
| GS1 DataBar (RSS-14 / Expanded) | 1D | Yes (read-only) | Official tests |

---

### 3. ZBar (`mchehab/zbar`)

1. **Overview:** Active community-maintained continuation of the C/C++ ZBar barcode reader suite.
2. **GitHub URL:** https://github.com/mchehab/zbar
3. **License:** LGPL-2.1-or-later
4. **Programming languages:** C, C++, Python bindings
5. **Maintenance status:** Active (Meson/Ninja build system & CI)
6. **Installation:** `apt install libzbar0 zbar-tools`, `brew install zbar`, or Meson build
7. **Supported platforms:** Linux, macOS, Windows, FreeBSD
8. **Supported formats:** EAN-13, UPC-A, UPC-E, EAN-8, Code 128, Code 93, Code 39, Codabar, Interleaved 2 of 5, QR Code, SQ Code
9. **Partial support:** SQ Code
10. **Unsupported formats:** Data Matrix, PDF417, Aztec, MaxiCode, Postal barcodes, GS1 DataBar (legacy partial), Micro QR, rMQR
11. **Decoder API:** `zbar_image_scanner_scan()` on Y800 grayscale buffer; `zbarimg` CLI
12. **Dependencies:** Optional ImageMagick, libjpeg-turbo, GTK, Qt, Video4Linux2
13. **Verification evidence:** Official GitHub repository, LGPL-2.1 license file, distro packages
14. **Official documentation:** https://github.com/mchehab/zbar

| Barcode | Category | Decode Support | Verification |
|---|---|---|---|
| QR Code Model 2 | 2D | Yes (read-only) | Official repository |
| SQ Code | 2D | Partial (read-only) | Limited |
| EAN-13 / EAN-8 / UPC-A / UPC-E | 1D | Yes (read-only) | Official repository |
| Code 128 / Code 93 / Code 39 | 1D | Yes (read-only) | Official repository |
| Codabar / ITF | 1D | Yes (read-only) | Official repository |

---

### 4. BoofCV

1. **Overview:** Pure Java real-time computer vision library with native high-accuracy 2D barcode detectors.
2. **GitHub URL:** https://github.com/lessthanoptimal/BoofCV
3. **License:** Apache-2.0
4. **Programming languages:** Java
5. **Maintenance status:** Active (latest release: **v1.6.0**, October 22, 2026)
6. **Installation:** Maven/Gradle `org.boofcv:boofcv-core:1.6.0`
7. **Supported platforms:** JVM, Android
8. **Supported formats:** QR Code, Micro QR Code, Aztec Code
9. **Partial support:** None declared
10. **Unsupported formats:** 1D linear barcodes, Data Matrix, PDF417, MaxiCode, Postal barcodes
11. **Decoder API:** `FactoryFiducial.qrcode()` / `microqr()` / `aztec()`
12. **Dependencies:** Pure Java (EJML/GeoRegression)
13. **Verification evidence:** Official BoofCV docs and v1.6.0 release notes
14. **Official documentation:** https://boofcv.org/

| Barcode | Category | Decode Support | Verification |
|---|---|---|---|
| QR Code Model 2 | 2D | Yes | Official docs & tests |
| Micro QR Code | 2D | Yes | Official docs & tests |
| Aztec Code | 2D | Yes | Official docs & tests |
| 1D Linear formats | 1D | Unsupported | Official docs |

---

### 5. quirc

1. **Overview:** Tiny, zero-dependency, embeddable C library strictly for QR Code extraction and decoding.
2. **GitHub URL:** https://github.com/dlbeer/quirc
3. **License:** ISC
4. **Programming languages:** C
5. **Maintenance status:** Mature / minimal maintenance (feature-complete)
6. **Installation:** Compile C source files directly or via `make`
7. **Supported platforms:** Cross-platform, embedded/MCU, Linux, macOS, Windows
8. **Supported formats:** QR Code Model 2 (read-only)
9. **Partial support:** None
10. **Unsupported formats:** All non-QR formats
11. **Decoder API:** `quirc_begin()` → grayscale buffer → `quirc_end()` → `quirc_extract()` → `quirc_decode()`
12. **Dependencies:** C standard library only
13. **Verification evidence:** Official GitHub repo and ISC license
14. **Official documentation:** https://github.com/dlbeer/quirc

| Barcode | Category | Decode Support | Verification |
|---|---|---|---|
| QR Code Model 2 | 2D | Yes (read-only) | Official source |
| All other formats | — | Unsupported | Official source |

---

### 6. libdmtx

1. **Overview:** De facto open-source C library for reading and writing Data Matrix ECC 200.
2. **GitHub URL:** https://github.com/dmtx/libdmtx
3. **License:** BSD-2-Clause (core library); LGPL-2.1 (utilities)
4. **Programming languages:** C
5. **Maintenance status:** Low-to-moderate community maintenance
6. **Installation:** `apt install libdmtx0b`, `brew install libdmtx`, autotools/CMake
7. **Supported platforms:** Linux, macOS, Windows
8. **Supported formats:** Data Matrix ECC 200
9. **Partial support:** None
10. **Unsupported formats:** All non-Data-Matrix formats
11. **Decoder API:** `dmtxImageCreate()` → `dmtxDecodeCreate()` → `dmtxRegionFindNext()` → `dmtxDecodeMatrixRegion()`
12. **Dependencies:** Minimal C standard library
13. **Verification evidence:** Official GitHub repo and `man/libdmtx.3`
14. **Official documentation:** https://github.com/dmtx/libdmtx

| Barcode | Category | Decode Support | Verification |
|---|---|---|---|
| Data Matrix ECC 200 | 2D | Yes (read/write) | Official source |
| All other formats | — | Unsupported | Official source |

---

### 7. OpenCV BarcodeDetector & WeChat QRCode

- **OpenCV `cv::barcode::BarcodeDetector`:** https://github.com/opencv/opencv — Apache-2.0, active. Primary built-in support targets **EAN-13** (read-only). Not a general-purpose multi-format 1D/2D scanner.
- **OpenCV `wechat_qrcode` (`opencv_contrib`):** https://github.com/opencv/opencv_contrib/tree/4.x/modules/wechat_qrcode — Apache-2.0 / BSD-3-Clause (Tencent contribution). Uses pre-trained CNN detector and super-resolution models strictly for **QR Code** decoding (read-only).

| Barcode | Module | Decode Support | Verification |
|---|---|---|---|
| EAN-13 | `cv::barcode::BarcodeDetector` | Yes (read-only) | Official OpenCV 4.x docs |
| QR Code Model 2 | `cv::wechat_qrcode::WeChatQRCode` | Yes (read-only) | Official `opencv_contrib` |

---

## Additional Web & Mobile Scanner Projects

### 8. Tapirscan (`kleinicke/tapirscan`)
- **GitHub URL:** https://github.com/kleinicke/tapirscan
- **Type:** Independent implementation
- **License:** MIT OR Apache-2.0
- **Platforms:** Browser, Mobile Web, Native (Rust / WebAssembly)
- **Image / Camera:** Image input supported; live camera frame effort presets (`low`, `medium`, `high`, `very-high`)
- **Supported formats:** Presets `retail`, `common1D`, `common`, `1D`, `2D`, and `all` (EAN-13/8, UPC-A/E, Code 128, Code 39/Ext, Code 32, PZN, ITF, Codabar, Code 93, DataBar/Expanded/Limited, MSI, Industrial 2/5, Pharmacode, IATA 2/5, Matrix 2/5, QR, Micro QR, Data Matrix, PDF417, Aztec, MaxiCode).
- **Verification:** Documented by upstream (`kleinicke/tapirscan` README & docs).

### 9. Quagga2 (`ericblade/quagga2`)
- **GitHub URL:** https://github.com/ericblade/quagga2
- **Type:** Fork (maintained TypeScript/JS continuation of `serratus/quaggajs`)
- **License:** MIT
- **Maintenance:** Active
- **Image / Camera:** Image input (`decodeSingle`) and direct camera (`LiveStream` / `getUserMedia`) supported
- **Supported formats (1D only):** EAN-13, EAN-8, UPC-A, Code 128, Code 39, Code 93, Code 32, Codabar, Interleaved 2 of 5, Standard 2 of 5, Pharmacode.
- **Verification:** Documented by upstream (`ericblade/quagga2`).

### 10. ZXing-JS (`zxing-js/library`)
- **GitHub URL:** https://github.com/zxing-js/library
- **Type:** Port (TypeScript/JavaScript port of ZXing Java)
- **License:** Apache-2.0
- **Maintenance:** Maintenance mode (DIY / community patches)
- **Image / Camera:** Image input supported; camera integration via companion `@zxing/browser`
- **Supported formats:** UPC-A/E, EAN-8/13, Code 39, Code 93, Code 128, Codabar, ITF, RSS-14, QR Code, Data Matrix, Aztec, PDF417.
- **Verification:** Documented by upstream (`zxing-js/library`).

### 11. html5-qrcode (`mebjas/html5-qrcode`)
- **GitHub URL:** https://github.com/mebjas/html5-qrcode
- **Type:** Wrapper (wraps ZXing-JS fallback + native `BarcodeDetector` camera UI)
- **License:** Apache-2.0
- **Maintenance:** Maintenance mode (paused by original author)
- **Image / Camera:** Image input (`scanFile`) and built-in camera UI supported
- **Supported formats:** QR Code, Data Matrix, Aztec, PDF417, EAN-13/8, UPC-A/E, Code 128, Code 39, Code 93, Codabar, ITF.
- **Verification:** Documented by upstream (`mebjas/html5-qrcode`).

---

### 12. `WebReflection/barcode` (`@webreflection/barcode`)
- **GitHub URL:** https://github.com/WebReflection/barcode
- **Type:** Independent implementation (Web Workers + WASM + WebGPU)
- **License:** MIT
- **Maintenance:** Active
- **Image / Camera:** Image input supported; worker-ready for live browser frames
- **Supported formats:** Confirmed 2D (`QR Code Model 2`, `Data Matrix ECC 200`, `Aztec Code`, `PDF417`) and confirmed 1D (`EAN-13`, `EAN-8`, `UPC-A`, `UPC-E`, `Code 128`). Upstream reports 19 canonical symbologies total; remaining unverified entries await direct source/test inspection.
- **Verification:** Documented by upstream (`WebReflection/barcode` / `@webreflection/barcode`).

### 13. `Sythos/JS_Barcode_Universal`
- **GitHub URL:** https://github.com/Sythos/JS_Barcode_Universal
- **Website:** https://sythos.net/
- **Type:** Independent implementation (zero runtime dependencies; Browser, Web Workers, Node.js, Bun)
- **License:** MIT
- **Maintenance:** Active
- **Image / Camera:** Image input supported; framework-agnostic frame input for cameras
- **Supported 1D formats (read):** EAN-8, EAN-13, UPC-A, UPC-E, Code 39, Code 93, Code 128, GS1-128, GS1 DataBar (Omnidirectional/Stacked), Codabar, ITF, Code 11, MSI Plessey, Telepen Alpha/Numeric, USPS IMb, POSTNET, PLANET.
- **Supported 2D formats (read):** QR Code, Micro QR, rMQR, Data Matrix ECC 200, Aztec Code, Aztec Rune, PDF417, MaxiCode, DotCode, Han Xin Code, JAB Code.
- **Write-only exception:** Pharmacode is intentionally excluded from automatic image scanning (documented as write-only in `GENERATOR_REPOSITORIES.md`).
- **Verification:** Documented by upstream (`Sythos/JS_Barcode_Universal` README & docs).

---

## GS1 Parsers, Validators & Syntax Tools (NOT Optical Scanners)

These repositories parse/validate decoded payload strings and are intentionally kept separate from optical barcode decoders (see [`data/gs1_validators.json`](data/gs1_validators.json)):

- **`gs1/gs1-syntax-engine`** (Apache-2.0, C + C++/C#/Java/Kotlin/Swift/JS-WASM bindings) — https://github.com/gs1/gs1-syntax-engine
- **`gs1/gs1-syntax-dictionary`** (Apache-2.0, machine-readable AI rules + C linters) — https://github.com/gs1/gs1-syntax-dictionary
- **`gs1/digital-link.js`** (Apache-2.0, JavaScript/TypeScript Digital Link URI SDK) — https://github.com/gs1/digital-link.js

---

## Commercial SDKs (Not Open-Source)

- **Dynamsoft GitHub Samples** (https://github.com/Dynamsoft): Repositories such as `barcode-reader-python-samples` and `barcode-reader-javascript-samples` provide **sample integration code** wrapping Dynamsoft's **proprietary commercial SDK**. Production use requires a paid Dynamsoft license. They are intentionally excluded from open-source engine compatibility counts.
