---
version: alpha
name: Land Gasti
description: >-
  Property monitoring and security, Hyderabad. Midnight Indigo leads, Vivid Crimson is
  rationed to one moment per view, Poppins throughout. Light theme in the values below;
  dark theme in modes.dark and the Colors section. Generated from tokens/ (W3C DTCG
  2025.10) by scripts/build.mjs; edit the tokens, not this file.
colors:
  primary: "#112148"
  on-primary: "#FFFFFF"
  cta: "#DC1E21"
  cta-hover: "#C41A1D"
  on-cta: "#FFFFFF"
  logo-wordmark: "#112148"
  logo-crimson: "#ED2224"
  background: "#FFFFFF"
  background-alt: "#F3F5F8"
  surface: "#FFFFFF"
  surface-2: "#F8F9FB"
  surface-raised: "#FFFFFF"
  field: "#FFFFFF"
  hover: "#F3F5F8"
  pressed: "#DCE9FF"
  selected: "#EEF3FA"
  band: "#112148"
  on-band-strong: "#FFFFFF"
  on-band: "#DCE2EB"
  on-band-muted: "#C3CADA"
  heading: "#112148"
  text: "#3B4559"
  text-muted: "#59677B"
  tint: "#EEF3FA"
  border: "#DCE2EB"
  border-control: "#7D8AA0"
  border-strong: "#112148"
  focus: "#112148"
  focus-on-band: "#FFFFFF"
  cta-text: "#DC1E21"
  error: "#DC1E21"
  error-container: "#FFF6F6"
  success: "#006A5D"
  success-container: "#E0F6F1"
  warning: "#953D00"
  warning-container: "#FEF3C6"
  info: "#445583"
  info-container: "#EEF3FA"
  neutral: "#3B4559"
  neutral-container: "#DCE2EB"
  disabled: "#59677B"
  disabled-container: "#F3F5F8"
  inverse-surface: "#212937"
  on-inverse-surface: "#F3F5F8"
  inverse-primary: "#C3D4FA"
  skeleton: "#DCE2EB"
typography:
  display-lg:
    fontFamily: Poppins
    fontSize: 48px
    fontWeight: 700
    lineHeight: 56px
  display-md:
    fontFamily: Poppins
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
  display-sm:
    fontFamily: Poppins
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
  headline-lg:
    fontFamily: Poppins
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
  headline-md:
    fontFamily: Poppins
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
  headline-sm:
    fontFamily: Poppins
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
  title-lg:
    fontFamily: Poppins
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
  title-md:
    fontFamily: Poppins
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
  title-sm:
    fontFamily: Poppins
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
  body-lg:
    fontFamily: Poppins
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
  body-md:
    fontFamily: Poppins
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
  body-sm:
    fontFamily: Poppins
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
  label-lg:
    fontFamily: Poppins
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 1px
  label-md:
    fontFamily: Poppins
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
  label-sm:
    fontFamily: Poppins
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
  label-xs:
    fontFamily: Poppins
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
rounded:
  none: 0px
  xs: 4px
  sm: 6px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
