# Typography

**Poppins** is the brand typeface, in four weights: 400 Regular, 500 Medium, 600 SemiBold and 700 Bold. **Noto Sans Telugu** sets Telugu, which Poppins doesn't cover. Both are under the SIL Open Font License (`assets/fonts/OFL.txt`, `assets/fonts/OFL-NotoSansTelugu.txt`), which allows embedding in websites and apps.

## Font files

| Where | Files | Notes |
| --- | --- | --- |
| Web | `assets/fonts/Poppins-{400,500,600,700}.woff2` (Latin), `Poppins-*-latin-ext.woff2` (Latin Extended, includes ₹), `NotoSansTelugu-*-telugu.woff2` | `build/web/fonts.css` loads them with `unicode-range`, so a browser only downloads a file when the page uses those characters |
| iOS and Android | `assets/fonts/app/Poppins-{Regular,Medium,SemiBold,Bold}.ttf`, `NotoSansTelugu-*.ttf` | Full Poppins (Latin, Latin Extended and Devanagari, about 1,000 glyphs). Bundling the Telugu files is optional: both systems fall back to a system Telugu font |
| Print and Figma | Install the TTFs, or use Poppins and Noto Sans Telugu from Google Fonts | Figma has both as Google Fonts |

Ship every weight you use: a custom font only has the weights whose files are included, and synthesised bold looks worse than the real one.

## Type scale

One role-based scale for every platform. The roles follow Material 3's names (display, headline, title, body, label); sizes are tuned to landgasti.com. Numbers are px on the web, pt on iOS and sp on Android. Line heights sit on a 4px grid. Exact values: `tokens/primitives.tokens.json` under `typography`.

| Token | Size / line | Weight | Use | Material 3 | iOS text style (relativeTo) |
| --- | --- | --- | --- | --- | --- |
| display-lg | 48 / 56 | Bold | Web hero on large screens; posters, social headlines | displayLarge | Large Title |
| display-md | 40 / 48 | Bold | Web hero on tablets; large banners | displayMedium | Large Title |
| display-sm | 32 / 40 | Bold | Section titles; the hero on phones | displaySmall | Title 1 |
| headline-lg | 28 / 36 | Bold | Page titles in the apps and portal | headlineLarge | Title 1 |
| headline-md | 24 / 32 | Bold | Sub-page titles | headlineMedium | Title 2 |
| headline-sm | 22 / 28 | Bold | Card titles | headlineSmall | Title 2 |
| title-lg | 20 / 28 | SemiBold | Standalone links with an arrow, large list titles | titleLarge | Title 3 |
| title-md | 18 / 24 | SemiBold | App bar and dialog titles | titleMedium | Headline |
| title-sm | 16 / 24 | SemiBold | List and card titles, desktop navigation, footer column heads | titleSmall | Headline |
| body-lg | 16 / 24 | Regular | Default copy; text inside fields | bodyLarge | Body |
| body-md | 14 / 20 | Regular | Card descriptions, table cells, footer copy | bodyMedium | Subheadline |
| body-sm | 13 / 20 | Regular | Captions, hints, timestamps (`text-muted`) | bodySmall | Footnote |
| label-lg | 16 / 24, 1px tracking | Medium | Buttons | labelLarge | Body |
| label-md | 14 / 20 | Medium | Form labels, badges, tabs, menu items, small buttons | labelMedium | Subheadline |
| label-sm | 12 / 16 | Medium | Tab-bar labels, chips, chart axes | labelSmall | Caption 1 |
| label-xs | 11 / 16 | Medium | Counts on badges and the smallest annotations only | (no slot; use directly) | Caption 2 |

On the web, `text-display-lg` … `text-label-xs` set size, line height and weight together. Tailwind's own size names are kept only where shadcn/ui uses them, pointing at the same sizes: `text-xs` 12, `text-sm` 14, `text-base` 16, `text-lg` 18, `text-xl` 20, `text-2xl` 24. Sizes outside the scale (such as `text-3xl`) don't exist.

Why the scale changed from landgasti.com's: the site's names (hero, section-title, eyebrow, nav) described website sections and didn't map to app text styles; its hero (30px) was smaller than its section titles (32px); its headings had tight line heights (22/26, 16/19); and it had no 11 or 12px sizes, which tab bars and captions need.

| landgasti.com style | Now |
| --- | --- |
| hero 30/36 SemiBold, UPPERCASE | display-lg on desktop, display-sm on phones (keep UPPERCASE if wanted) |
| section-title 32/38 | display-sm 32/40 |
| card-title 22/26 | headline-sm 22/28 |
| title-sm 16/19 Bold | title-sm 16/24 SemiBold |
| eyebrow 16/24, UPPERCASE | body-lg, UPPERCASE, `text-muted` |
| body 16/24, input 16/24 | body-lg |
| body-sm 14/24 | body-md 14/20 |
| caption 13/20 | body-sm 13/20 |
| label 14/20 Medium; badge 15/20 Medium | label-md 14/20 |
| nav 16/24 SemiBold | title-sm |
| button 16/24 Medium, 1px tracking | label-lg |
| link-lg 20/24 SemiBold | title-lg 20/28 |

## Numbers and symbols

- **Rupee sign:** ₹ is in Poppins, but in the Latin Extended file on the web. Keep both files loaded (`build/web/fonts.css` does), or prices show ₹ in a fallback font.
- **Tabular figures:** Poppins has no tabular (fixed-width) figures, so digits have different widths and `font-variant-numeric: tabular-nums` has no effect. Right-align numbers in tables, give amounts the same number of decimal places, and give live-changing numbers (timers, counters) a fixed-width box.
- **Indian number format:** write ₹1,25,000 (lakh grouping) in Indian-language and India-only copy; use the international format (₹125,000) only where the audience expects it. Be consistent within a product.

## Telugu and Hindi

- Telugu: Noto Sans Telugu, at the same size as the Poppins text around it. Telugu is a tall script and needs more line height than Latin; as a rule of thumb, start Telugu paragraphs at about 1.6 × the font size and check the result.
- Hindi (Devanagari): Poppins includes Devanagari, so no second font is needed.
- Set `lang="te"` or `lang="hi"` on the element so screen readers and line breaking work.

## Rules

- Headings, buttons and labels use Title Case ("What We Monitor", "Register (Free)"). Body copy uses sentence case. Only the hero and eyebrow may be UPPERCASE.
- Don't set body text below 14px on screen or 12pt in print. Avoid Poppins Light.
- Headings use the `heading` colour; body uses `text`; secondary lines use `text-muted`.
- iOS: scale with Dynamic Type (`Font.custom("Poppins-Regular", size: 16, relativeTo: .body)`) using the PostScript names `Poppins-Regular`, `-Medium`, `-SemiBold`, `-Bold`. `build/ios/LandGastiTokens.swift` has every style.
- Android: `build/android/LandGastiTheme.kt` fills every Material 3 type role with the scale; sizes are in sp.

## Voice

- The company speaks as **we**; the reader is **you** and **your property**.
- Be reassuring, precise and professional. Name the concrete work: inspections, physical and legal monitoring, photos, videos, measurements, timely alerts.
- Calls to action are verbs: Enquire, Register (Free), Subscribe, Explore More.
- Don't invent claims such as response times, guarantees or certifications. No emoji.
