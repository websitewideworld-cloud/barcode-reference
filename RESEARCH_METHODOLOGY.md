# Research Methodology

Barcode Details follows a strict evidence-first methodology:

## 1. Source Priority Order
1. Official ISO/IEC, AIM, GS1, and national postal specifications.
2. Official open-source project documentation and license files.
3. Official source code and automated test suites.
4. Independent reference implementations.
5. Reputable technical publications.

## 2. Verification Classifications
- **Verified (standard):** Cross-checked against ISO/IEC, AIM, GS1, or official postal specification records.
- **Verified (ecosystem):** Cross-checked against maintained reference libraries (e.g., Zint, BWIPP, ZXing-C++).
- **Documented (proprietary):** Publicly documented proprietary symbology whose full normative specification is not open.
- **Limited verification:** Incomplete evidence; flagged for future review.
- **Unknown:** Specification or implementation detail cannot be confirmed. Never guessed or fabricated.

## 3. Critical Distinctions
- **Optical symbology vs. application convention:** GS1-128, GS1 DataMatrix, and GS1 Digital Link QR are data/application profiles carried inside Code 128, Data Matrix ECC 200, and QR Code Model 2 respectively.
- **Optical barcode vs. related technology:** RFID, NFC, and DPM grading methodologies (ISO/IEC 29158) are categorized as `Related Technology` with `is_barcode_symbology: false`.
- **Reading vs. writing:** Scanner and generator inventories are kept strictly separate. A library supporting decoding of a format is never assumed to support encoding it, and vice versa.
- **Enum vs. implementation:** Having a format enum entry in source code does not prove a working decoder or encoder exists.
