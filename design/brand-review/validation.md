# Land Gasti brand template validation

Reviewed 20 October 2026. Result: **PASS with 5 schema-compatibility warnings**.

## Build and token checks

`npm run validate` completed with exit code **0** after final source integration.

| Check | Result |
| --- | --- |
| Terrazzo token validation | No errors |
| Token, web, Android, iOS and Figma exports | Completed |
| UI preview generation | Completed |
| Reusable template generation | 7 templates, filled previews and gallery completed |
| Configured contrast checks | **92 pairs checked; 0 failing** |
| DESIGN.md lint | **0 errors; 5 warnings; 1 informational summary** |

The five lint warnings are compatibility limits in `@google/design.md` 0.4.0:

- `borderColor` is not a recognized component sub-token in `button-secondary`, `input`, `input-focus` and `badge-outline` (4 warnings).
- `modes` is not recognized by that tool’s schema and is ignored by its export commands (1 warning).

The project’s custom build successfully produced the light and dark exports. These warnings do not indicate failed colour references, but consumers should use the supplied build pipeline rather than assume `designmd` export preserves those additional fields.

## Browser and print review

Ten layout cases were inspected in isolated Google Chrome through Playwright, using local assets and a temporary browser profile:

| Preview | Widths / output | Result |
| --- | --- | --- |
| Template gallery | 1440px and 390px | Pass |
| Letterhead | 1280px browser; A4 PDF | **1 page** |
| Property report | 1280px browser; A4 PDF | **1 page** |
| Property update email | 320px, 375px, 600px and 900px | Pass |
| Email signature | 320px | Pass |
| Presentation | 1360px browser; 1280×720 slides | **2 PDF pages** |

Across these cases: **0 horizontal overflow findings, 0 clipped document/slide descendants, 0 missing images, 0 unresolved preview fields and 0 page JavaScript errors**. Fonts loaded successfully. The report’s initial second-page spill was corrected and its A4 proof rechecked without reducing the 12pt body text. Numbered presentation fields were also corrected and verified.

## Review files

- `gallery-desktop.png` and `gallery-mobile.png`: complete template galleries.
- `letterhead.pdf` and `property-report.pdf`: A4 browser proofs.
- `presentation.pdf`: two-slide browser proof.
- `letterhead-page-1.png`, `property-report-page-1.png` and `presentation-page-1.png` / `presentation-page-2.png`: individual page previews.
- `email-mobile.png`, `email-mobile-375.png`, `email-600.png`, `email-desktop.png` and `signature-mobile.png`: email width checks.
- `results.json` and `gallery.json`: structural inspection measurements.

## Scope and limits

These are Chromium browser and RGB PDF proofs. They do not certify rendering in Outlook, Gmail, Apple Mail or other email clients, and they are not CMYK printer proofs. Production email requires replacement of all fields and a hosted logo asset; the local SVG in the filled preview is for review. Contrast results cover the 92 configured token pairs and are not a full accessibility audit of an implemented product. No email was sent and nothing was published.

Gallery screenshots use a tall capture viewport so Chromium paints all embedded previews; responsive widths were preserved. The design and sample client content remain a proposal pending owner confirmation.
