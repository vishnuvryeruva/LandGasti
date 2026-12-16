# Logo

The logo is never redrawn, stretched, rotated or cropped. All files in `assets/logos/` come from the master **Land Gasti Logo.ai**.

The mark is a land plot drawn as survey lines with corner markers, forming the letters L and G, with a map pin dropped on the plot.

| File | Use |
| --- | --- |
| `land-gasti-logo-horizontal.svg` | **Primary logo, light mode.** White and light grounds. Indigo tile, "Land / Gasti" in indigo, crimson G |
| `land-gasti-logo-horizontal-dark.svg` | **Dark mode.** Dark pages, cards and panels. Same artwork; only the "Land" and "asti" letters are white |
| `land-gasti-logo-horizontal-themed.svg` | **Websites.** One file for both themes, inlined into the page; the letters follow the theme (see "Using the logo in products") |
| `land-gasti-logo-stacked.svg` | Narrow spaces, light mode: tile above "Land Gasti" |
| `land-gasti-logo-stacked-dark.svg` | Narrow spaces, dark mode |
| `land-gasti-logo-reversed.svg` | **Indigo bands, footers and photos.** The brand book's reversed logo: no tile, white type, crimson G, transparent background |
| `land-gasti-logo-horizontal-on-indigo.svg` | The reversed logo with its Midnight Indigo field built in |
| `land-gasti-symbol.svg` | The tile alone: favicons, avatars, social profile pictures (works on light and dark) |
| `land-gasti-app-icon-indigo.svg` | App icon (default) |
| `land-gasti-app-icon-crimson.svg` | App icon for promotional use |
| `land-gasti-app-icon-white.svg` | App icon on white; needs a border or shadow on white grounds |

## Which logo where

| Background | Logo |
| --- | --- |
| White or light page | Full-colour logo |
| Dark page, card or panel (#121212 to #242424) | Dark-mode logo |
| Midnight Indigo band or footer | Reversed logo (the tile would merge into the indigo) |
| Busy photograph | Reversed logo, on a darkened area of the photo |
| Partner or sponsor material on a dark ground | Full-colour logo on a white panel |

## The dark-mode logo

The dark-mode logo is the primary logo with one change: the indigo "Land" and "asti" letters become white.

| Part | Light mode | Dark mode |
| --- | --- | --- |
| Tile | Indigo #112148 | Indigo #112148 (unchanged) |
| Plot lines and pin | White | White (unchanged) |
| Red linework, corner markers and the G | Crimson #ED2224 | Crimson #ED2224 (unchanged) |
| "Land" and "asti" letters | Indigo #112148 | **White #FFFFFF** |

- All three logo colours stay, so the logo looks the same in both themes.
- Indigo letters on the dark page would be 1.2:1 and disappear; white letters are 18.7:1. They also match the white plot lines and the brand book's reversed logo.
- Don't use other letter colours (such as light indigo): the logo colours are fixed.
- On near-black, the tile's outer edge is faint. That is expected; the white and crimson lines carry the mark. Don't add an outline, glow or shadow to the tile.

## Rules

- **Never put the full-colour logo directly on a dark ground;** its indigo letters disappear. Never make a dark version with CSS filters or "invert" effects; they change the colours.
- **Clear space:** at least one tile corner-marker width (about 1/8 of the tile) on every side.
- **Minimum size:** still to be set in the brand book. Common practice is about 20–25mm wide in print and 100–120px wide on screen for the horizontal logo. The dark-mode logo stays legible down to 24px tall.
- **Logo colours are fixed:** Midnight Indigo #112148, Vivid Crimson #ED2224 and white. The G is always crimson.
- **Profile pictures:** use the symbol. Platforms crop to a circle, so keep the mark inside the central 70% of the square.
- **In video,** open with the subject, not the logo; show the logo in the last 2–3 seconds or as a small corner mark.

## Using the logo in products

- **Web (theme toggle):** inline `land-gasti-logo-horizontal-themed.svg` into the page, for example as a React component. Its letters use `fill="var(--logo-wordmark, #112148)"`, and `build/web/theme.css` sets `--logo-wordmark` to indigo in light and white in dark. One file, no extra download, and it switches instantly with the theme. The `dark` class must be on `<html>`. Size it with CSS height; the width follows.
- **Web (image files):** if the logo must be an `<img>`, use `<picture>` with `<source srcset="land-gasti-logo-horizontal-dark.svg" media="(prefers-color-scheme: dark)">`. Only the matching file downloads, but it follows the device setting, not an in-app toggle. Two `<img>` tags with one hidden would download both.
- **iOS:** one image set in the asset catalog with Any (`land-gasti-logo-horizontal.svg`) and Dark (`land-gasti-logo-horizontal-dark.svg`) appearances, with Preserve Vector Data on. The system switches automatically.
- **Android:** a vector drawable in `res/drawable/` and its dark version under the same name in `res/drawable-night/`.
- **Email:** email apps handle dark mode inconsistently, and some recolour backgrounds. Use the full-colour logo on a white header area.
- **Production:** run SVGs through an optimiser such as SVGO before shipping. It strips metadata (some tools add a provenance block of about 7KB on save) without changing the artwork.

## Motifs

`assets/motifs/` holds the brand's only illustrative shapes: the map pin (crimson and indigo) and the security pattern, a 3 × 3 grid of survey markers. Use the pin large and faint behind content (crimson at about 10% on white, white at about 12% on indigo) or small as a location marker. Use the security pattern as a small accent, never as a full-bleed texture.
