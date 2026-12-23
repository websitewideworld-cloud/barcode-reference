# PostalDecode — Complete Source-Verified Coverage Report

- **GitHub URL:** https://github.com/websitewideworld-cloud/PostalDecode
- **Inspected Commit:** `efa46d9`
- **License:** Apache-2.0
- **Language / Build:** C/C++ (CMake)
- **Gallery / Image Decoding:** Supported
- **Direct Camera Support:** Supported
- **Total Registered Format IDs:** 9
- **Decoder Files Verified on Disk:** 9

> Note: Status `Implemented / Not independently tested` confirms the decoder `.cpp` source file exists in this repository at the inspected commit; it does not claim independent real-world fixture certification.

| ID | Enum Identifier | Format Name | Dim | Category | Decoder Implementation | Status |
|---:|---|---|---|---|---|---|
| 2 | `POSTAL_FORMAT_POSTNET` | Postnet | 1D | Postal | `src/formats/postnet/postnet_decoder.cpp` | Implemented / Not independently tested |
| 3 | `POSTAL_FORMAT_PLANET` | Planet | 1D | Postal | `src/formats/planet/planet_decoder.cpp` | Implemented / Not independently tested |
| 4 | `POSTAL_FORMAT_RM4SCC` | RM4SCC | 1D | Postal | `src/formats/rm4scc/rm4scc_decoder.cpp` | Implemented / Not independently tested |
| 5 | `POSTAL_FORMAT_KIX` | KIX | 1D | Postal | `src/formats/kix/kix_decoder.cpp` | Implemented / Not independently tested |
| 6 | `POSTAL_FORMAT_JAPAN_POST` | Japan Post | 1D | Postal | `src/formats/japan_post/japan_post_decoder.cpp` | Implemented / Not independently tested |
| 7 | `POSTAL_FORMAT_IMB` | USPS IMb | 1D | Postal | `src/formats/imb/imb_decoder.cpp` | Implemented / Not independently tested |
| 8 | `POSTAL_FORMAT_AUSPOST` | Australia Post 4-State | 1D | Postal | `src/formats/auspost/auspost_decoder.cpp` | Implemented / Not independently tested |
| 9 | `POSTAL_FORMAT_MAILMARK` | Royal Mail Mailmark 4-State | 1D | Postal | `src/formats/mailmark/mailmark_decoder.cpp` | Implemented / Not independently tested |
| 10 | `POSTAL_FORMAT_KOREA_POST` | Korea Post | 1D | Postal | `src/formats/korea_post/korea_post_decoder.cpp` | Implemented / Not independently tested |
