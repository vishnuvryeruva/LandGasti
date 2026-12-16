## Overview

Land Gasti monitors and secures plots, homes and rental property for owners, NRIs and investors in Hyderabad. The interface should feel calm, precise and trustworthy: white and cool-grey space, Midnight Indigo for structure, and one crimson moment per view. Poppins is the brand typeface (Noto Sans Telugu for Telugu). Component styles follow landgasti.com, corrected only where the site fails WCAG 2.2 AA. The logo is never redrawn or recoloured.

Full guidelines live in `guidelines/`; exact values live in `tokens/` (W3C DTCG 2025.10).

## Colors

Four families in both themes: white or near-black grounds, cool greys, indigo, and red, plus functional colours: teal-green for success, amber for warnings and rating stars, indigo for information. `npm run check:contrast` checks the configured pairs in `src/contrast-pairs.json` against their text or non-text contrast thresholds. This validates those token combinations, not a complete interface; check actual content, states and adjacent colours in each implementation.

- `primary` (Midnight Indigo #112148) carries headings, the logo tile, brand bands and interface details. It is not the call-to-action colour.
- `cta` (#DC1E21) is the only red fill that carries text: the primary button and alert badges. White on it is 4.94:1. `logo-crimson` (#ED2224) is for the logo, map pins and icon discs only; white on it is 4.33:1, so never set small text on it.
- At most one prominent red call to action per view. The logo, small location marks and deliberate service-card discs or hover edges are limited brand accents; functional errors remain visible regardless of this limit. Ordinary interface icons, outlines and selected navigation are indigo or grey. Links may turn `cta-text` on hover.
- Focus is a 2px `focus` ring (indigo; light indigo in dark) with 2px offset on buttons, links and cards; on indigo bands it is `focus-on-band` (white). A focused field gets a 2px `primary` border with a soft halo. Focus is never red, so it can't be mistaken for an error.
- `cta` is not called accent: on iOS the AccentColor asset is the app-wide tint (indigo), and shadcn/ui's `accent` is a hover highlight.
- Status colours always come with a word or an icon (WCAG 1.4.1): `error` (red), `warning` (amber), `success` (teal-green, distinct from red for colour-blind users), `info` (indigo), each with a `-container` fill.
- Interaction states: `hover`, `pressed` (the only feedback on touch screens), `selected`, and the `focus` ring. Menus, dialogs and sheets use `surface-raised`.
- Rating stars use the `rating` colour and always sit beside the numeric rating.

### Dark mode

Dark mode maps the same families to near-black, dark grey, light indigo and red. The `modes.dark.colors` block overrides the light values above, token for token. Dark is a separate set of values, not an inversion of light.

<!-- DARK_TABLE -->

Logo in dark mode: use the dark-mode logo (`assets/logos/land-gasti-logo-horizontal-dark.svg`). It is the same artwork with only the "Land" and "asti" letters turned white (`logo-wordmark`); the indigo tile, white plot lines and crimson G never change. On indigo bands and footers, use the reversed logo (`land-gasti-logo-reversed.svg`). On websites, inline `land-gasti-logo-horizontal-themed.svg`, whose letters follow `--logo-wordmark`.

## Typography

Poppins 400, 500, 600 and 700 (`assets/fonts/`); Noto Sans Telugu for Telugu. One role-based scale for web (px), iOS (pt) and Android (sp), named like Material 3: `display-lg/md/sm` (48, 40, 32), `headline-lg/md/sm` (28, 24, 22), `title-lg/md/sm` (20, 18, 16, SemiBold), `body-lg/md/sm` (16, 14, 13), `label-lg/md/sm/xs` (16 with 1px tracking for buttons, 14, 12, 11). Line heights sit on a 4px grid. Headings are Bold or SemiBold in `heading`; body copy is `body-lg` or `body-md` in `text`; secondary lines are `body-sm` in `text-muted`. Headings, buttons and labels use Title Case; body copy uses sentence case. Text in fields is 16px so iOS Safari doesn't zoom. Don't set body text below 14px on screen. Poppins has no tabular figures: right-align numbers in tables.

## Layout

Spacing is a 4px grid with an 8px rhythm: 0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96. Website content sits in a centred 1140px column; sections alternate `background` and `background-alt` with 48px (phone) to 96px (desktop) vertical padding. Phone screens have 16px side margins. Touch targets are at least 44 × 44pt on iOS, 48 × 48dp on Android and 44px for primary actions on the web (24px minimum). Motion: 150ms (feedback), 300ms (menus, card lift) and 450ms (sheets, dialogs) with Material 3's standard, enter and exit curves; respect reduced-motion settings.

## Elevation & Depth

Three levels: 1 (cards), 2 (menus, popovers), 3 (dialogs, sheets, toasts). Light theme: soft shadows; landgasti.com's wide service-card shadow (0 5px 90px at 10% black) stays for service cards. Dark theme: depth comes from lighter surfaces (`background` #121212 → `surface` #1E1E1E → `surface-raised` #242424), because shadows barely show on near-black.

## Shapes

Radius scale: none (inputs, square as on landgasti.com), xs 4px (menus, tooltips), sm 6px (buttons, step cards, alerts), md 12px (photos, dialogs), lg 16px (service and property cards, FAB), xl 24px (bottom sheets), full (pills, badges, chips, avatars, the icon disc).

## Components

- Button: `label-lg` (16px Medium, 1px letter spacing), 12 × 24px padding, 6px corners, `cta` fill. Hover darkens to `cta-hover`; it never lightens. A secondary action uses the outline `button-secondary`; never two red buttons side by side.
- Input: square, `border-control` edge, 12 × 16px padding, 16px text, a visible label above. Errors use a 2px `error` border plus a message that says how to fix it.
- Badge: `label-md` (14px Medium) pill, 4 × 20px padding. The outline badge ring is grey, not red. Warning badges use `warning-container` and `warning`.
- Service card: `surface`, 16px corners, 64 × 32px padding, the service-card shadow; on hover it lifts 10px, gains a 5px `logo-crimson` bottom edge and the title turns `cta-text`.
- Icons are Bootstrap Icons 1.13.1, filled, single ink; in a service card a white glyph sits in the 64px `logo-crimson` disc.
- Selection and state: checkboxes, radios, switches, selected options, active tabs, the current sidebar item and the current step all use `primary` (indigo), often on a `tint` fill. Focus is indigo. Red is never a selected or focus colour.
- Menus and selects: `surface-raised` panel, 4px corners, 44px rows; open on click, not hover; one submenu level at most. On phones use the native picker or a bottom sheet.
- Toasts and snackbars: `inverse-surface` bar, one at a time, one action in `inverse-primary`; errors stay until dismissed.
- Dialogs: `surface-raised`, 12px corners, `scrim` behind; the confirming button names the action and is indigo, not red, even when destructive.
- Tables: `surface-2` header with sort buttons and `aria-sort`; paging below; status as a badge; on phones, use a list instead.
- Charts: `chart-1` to `chart-5` in that fixed order; never red; a legend for two or more series, hover values and a table view.
- Mobile apps: a bottom tab bar with 3–5 tabs (`tint` pill behind the selected icon, `label-sm` labels), app bar, at most one red FAB (`cta`), bottom sheets instead of dropdowns, swipe actions that also exist in a menu.

Specs per component: `components/`.

## Do's and Don'ts

- Do keep red emphasis restrained: one prominent CTA, the unchanged logo and small intentional brand accents. Use indigo for ordinary interface icons and selected navigation; reserve semantic error styling for actual errors.
- Do use `cta` for red fills with text; don't put small text on `logo-crimson`.
- Do pair every status colour with a word or an icon.
- Do use semantic colour names in code; don't use raw hex or palette steps in components.
- Don't use pure black (#000000) backgrounds or pure-white body text in dark mode.
- Don't stretch, crop, redraw or filter the logo. Never put the full-colour logo on a dark ground; use the dark-mode logo there, and the reversed logo on indigo bands.
- Don't invent claims (response times, guarantees, certifications) in interface copy.
