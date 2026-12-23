# Universal QR Barcode Reader — Complete Source-Verified Coverage Report

- **GitHub URL:** https://github.com/websitewideworld-cloud/universal-qr-barcode-reader
- **Inspected Commit:** `bc9a9a8`
- **License:** MIT
- **Language / Build:** C++17 (stable C API, CMake)
- **Gallery / Image Decoding:** Supported
- **Direct Camera Support:** Requires additional frontend integration
- **Total Registered Format IDs:** 100
- **Decoder Files Verified on Disk:** 100

> Note: Status `Implemented / Not independently tested` confirms the decoder `.cpp` source file exists in this repository at the inspected commit; it does not claim independent real-world fixture certification.

| ID | Enum Identifier | Format Name | Dim | Category | Decoder Implementation | Status |
|---:|---|---|---|---|---|---|
| 1 | `BARCODE_FORMAT_CODE_11` | Code 11 | 1D | 1D | `src/decoders/code11/code11_decoder.cpp` | Implemented / Not independently tested |
| 2 | `BARCODE_FORMAT_CODE_2_OF_5_STANDARD` | Code 2 Of 5 Standard | 1D | 1D | `src/decoders/code2of5/standard_2of5_decoder.cpp` | Implemented / Not independently tested |
| 3 | `BARCODE_FORMAT_CODE_2_OF_5_IATA` | Code 2 Of 5 IATA | 1D | 1D | `src/decoders/code2of5/iata_2of5_decoder.cpp` | Implemented / Not independently tested |
| 4 | `BARCODE_FORMAT_CODE_2_OF_5_DATA_LOGIC` | Code 2 Of 5 Data Logic | 1D | 1D | `src/decoders/code2of5/datalogic_2of5_decoder.cpp` | Implemented / Not independently tested |
| 5 | `BARCODE_FORMAT_CODE_2_OF_5_INDUSTRIAL` | Code 2 Of 5 Industrial | 1D | 1D | `src/decoders/code2of5/industrial_2of5_decoder.cpp` | Implemented / Not independently tested |
| 6 | `BARCODE_FORMAT_MSI_PLESSEY` | MSI Plessey | 1D | 1D | `src/decoders/msi/msi_decoder.cpp` | Implemented / Not independently tested |
| 7 | `BARCODE_FORMAT_UK_PLESSEY` | UK Plessey | 1D | 1D | `src/decoders/msi/uk_plessey_decoder.cpp` | Implemented / Not independently tested |
| 8 | `BARCODE_FORMAT_CHANNEL_CODE` | Channel Code | 1D | 1D | `src/decoders/other/channel_code_decoder.cpp` | Implemented / Not independently tested |
| 9 | `BARCODE_FORMAT_FLATTERMARKEN` | Flattermarken | 1D | 1D | `src/decoders/other/flattermarken_decoder.cpp` | Implemented / Not independently tested |
| 10 | `BARCODE_FORMAT_BC412` | BC412 | 1D | 1D | `src/decoders/other/bc412_decoder.cpp` | Implemented / Not independently tested |
| 11 | `BARCODE_FORMAT_PHARMACODE_ONE_TRACK` | Pharmacode One Track | 2D | 2D | `src/2d/codeone/codeone_decoder.cpp` | Implemented / Not independently tested |
| 12 | `BARCODE_FORMAT_PHARMACODE_TWO_TRACK` | Pharmacode Two Track | 1D | 1D | `src/decoders/pharmacode/pharmacode_two_track_decoder.cpp` | Implemented / Not independently tested |
| 13 | `BARCODE_FORMAT_AUSTRALIA_POST_STANDARD` | Australia Post Standard | 1D | Postal | `src/decoders/postal/auspost_decoder.cpp` | Implemented / Not independently tested |
| 14 | `BARCODE_FORMAT_AUSTRALIA_POST_REPLY_PAID` | Australia Post Reply Paid | 1D | Postal | `src/decoders/postal/auspost_decoder.cpp` | Implemented / Not independently tested |
| 15 | `BARCODE_FORMAT_AUSTRALIA_POST_ROUTING` | Australia Post Routing | 1D | Postal | `src/decoders/postal/auspost_decoder.cpp` | Implemented / Not independently tested |
| 16 | `BARCODE_FORMAT_AUSTRALIA_POST_REDIRECTION` | Australia Post Redirection | 1D | Postal | `src/decoders/postal/auspost_decoder.cpp` | Implemented / Not independently tested |
| 17 | `BARCODE_FORMAT_DUTCH_POST_KIX` | Dutch Post KIX | 1D | Postal | `src/decoders/postal/kix_decoder.cpp` | Implemented / Not independently tested |
| 18 | `BARCODE_FORMAT_JAPAN_POST` | Japan Post | 1D | Postal | `src/decoders/postal/japanpost_decoder.cpp` | Implemented / Not independently tested |
| 19 | `BARCODE_FORMAT_KOREA_POST` | Korea Post | 1D | Postal | `src/decoders/postal/korea_post_decoder.cpp` | Implemented / Not independently tested |
| 20 | `BARCODE_FORMAT_USPS_PLANET` | Usps Planet | 1D | Postal | `src/decoders/postal/planet_decoder.cpp` | Implemented / Not independently tested |
| 21 | `BARCODE_FORMAT_USPS_INTELLIGENT_MAIL` | Usps Intelligent Mail | 1D | Postal | `src/decoders/postal/imb_decoder.cpp` | Implemented / Not independently tested |
| 22 | `BARCODE_FORMAT_ROYAL_MAIL_MAILMARK` | Royal Mail Royal Mail Mailmark 4-State | 1D | Postal | `src/decoders/postal/mailmark_decoder.cpp` | Implemented / Not independently tested |
| 23 | `BARCODE_FORMAT_BRAZILIAN_CEPNET` | Brazilian Cepnet | 1D | Postal | `src/decoders/postal/cepnet_decoder.cpp` | Implemented / Not independently tested |
| 24 | `BARCODE_FORMAT_FIM` | FIM | 1D | Postal | `src/decoders/postal/fim_decoder.cpp` | Implemented / Not independently tested |
| 25 | `BARCODE_FORMAT_CODE_128` | Code 128 | 1D | 1D | `src/decoders/common/code128_decoder.cpp` | Implemented / Not independently tested |
| 26 | `BARCODE_FORMAT_CODE_39` | Code 39 | 1D | 1D | `src/decoders/common/code39_decoder.cpp` | Implemented / Not independently tested |
| 27 | `BARCODE_FORMAT_CODE_93` | Code 93 | 1D | 1D | `src/decoders/common/code93_decoder.cpp` | Implemented / Not independently tested |
| 28 | `BARCODE_FORMAT_EAN_13` | EAN-13 | 1D | 1D | `src/decoders/common/ean_upc_decoder.cpp` | Implemented / Not independently tested |
| 29 | `BARCODE_FORMAT_EAN_8` | EAN-8 | 1D | 1D | `src/decoders/common/ean_upc_decoder.cpp` | Implemented / Not independently tested |
| 30 | `BARCODE_FORMAT_UPC_A` | UPC-A | 1D | 1D | `src/decoders/common/ean_upc_decoder.cpp` | Implemented / Not independently tested |
| 31 | `BARCODE_FORMAT_UPC_E` | UPC-E | 1D | 1D | `src/decoders/common/ean_upc_decoder.cpp` | Implemented / Not independently tested |
| 32 | `BARCODE_FORMAT_ITF` | ITF | 1D | 1D | `src/decoders/code2of5/itf_decoder.cpp` | Implemented / Not independently tested |
| 33 | `BARCODE_FORMAT_CODABAR` | Codabar | 1D | 1D | `src/decoders/common/codabar_decoder.cpp` | Implemented / Not independently tested |
| 34 | `BARCODE_FORMAT_TELEPEN` | Telepen | 1D | 1D | `src/decoders/common/telepen_decoder.cpp` | Implemented / Not independently tested |
| 35 | `BARCODE_FORMAT_GS1_DATABAR_OMNIDIRECTIONAL` | GS1 Databar Omnidirectional | 1D | 1D | `src/decoders/common/databar_omni_decoder.cpp` | Implemented / Not independently tested |
| 36 | `BARCODE_FORMAT_DX_FILM_EDGE` | Dx Film Edge | 1D | 1D | `src/decoders/other/dx_film_edge_decoder.cpp` | Implemented / Not independently tested |
| 37 | `BARCODE_FORMAT_GS1_DATABAR_LIMITED` | GS1 Databar Limited | 1D | 1D | `src/decoders/common/databar_limited_decoder.cpp` | Implemented / Not independently tested |
| 38 | `BARCODE_FORMAT_CODE_32` | Code 32 | 1D | 1D | `src/decoders/other/code32_decoder.cpp` | Implemented / Not independently tested |
| 39 | `BARCODE_FORMAT_PZN` | PZN | 1D | 1D | `src/decoders/other/pzn_decoder.cpp` | Implemented / Not independently tested |
| 40 | `BARCODE_FORMAT_MATRIX_2_OF_5` | Matrix 2 Of 5 | 1D | 1D | `src/decoders/code2of5/matrix_2of5_decoder.cpp` | Implemented / Not independently tested |
| 41 | `BARCODE_FORMAT_ROYAL_MAIL_RM4SCC` | Royal Mail RM4SCC | 1D | Postal | `src/decoders/postal/rm4scc_decoder.cpp` | Implemented / Not independently tested |
| 42 | `BARCODE_FORMAT_POSTNET` | Postnet | 1D | Postal | `src/decoders/postal/postnet_decoder.cpp` | Implemented / Not independently tested |
| 43 | `BARCODE_FORMAT_GS1_DATABAR_EXPANDED` | GS1 Databar Expanded | 1D | 1D | `src/decoders/common/databar_expanded_decoder.cpp` | Implemented / Not independently tested |
| 44 | `BARCODE_FORMAT_GS1_DATABAR_STACKED` | GS1 Databar Stacked | 1D | 1D | `src/decoders/common/databar_stacked_decoder.cpp` | Implemented / Not independently tested |
| 45 | `BARCODE_FORMAT_GS1_128` | GS1 128 | 1D | 1D | `src/decoders/common/gs1_128_decoder.cpp` | Implemented / Not independently tested |
| 46 | `BARCODE_FORMAT_ITF_14` | ITF-14 | 1D | 1D | `src/decoders/code2of5/itf14_decoder.cpp` | Implemented / Not independently tested |
| 47 | `BARCODE_FORMAT_EAN_2` | EAN-2 | 1D | 1D | `src/decoders/common/ean_addon_decoder.cpp` | Implemented / Not independently tested |
| 48 | `BARCODE_FORMAT_EAN_5` | EAN-5 | 1D | 1D | `src/decoders/common/ean_addon_decoder.cpp` | Implemented / Not independently tested |
| 49 | `BARCODE_FORMAT_ITF_6` | ITF-6 | 1D | 1D | `src/decoders/code2of5/itf_variants_decoder.cpp` | Implemented / Not independently tested |
| 50 | `BARCODE_FORMAT_GS1_DATABAR_TRUNCATED` | GS1 Databar Truncated | 1D | 1D | `src/decoders/common/databar_variants_decoder.cpp` | Implemented / Not independently tested |
| 51 | `BARCODE_FORMAT_GS1_DATABAR_STACKED_OMNI` | GS1 Databar Stacked Omni | 1D | 1D | `src/decoders/common/databar_variants_decoder.cpp` | Implemented / Not independently tested |
| 52 | `BARCODE_FORMAT_GS1_DATABAR_EXPANDED_STACKED` | GS1 Databar Expanded Stacked | 1D | 1D | `src/decoders/common/databar_variants_decoder.cpp` | Implemented / Not independently tested |
| 53 | `BARCODE_FORMAT_DEUTSCHE_POST_IDENTCODE` | Deutsche Post Identcode | 1D | Postal | `src/decoders/code2of5/itf_variants_decoder.cpp` | Implemented / Not independently tested |
| 54 | `BARCODE_FORMAT_DEUTSCHE_POST_LEITCODE` | Deutsche Post Leitcode | 1D | Postal | `src/decoders/code2of5/itf_variants_decoder.cpp` | Implemented / Not independently tested |
| 55 | `BARCODE_FORMAT_CODABLOCK_F` | Codablock F | Stacked | Stacked | `src/decoders/common/codablock_f_decoder.cpp` | Implemented / Not independently tested |
| 56 | `BARCODE_FORMAT_CODE_16K` | Code 16K | Stacked | Stacked | `src/decoders/common/stacked_1d_decoder.cpp` | Implemented / Not independently tested |
| 57 | `BARCODE_FORMAT_CODE_49` | Code 49 | Stacked | Stacked | `src/decoders/common/stacked_1d_decoder.cpp` | Implemented / Not independently tested |
| 58 | `BARCODE_FORMAT_PATCH_CODE` | Patch Code | 1D | 1D | `src/decoders/other/patch_code_decoder.cpp` | Implemented / Not independently tested |
| 59 | `BARCODE_FORMAT_POSTBAR_C10` | Postbar C10 | 1D | Postal | `src/decoders/postal/batch9_postal_decoder.cpp` | Implemented / Not independently tested |
| 60 | `BARCODE_FORMAT_POSTBAR_D22` | Postbar D22 | 1D | Postal | `src/decoders/postal/batch9_postal_decoder.cpp` | Implemented / Not independently tested |
| 61 | `BARCODE_FORMAT_POSTBAR_G12` | Postbar G12 | 1D | Postal | `src/decoders/postal/batch9_postal_decoder.cpp` | Implemented / Not independently tested |
| 62 | `BARCODE_FORMAT_SINGAPORE_POST` | Singapore Post | 1D | Postal | `src/decoders/postal/batch9_postal_decoder.cpp` | Implemented / Not independently tested |
| 63 | `BARCODE_FORMAT_TRI_OPTIC` | Tri Optic | 1D | 1D | `src/decoders/other/code39_variants_decoder.cpp` | Implemented / Not independently tested |
| 64 | `BARCODE_FORMAT_HIBC_CODE39` | HIBC Code39 | 1D | 1D | `src/decoders/other/code39_variants_decoder.cpp` | Implemented / Not independently tested |
| 65 | `BARCODE_FORMAT_HIBC_CODE128` | HIBC Code128 | 1D | 1D | `src/decoders/common/extended_variants_decoder.cpp` | Implemented / Not independently tested |
| 66 | `BARCODE_FORMAT_LOGMARS` | Logmars | 1D | 1D | `src/decoders/other/code39_variants_decoder.cpp` | Implemented / Not independently tested |
| 67 | `BARCODE_FORMAT_VIN` | VIN | 1D | 1D | `src/decoders/other/code39_variants_decoder.cpp` | Implemented / Not independently tested |
| 68 | `BARCODE_FORMAT_CODE_39_EXTENDED` | Code 39 Extended | 1D | 1D | `src/decoders/common/extended_variants_decoder.cpp` | Implemented / Not independently tested |
| 69 | `BARCODE_FORMAT_CODE_93_EXTENDED` | Code 93 Extended | 1D | 1D | `src/decoders/common/extended_variants_decoder.cpp` | Implemented / Not independently tested |
| 70 | `BARCODE_FORMAT_SWISS_POST` | Swiss Post | 1D | Postal | `src/decoders/postal/postal_variants_decoder.cpp` | Implemented / Not independently tested |
| 71 | `BARCODE_FORMAT_CHINA_POST` | China Post | 1D | Postal | `src/decoders/postal/postal_variants_decoder.cpp` | Implemented / Not independently tested |
| 72 | `BARCODE_FORMAT_TELEPEN_NUMERIC` | Telepen Numeric | 1D | 1D | `src/decoders/common/telepen_decoder.cpp` | Implemented / Not independently tested |
| 73 | `BARCODE_FORMAT_PLESSEY` | Plessey | 1D | 1D | `src/decoders/msi/uk_plessey_decoder.cpp` | Implemented / Not independently tested |
| 74 | `BARCODE_FORMAT_DAFT` | DAFT | 1D | 1D | `src/decoders/other/batch11_decoders.cpp` | Implemented / Not independently tested |
| 75 | `BARCODE_FORMAT_DPD` | DPD | 1D | 1D | `src/decoders/other/batch11_decoders.cpp` | Implemented / Not independently tested |
| 76 | `BARCODE_FORMAT_ISBN_13` | ISBN-13 | 1D | 1D | `src/decoders/common/ean_upc_decoder.cpp` | Implemented / Not independently tested |
| 77 | `BARCODE_FORMAT_ISSN` | ISSN | 1D | 1D | `src/decoders/common/ean_upc_decoder.cpp` | Implemented / Not independently tested |
| 78 | `BARCODE_FORMAT_JAN_13` | JAN-13 | 1D | 1D | `src/decoders/common/ean_upc_decoder.cpp` | Implemented / Not independently tested |
| 79 | `BARCODE_FORMAT_NEC_2_OF_5` | NEC 2 Of 5 | 1D | 1D | `src/decoders/code2of5/nec_2of5_decoder.cpp` | Implemented / Not independently tested |
| 80 | `BARCODE_FORMAT_UPU_ID_TAG` | UPU Id Tag | 1D | Postal | `src/decoders/postal/upu_id_tag_decoder.cpp` | Implemented / Not independently tested |
| 81 | `BARCODE_FORMAT_POSICODE` | Posicode | 1D | 1D | `src/decoders/other/posicode_decoder.cpp` | Implemented / Not independently tested |
| 82 | `BARCODE_FORMAT_QR_CODE` | QR Code | 2D | 2D | `src/2d/qr/qr_decoder.cpp` | Implemented / Not independently tested |
| 83 | `BARCODE_FORMAT_MICRO_QR_CODE` | Micro QR Code | 2D | 2D | `src/2d/qr/qr_decoder.cpp` | Implemented / Not independently tested |
| 84 | `BARCODE_FORMAT_DATA_MATRIX` | Data Matrix | 2D | 2D | `src/2d/datamatrix/dm_decoder.cpp` | Implemented / Not independently tested |
| 85 | `BARCODE_FORMAT_AZTEC_CODE` | Aztec Code | 2D | 2D | `src/2d/aztec/aztec_decoder.cpp` | Implemented / Not independently tested |
| 86 | `BARCODE_FORMAT_PDF417` | PDF417 | 2D | Stacked | `src/2d/pdf417/pdf417_decoder.cpp` | Implemented / Not independently tested |
| 87 | `BARCODE_FORMAT_COMPACT_PDF417` | Compact PDF417 | 2D | Stacked | `src/2d/pdf417/pdf417_decoder.cpp` | Implemented / Not independently tested |
| 88 | `BARCODE_FORMAT_MAXICODE` | Maxicode | 2D | 2D | `src/2d/maxicode/maxicode_decoder.cpp` | Implemented / Not independently tested |
| 89 | `BARCODE_FORMAT_MICRO_PDF417` | Micro PDF417 | 2D | Stacked | `src/2d/micropdf417/micropdf417_decoder.cpp` | Implemented / Not independently tested |
| 90 | `BARCODE_FORMAT_RMQR_CODE` | rMQR Code | 2D | 2D | `src/2d/qr/qr_decoder.cpp` | Implemented / Not independently tested |
| 91 | `BARCODE_FORMAT_DOTCODE` | Dotcode | 2D | 2D | `src/2d/dotcode/dotcode_decoder.cpp` | Implemented / Not independently tested |
| 92 | `BARCODE_FORMAT_HAN_XIN` | Han Xin | 2D | 2D | `src/2d/hanxin/hanxin_decoder.cpp` | Implemented / Not independently tested |
| 93 | `BARCODE_FORMAT_GRID_MATRIX` | Grid Matrix | 2D | 2D | `src/2d/gridmatrix/gridmatrix_decoder.cpp` | Implemented / Not independently tested |
| 94 | `BARCODE_FORMAT_CODE_ONE` | Code One | 2D | 2D | `src/2d/codeone/codeone_decoder.cpp` | Implemented / Not independently tested |
| 95 | `BARCODE_FORMAT_GS1_COMPOSITE_CCA` | GS1 Composite CC-A | 2D | Composite | `src/2d/gs1_composite/gs1_composite_decoder.cpp` | Implemented / Not independently tested |
| 96 | `BARCODE_FORMAT_GS1_COMPOSITE_CCB` | GS1 Composite CC-B | 2D | Composite | `src/2d/gs1_composite/gs1_composite_decoder.cpp` | Implemented / Not independently tested |
| 97 | `BARCODE_FORMAT_GS1_COMPOSITE_CCC` | GS1 Composite CC-C | 2D | Composite | `src/2d/gs1_composite/gs1_composite_decoder.cpp` | Implemented / Not independently tested |
| 98 | `BARCODE_FORMAT_QR_CODE_MODEL_1` | QR Code Model 1 | 2D | 2D | `src/2d/qr/qr_model1_decoder.cpp` | Implemented / Not independently tested |
| 99 | `BARCODE_FORMAT_ULTRACODE` | Ultracode | 2D | Color | `src/2d/ultracode/ultracode_decoder.cpp` | Implemented / Not independently tested |
| 100 | `BARCODE_FORMAT_JAB_CODE` | JAB Code | 2D | Color | `src/2d/jabcode/jabcode_decoder.cpp` | Implemented / Not independently tested |