spacing:
  0: 0px
  2: 2px
  4: 4px
  8: 8px
  12: 12px
  16: 16px
  20: 20px
  24: 24px
  32: 32px
  40: 40px
  48: 48px
  64: 64px
  80: 80px
  96: 96px
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.heading}"
  section-alt:
    backgroundColor: "{colors.background-alt}"
    textColor: "{colors.text}"
  panel-nested:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.text-muted}"
  eyebrow:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text-muted}"
    typography: "{typography.body-lg}"
  link:
    backgroundColor: "{colors.background}"
    textColor: "{colors.heading}"
    typography: "{typography.title-lg}"
  link-hover:
    backgroundColor: "{colors.background}"
    textColor: "{colors.cta-text}"
  button-primary:
    backgroundColor: "{colors.cta}"
    textColor: "{colors.on-cta}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.sm}"
    padding: 12px
  button-primary-hover:
    backgroundColor: "{colors.cta-hover}"
    textColor: "{colors.on-cta}"
  button-pill:
    backgroundColor: "{colors.cta}"
    textColor: "{colors.on-cta}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    padding: 8px
  button-indigo:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.sm}"
    padding: 12px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.heading}"
    borderColor: "{colors.border-strong}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.sm}"
    padding: 12px
  button-disabled:
    backgroundColor: "{colors.disabled-container}"
    textColor: "{colors.disabled}"
  input:
    backgroundColor: "{colors.field}"
    textColor: "{colors.heading}"
    borderColor: "{colors.border-control}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.none}"
    padding: 12px
  input-focus:
    backgroundColor: "{colors.field}"
    textColor: "{colors.heading}"
    borderColor: "{colors.primary}"
  input-error-message:
    backgroundColor: "{colors.background}"
    textColor: "{colors.error}"
    typography: "{typography.body-sm}"
  label:
    backgroundColor: "{colors.background}"
    textColor: "{colors.heading}"
    typography: "{typography.label-md}"
  card-service:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.lg}"
    padding: 32px
  card-step:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    padding: 20px
  row-hover:
    backgroundColor: "{colors.hover}"
    textColor: "{colors.text}"
  band:
    backgroundColor: "{colors.band}"
    textColor: "{colors.on-band}"
  band-heading:
    backgroundColor: "{colors.band}"
    textColor: "{colors.on-band-strong}"
    typography: "{typography.headline-sm}"
  band-eyebrow:
    backgroundColor: "{colors.band}"
    textColor: "{colors.on-band-muted}"
  badge-outline:
    backgroundColor: "{colors.background}"
    textColor: "{colors.heading}"
    borderColor: "{colors.border-control}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
  badge-alert:
    backgroundColor: "{colors.cta}"
    textColor: "{colors.on-cta}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
  badge-success:
    backgroundColor: "{colors.success-container}"
    textColor: "{colors.success}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
  badge-progress:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
  badge-neutral:
    backgroundColor: "{colors.neutral-container}"
    textColor: "{colors.neutral}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
  alert-error:
    backgroundColor: "{colors.error-container}"
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
  logo:
    backgroundColor: "{colors.background}"
    textColor: "{colors.logo-wordmark}"
  icon-disc:
    backgroundColor: "{colors.logo-crimson}"
    size: 64px
    rounded: "{rounded.full}"
  divider:
    backgroundColor: "{colors.border}"
  focus-ring:
    backgroundColor: "{colors.focus}"
    width: 2px
  focus-ring-on-band:
    backgroundColor: "{colors.focus-on-band}"
    width: 2px
  select-menu:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.text}"
    rounded: "{rounded.xs}"
  option-selected:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.primary}"
  checkbox-checked:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  switch-on:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  chip:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.primary}"
    rounded: "{rounded.full}"
  tab-selected:
    backgroundColor: "{colors.background}"
    textColor: "{colors.primary}"
  sidebar:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
  sidebar-item-active:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.primary}"
  table-header:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.heading}"
  toast:
    backgroundColor: "{colors.inverse-surface}"
    textColor: "{colors.on-inverse-surface}"
  toast-action:
    backgroundColor: "{colors.inverse-surface}"
    textColor: "{colors.inverse-primary}"
  dialog:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    padding: 24px
  alert-info:
    backgroundColor: "{colors.info-container}"
    textColor: "{colors.info}"
    rounded: "{rounded.sm}"
  alert-success:
    backgroundColor: "{colors.success-container}"
    textColor: "{colors.success}"
  skeleton:
    backgroundColor: "{colors.skeleton}"
    textColor: "{colors.heading}"
  tab-bar:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-muted}"
  tab-bar-active:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.primary}"
  bottom-sheet:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.xl}"
  fab:
    backgroundColor: "{colors.cta}"
    textColor: "{colors.on-cta}"
    rounded: "{rounded.lg}"
  calendar-today:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  alert-warning:
    backgroundColor: "{colors.warning-container}"
    textColor: "{colors.warning}"
    rounded: "{rounded.sm}"
  badge-warning:
    backgroundColor: "{colors.warning-container}"
    textColor: "{colors.warning}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
  row-pressed:
    backgroundColor: "{colors.pressed}"
    textColor: "{colors.text}"
  row-selected:
    backgroundColor: "{colors.selected}"
    textColor: "{colors.heading}"
  menu:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.text}"
    rounded: "{rounded.xs}"
  tab-bar-label:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-muted}"
    typography: "{typography.label-sm}"
modes:
  dark:
    colors:
      primary: "#9FB1E6"
      on-primary: "#112148"
      logo-wordmark: "#FFFFFF"
      background: "#121212"
      background-alt: "#181818"
      surface: "#1E1E1E"
      surface-2: "#242424"
      surface-raised: "#242424"
      field: "#121212"
      hover: "#242424"
      pressed: "#2E2E2E"
      selected: "#112148"
      heading: "#F2F2F2"
      text: "#D4D4D4"
      text-muted: "#A3A3A3"
      tint: "#112148"
      border: "#2E2E2E"
      border-control: "#737373"
      border-strong: "#E6E6E6"
      focus: "#9FB1E6"
      cta-text: "#FF6B6D"
      error: "#FF6B6D"
      error-container: "#311E1E"
      success: "#64D9C5"
      success-container: "#08302A"
      warning: "#FFD237"
      warning-container: "#461901"
      info: "#9FB1E6"
      info-container: "#112148"
      neutral: "#D4D4D4"
      neutral-container: "#2E2E2E"
      disabled: "#A3A3A3"
      disabled-container: "#242424"
      inverse-surface: "#F2F2F2"
      on-inverse-surface: "#121212"
      inverse-primary: "#112148"
      skeleton: "#2E2E2E"
---

<!-- Generated by scripts/build.mjs from tokens/. Do not edit; change the tokens and run npm run build. -->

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

| Token | Light | Dark | Why |
| --- | --- | --- | --- |
| background / surface | #FFFFFF / #FFFFFF | #121212 / #1E1E1E | Near-black, not pure black; depth from lighter greys |
| heading / text / text-muted | #112148 / #3B4559 / #59677B | #F2F2F2 / #D4D4D4 / #A3A3A3 | Off-white, not pure white |
| primary | #112148 | #9FB1E6 | Midnight Indigo is only 1.2:1 on #121212 |
| cta-text / error / focus | #DC1E21 / #DC1E21 / #112148 | #FF6B6D / #FF6B6D / #9FB1E6 | #DC1E21 is only 3.8:1 on #121212 |
| success / success-container | #006A5D / #E0F6F1 | #64D9C5 / #08302A | Lighter teal-green on a dark green ground |
| warning / warning-container | #953D00 / #FEF3C6 | #FFD237 / #461901 | Light amber text on a dark brown ground |
| surface-raised | #FFFFFF | #242424 | Menus, dialogs and sheets sit on a lighter grey, because shadows barely show |
| band | #112148 | #112148 | Brand bands stay Midnight Indigo |
| logo-wordmark (logo letters) | #112148 | #FFFFFF | Dark-mode logo: indigo letters would be 1.2:1; tile and G unchanged |
| cta (button fill) | #DC1E21 | #DC1E21 | White label keeps 4.94:1 |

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
