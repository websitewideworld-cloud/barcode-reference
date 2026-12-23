# Data Sources

Primary structured source records are maintained in [`verification/sources.json`](verification/sources.json) and [`data/standards.json`](data/standards.json).

## Standards & Official Authorities
- ISO/IEC JTC 1/SC 31 standards records (`https://www.iso.org/`)
- GS1 General Specifications (`https://ref.gs1.org/standards/genspecs/23.0.0/`)
- GS1 2D Barcodes at Retail POS (`https://ref.gs1.org/guidelines/2d-in-retail/1.2.0/`)
- AIM Global (`https://www.aimglobal.org/`)
- USPS Intelligent Mail Barcode (`https://postalpro.usps.com/mailing/intelligent-mail-barcode/`)
- Royal Mail Mailmark Specification (`https://www.royalmailwholesale.com/mint-project/uploads/214907370.pdf`)

## Open-Source Scanner & Generator Projects
- ZXing-C++: https://github.com/zxing-cpp/zxing-cpp
- ZXing (Java): https://github.com/zxing/zxing
- ZBar (`mchehab/zbar`): https://github.com/mchehab/zbar
- BoofCV: https://github.com/lessthanoptimal/BoofCV
- quirc: https://github.com/dlbeer/quirc
- libdmtx: https://github.com/dmtx/libdmtx
- libqrencode: https://github.com/fukuchi/libqrencode
- OpenCV / `opencv_contrib`: https://github.com/opencv/opencv
- Zint: https://github.com/zint/zint
- BWIPP: https://github.com/bwipp/postscriptbarcode
- bwip-js: https://github.com/metafloor/bwip-js
- OkapiBarcode: https://github.com/woo-j/OkapiBarcode
- Barcode4J (active fork): https://github.com/SingingBush/barcode4j

## Known Limitations
- The three owner-declared primary repositories under `websitewideworld-cloud` were not publicly indexed for automated source inspection during this session; see [`SCANNER_REPOSITORIES.md`](SCANNER_REPOSITORIES.md).
- Proprietary symbologies (VeriCode, CP Code, iQR, SQRC, Frame QR) do not publish full open normative specifications.
