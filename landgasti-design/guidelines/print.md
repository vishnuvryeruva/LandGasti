# Print and brand materials

All print work is **CMYK at 300 dpi with a 3mm bleed**. Export as **PDF/X-1a** for newspapers and **PDF/X-4** elsewhere. Use the printer's colour profile; if they name none, use ISO Coated v2 (FOGRA39), or PSO Coated v3 (FOGRA51), the newer coated standard. Print has no dark theme: the brand colours below apply everywhere.

## Brand colours in print

| Colour | Screen | CMYK (logo master, rounded) | Notes |
| --- | --- | --- | --- |
| Midnight Indigo | #112148 | C100 M90 Y38 K46 | About 274% total ink, within the limits of ISO Coated v2 (330%) and PSO Coated v3 (300%); check the printer's own limit. A four-plate build, so small text can blur if plates shift; consider a Pantone spot for stationery |
| Vivid Crimson | #ED2224 | C0 M99 Y100 K0 | Bright warm red; prints reliably |
| Black text | — | K100 | Use C60 M40 Y40 K100 rich black only for large solid areas |

These builds assume coated paper; letterheads on uncoated stock print duller. **To do:** confirm Pantone matches (coated and uncoated) with the printer using a physical Pantone guide, then record them in `tokens/print.tokens.json` (`pantoneCoated`, `pantoneUncoated`).

Every other print colour (light indigo panels, grey rules and text, success and warning marks, rating stars) has a CMYK build in `tokens/print.tokens.json`, listed in [docs/print-colours.md](../docs/print-colours.md). Indigo and crimson come from the logo master; the rest were converted from the screen colours to FOGRA39, so ask the printer to proof them. Small grey text uses black-only tints (K65, K85) so it stays sharp.

## Sizes

| Item | Trim size | Bleed and safe area | Resolution |
| --- | --- | --- | --- |
| Letterhead | A4, 210 × 297mm | 3mm bleed if printed to the edge; 15–20mm margins | 300 dpi |
| Envelope | DL, 220 × 110mm (A4 folded in three) | Use the printer's template | 300 dpi |
| Visiting card | 89 × 51mm (some Indian printers use 88 × 55mm) | 3mm bleed (artwork 95 × 57mm); 3–5mm safe area | 300 dpi |
| Employee ID card | ISO/IEC 7810 ID-1 (CR80), 85.60 × 53.98mm | 2–3mm bleed per card printer; keep 3mm clear of the rounded corners | 300 dpi |
| Roll-up standee | 3 × 6ft most common (also 2 × 5ft, 2.5 × 6ft) | Extra space at the base for the hardware; confirm with the vendor | 150–300 dpi at full size |
| Flex banner | Custom, in feet | 3mm bleed or as the vendor asks | 72–100 dpi at full size (150 if read within 6ft) |
| Hoarding | 10 × 5, 20 × 10, 40 × 20ft; 60 × 20ft unipole | Vendor template | 15–40 dpi at full size; vector logo and text |
| Newspaper ad | Sold per sq cm; minimum 4 × 5cm, front page 12 × 20cm (Eenadu Hyderabad, Times of India) | Get the column-width chart from the ad desk | 300 dpi, PDF/X-1a |

## Rules

- Logo: full-colour on white paper; the dark-mode logo on dark printed grounds; the reversed logo on indigo or photographs. Never smaller than the minimum size in [logo.md](logo.md).
- Type sizes (`print.type` in the tokens): display 36pt, headline 24pt, title 16pt, body 12pt (14pt preferred for public-facing material), small 9pt for footers, legal lines and ID-card details only. Poppins Regular or Medium for text; no light weights; no text over busy photos.
- Telugu copy (for example Eenadu ads) is set in Noto Sans Telugu; Poppins has no Telugu letters. Hindi can stay in Poppins.
- Text is 100% black (K100), never a four-colour black. Rich black (C60 M40 Y40 K100) is for large solid areas only.
- Outdoor: 5–7 words per hoarding, headlines about 10–13 inches tall for a 30–40m read (rule of thumb: 1 inch of letter height per 10 feet of distance), larger for highways, and proof on the real flex material, because blues shift on PVC.
- Never put small text on Vivid Crimson; use white type 24pt and up, or indigo text on white.

## To get from vendors

- Pantone matches for indigo and crimson (coated and uncoated)
- Newspaper column widths from the Eenadu and Times of India ad desks
- The ID-card printer's bleed and template
- Hoarding and standee templates from the outdoor vendor
