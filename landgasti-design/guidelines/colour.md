# Colour

The palette has four families in both themes: white or near-black grounds, greys, indigo (blue) and red. Functional colours sit beside them: teal-green for success, amber for warnings and rating stars, and indigo for information. Exact values are in `tokens/`; every role with its light and dark value is in [docs/colour-roles.md](../docs/colour-roles.md).

## Brand colours

| Colour | Screen | Print (CMYK, from the logo master) | Use |
| --- | --- | --- | --- |
| Midnight Indigo | #112148 | C100 M90 Y38 K46 | Logo tile, headings, header, footer, brand bands |
| Vivid Crimson | #ED2224 | C0 M99 Y100 K0 | Logo linework, the G, map pins, icon discs |
| White | #FFFFFF | Paper | Logo plot lines and pin on indigo |

Pantone matches are still to be confirmed with the printer (see [print.md](print.md)).

## Rules

- **Use semantic roles, never raw hex or palette steps,** in designs and code: `text`, not `slate-700`; `cta`, not `#DC1E21`.
- **Ration the red: at most one prominent red call to action per view.** The unchanged logo, a small location mark, and deliberate service-card discs or hover edges are limited brand accents. Ordinary interface icons, outline badges, borders and selected navigation are indigo or grey. Functional errors are not limited by the brand-accent rule.
- **The red that carries text is `cta` (#DC1E21),** because white on it is 4.94:1. The logo red #ED2224 (`logo-crimson`) gives white only 4.33:1, so it carries icons and text 24px and up only.
- **Hover darkens:** `cta-hover` (#C41A1D, white 5.98:1). Never lighten a red fill; landgasti.com's lighter hover drops white text to 3.5:1.
- **Focus is indigo, never red** (light indigo in dark, white on indigo bands), so a focus ring can't be mistaken for an error.
- **Midnight Indigo is `primary` on every platform.** Red is the named call-to-action colour, `cta`, so checkboxes, switches and selections don't turn red. It is not called "accent": iOS's AccentColor is the app-wide tint (indigo here) and shadcn/ui's `accent` is a hover highlight.
- **Status colours always come with a word or an icon** (WCAG 1.4.1).

| Status | Text / icon | Fill | Use |
| --- | --- | --- | --- |
| Error | `error` | `error-container` | Something is wrong or blocked: boundary change, failed upload |
| Warning | `warning` (amber 800 / 300) | `warning-container` | Needs attention soon: visit overdue, document expiring |
| Success | `success` (teal-green) | `success-container` | Done or verified |
| Info | `info` (indigo 700 / 300) | `info-container` | Neutral information: scheduled, for your information |
| Neutral | `neutral` | `neutral-container` | Quiet tags |

  Success is teal-green (#006A5D), with a label or icon so meaning does not depend on red/green discrimination. The semantic `warning` colour is reserved for status; charts use their own `chart-*` tokens, which may contain related hues without conveying status.
- **Rating stars** (#FFC107, `rating`) are decorative and always sit beside the numeric rating. They are not a warning.
- **Interaction states** are colours too: `hover`, `pressed` (indigo 100 in light, so it stays readable under `text-muted`), `selected` and `focus`. Raised items (menus, dialogs, sheets) use `surface-raised`.

## Dark theme

Dark maps the same families to black, dark grey, blue and red. It is a separate set of values, not an inverted light theme.

- Grounds are near-black and dark grey: #121212 page, #181818 alternate sections, #1E1E1E cards, #242424 nested panels. No pure black and no navy grounds.
- Text is off-white: #F2F2F2 headings, #D4D4D4 body, #A3A3A3 secondary.
- **Brand bands stay Midnight Indigo** (#112148). That is where the brand colour lives on dark pages.
- Indigo can't be text on near-black (1.2:1), so `primary` lifts to light indigo #9FB1E6. Red text lifts to #FF6B6D, because #DC1E21 is only 3.8:1 on #121212. Button fills stay #DC1E21 with white labels.
- Depth comes from lighter surfaces, not shadows: `surface` #1E1E1E for cards and `surface-raised` #242424 for menus, dialogs and sheets.
- Use the dark-mode logo on dark grounds (only its letters turn white; see [logo.md](logo.md)) and the reversed logo on indigo bands.

## Chart colours

Charts use `chart-1` to `chart-5`, always in that order, with their own light and dark values (in `tokens/`). Red is not a chart-series colour. The supplied package does not include a reproducible colour-vision separation check, so validate the actual chart before release. `chart-3` is under 3:1 on white: essential marks need a contrasting outline or pattern as well as readable labels and a table view. Full rules: [components/data-display.md](../components/data-display.md).

## How the palette was built

Six scales (indigo, crimson, slate, grey, green, amber) use OKLCH on Tailwind v4's 50–950 lightness steps; amber takes Tailwind's amber values with the rating yellow #FFC107 pinned at 400. The brand values and the verified role values are pinned as steps, and the steps in between are interpolated. The dark theme uses separate, lighter steps, the approach of Material 3, Radix and Apple's HIG. Grey adds steps 750 and 850 because dark themes need finer surface steps. See [palette.png](../docs/palette.png).
