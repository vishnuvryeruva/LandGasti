# Platforms: web, iOS, Android, Figma and print

One token source feeds every platform. `npm run build` writes each platform's files from `tokens/`, so a change to a token reaches every platform in the same build:

| Platform | Generated files |
| --- | --- |
| Web (Tailwind v4 + shadcn/ui) | `build/web/theme.css`, `build/web/fonts.css` |
| Android (Jetpack Compose, Material 3) | `build/android/LandGastiTheme.kt` |
| iOS (SwiftUI) | `build/ios/LandGasti.xcassets` (colours, light and dark), `build/ios/LandGastiTokens.swift` |
| Figma | `build/figma/primitives.tokens.json`, `theme.light.tokens.json`, `theme.dark.tokens.json`, `styles.json` |
| Print | `tokens/print.tokens.json` → `docs/print-colours.md` |
| Anything else | `build/tokens.light.json`, `build/tokens.dark.json` (flat values) |

Never edit generated files by hand.

## Role mapping

"primary" is Midnight Indigo on every platform, because all three paint primary into checkboxes, switches, focus and selection. The red call to action is `cta` everywhere. It isn't called "accent", because iOS's AccentColor is the app-wide tint (indigo here) and shadcn/ui's `accent` is a hover highlight.

| Land Gasti role | Web (CSS variable) | Android (Material 3 role) | iOS (asset-catalog colour) |
| --- | --- | --- | --- |
| background | `--background` | `background` | `Colors/Background` |
| surface | `--card` | `surface` (light), `surfaceContainer` (dark) | `Colors/Surface` |
| surface-raised | `--popover` | `surface` (light), `surfaceContainerHigh` (dark) | `Colors/SurfaceRaised` |
| text | `--foreground` | `onSurface`, `onBackground` | `Colors/Text` |
| heading | `--heading` | extended `heading` | `Colors/Heading` |
| text-muted | `--muted-foreground` | `onSurfaceVariant` | `Colors/TextMuted` |
| primary | `--primary` | `primary` | `AccentColor` (app tint) and `Colors/Primary` |
| on-primary | `--primary-foreground` | `onPrimary` | `Colors/OnPrimary` |
| tint, selected | `--secondary`, `--selected` | `secondaryContainer` (tab-bar pill, selected chips, tonal buttons) | `Colors/Tint`, `Colors/Selected` |
| hover | `--accent` (shadcn's hover highlight) | state layer 8% | — (no hover on touch) |
| pressed | `--pressed` | state layer 10% | `Colors/Pressed` |
| cta, on-cta, cta-hover | `--cta`, `--cta-foreground`, `--cta-hover` | extended `cta`, `onCta`, `ctaHover` | `Colors/Cta`, `Colors/OnCta`, `Colors/CtaHover` |
| error, error-container | `--destructive`, `--error-container` | `error`, `errorContainer` | `Colors/Error`, `Colors/ErrorContainer` |
| warning, info, success (+ containers) | `--warning`, `--info`, `--success`… | extended colours | `Colors/Warning`, `Colors/Info`, `Colors/Success`… |
| border | `--border` | `outlineVariant` | `Colors/Border` |
| border-control | `--input` | `outline` | `Colors/BorderControl` |
| focus | `--ring` | set per component | system focus ring |
| band | `--band` | extended `band` | `Colors/Band` |
| inverse-surface, on-inverse-surface, inverse-primary | `--inverse-surface`, `--inverse-foreground`, `--inverse-primary` | `inverseSurface`, `inverseOnSurface`, `inversePrimary` | `Colors/InverseSurface`… |
| chart-1 to chart-5 | `--chart-1` to `--chart-5` | extended `chart1`–`chart5` | `Colors/Chart1`–`Chart5` |

Android needs all 48 Material 3 colour roles: any role left unset falls back to Material's baseline purple, and components such as the navigation bar's selected pill (`secondaryContainer`) would show it. `src/material3-colors.json` maps every role; the build fails if one is missing or if a Material text-on-fill pair drops below 4.5:1.

## Web: React + TypeScript + Vite, Tailwind CSS v4 + shadcn/ui

`build/web/theme.css` replaces shadcn's generated theme. Set it up once:

1. Create the app with Vite, add Tailwind (`tailwindcss`, `@tailwindcss/vite`) and run `npx shadcn@latest init`.
2. In `src/index.css`, delete the `:root`, `.dark`, `@theme inline` and `@layer base` blocks that shadcn generated, and import the Land Gasti files instead:

```css
/* src/index.css */
@import "tailwindcss";
@import "tw-animate-css";
@import "../landgasti-design/build/web/fonts.css";
@import "../landgasti-design/build/web/theme.css";
```

What the theme gives you:

- **Colours:** light values in `:root`, dark in `.dark`, every shadcn variable (including `--chart-*` and `--sidebar-*`) mapped onto Land Gasti roles, and every Land Gasti role under its own name (`bg-cta`, `bg-warning-container`, `text-heading`, `bg-surface-raised`). Tailwind's default palette is removed, so `bg-red-500` doesn't exist; palette steps such as `bg-indigo-50` are for illustration and charts only.
- **Type:** `text-display-lg` … `text-label-xs` (size, line height and weight together), plus size-only `text-xs`, `text-sm`, `text-base`, `text-lg`, `text-xl` and `text-2xl` for shadcn's components. Sizes outside the scale don't exist.
- **Spacing:** Tailwind's 4px unit already matches the scale; use numbers on it (`p-2`, `p-3`, `p-4`, `p-6`, `p-8`…).
- **Radius:** `rounded-xs` 4, `rounded-sm` 6, `rounded-md` 12, `rounded-lg` 16, `rounded-xl` 24, `rounded-full`. `--radius` is 6px.
- **Shadows:** `shadow-1`, `shadow-2`, `shadow-3`, `shadow-header`, `shadow-service-card`.
- **Motion:** `ease-standard`, `ease-enter`, `ease-exit`; default transitions are 150ms with the standard curve; `--lg-duration-fast|medium|slow` for custom transitions.
- **Breakpoints:** sm 576, md 768, lg 992, xl 1200, 2xl 1400. **Container:** `max-w-site` (1140px).
- **Fonts:** Poppins (Latin and Latin Extended, so ₹ works) and Noto Sans Telugu, each file loaded only when a page uses its characters. `font-sans` is the default; `font-telugu` for Telugu-first pages.
- **Dark mode:** a `dark` class on `<html>`, with a light / dark / system toggle and a small inline script in `<head>` so the page doesn't flash the wrong theme.

Because the radius names now match the Land Gasti scale, check these shadcn components after adding them:

| Component | Change |
| --- | --- |
| Button (primary) | `bg-cta text-cta-foreground hover:bg-cta-hover rounded-sm text-label-lg px-6 py-3` (48px tall) |
| Button (other variants), Toggle | `rounded-sm` (shadcn's default `rounded-md` is now 12px) |
| Input, Textarea, Select trigger | `rounded-none text-body-lg px-4 py-3 border-input`; on focus `focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-focus-halo` |
| Card | `rounded-lg` (16px) for service and property cards; `rounded-sm` (6px) for step cards |
| Dropdown, Popover, Tooltip | `rounded-xs` (4px), `bg-popover` (surface-raised), `shadow-2` |
| Dialog, Sheet | Dialog `rounded-md shadow-3`; bottom Sheet `rounded-t-xl` |
| Badge | `rounded-full text-label-md px-5 py-1` |

The focus ring (`--ring`) is indigo, never red. `--destructive` is the error red, for error text and invalid borders. Land Gasti doesn't use red buttons for destructive actions (see `components/button.md`).

**Logo:** inline `assets/logos/land-gasti-logo-horizontal-themed.svg` (for example as a React component). Its letters use `var(--logo-wordmark)`, which the theme sets to indigo in light and white in dark, so one file serves both themes. See [logo.md](logo.md).

The theme compiles with Tailwind CSS 4.3.3.

## Android: Kotlin + Jetpack Compose, Material 3

1. Copy `build/android/LandGastiTheme.kt` into the app (change the package name if needed).
2. Copy `assets/fonts/app/Poppins-Regular.ttf`, `-Medium`, `-SemiBold` and `-Bold` into `res/font/` as `poppins_regular.ttf`, `poppins_medium.ttf`, `poppins_semibold.ttf` and `poppins_bold.ttf` (Android resource names must be lowercase).
3. Wrap the app in `LandGastiTheme { … }`. It sets all 48 colour roles (light and dark, switched by `isSystemInDarkTheme()`), the type scale on every Material 3 type role, the shape scale, and provides `LocalLandGastiColors` for roles Material has no slot for (`cta`, `heading`, `band`, `warning`, `info`, charts…).

- Material's FAB uses `primaryContainer` by default. Land Gasti's FAB is the red call to action, so pass `containerColor = LocalLandGastiColors.current.cta, contentColor = LocalLandGastiColors.current.onCta`.
- Material's navigation bar defaults to `surfaceContainer` (a light grey in light mode); Land Gasti's tab bar and app bar are `surface` with a 1px `border` edge, so pass `containerColor = MaterialTheme.colorScheme.surface`.
- Headings: Material puts every text in `onSurface` (Land Gasti `text`); set `color = LocalLandGastiColors.current.heading` on headings.
- Turn dynamic (wallpaper) colour off on brand screens; with it on, Android replaces the colour scheme.
- Telugu text falls back to the system's Noto Sans Telugu; bundle `assets/fonts/app/NotoSansTelugu-*.ttf` only if a screen must look identical across devices.
- Logo: the light vector drawable in `res/drawable/`, the dark-mode version under the same name in `res/drawable-night/`.
- Touch targets 48dp (`LandGastiSize.touchTarget`); spacing `LandGastiSpacing.s16` and so on.

## iOS: Swift + SwiftUI, Apple HIG

1. Drag `build/ios/LandGasti.xcassets` into the Xcode project. Each role is a colour set with Any (light) and Dark appearances, under a `Colors` folder (`Color("Colors/Cta")`).
2. `AccentColor` in the same catalog is Land Gasti indigo, the app-wide tint for system controls. Set the target's **Global Accent Color Name** build setting to `AccentColor`. The red call to action is `Colors/Cta`, never the accent colour.
3. Add `build/ios/LandGastiTokens.swift`. It has `LGColor` (every role), `LGType` (every text style as `Font.custom("Poppins-…", size:, relativeTo:)` so it scales with Dynamic Type), `LGSpacing`, `LGRadius` and `LGSize`.
4. Add `assets/fonts/app/Poppins-*.ttf` to the target and list them under **Fonts provided by application** (`UIAppFonts`) in Info.plist. The PostScript names are `Poppins-Regular`, `Poppins-Medium`, `Poppins-SemiBold` and `Poppins-Bold`.

- Follow the system appearance; Apple advises against an app-specific light/dark setting.
- Line height: on iOS 26 and later, SwiftUI's `.lineHeight(_:)` modifier (it takes an `AttributedString.LineHeight`) can set the token's line height (`LGTextStyle.lineHeight`); on earlier versions add `.lineSpacing(style.lineSpacing)`, which gives the extra spacing.
- Telugu falls back to the system Telugu font; bundle Noto Sans Telugu only if needed.
- Logo: one image set with Any (`land-gasti-logo-horizontal.svg`) and Dark (`land-gasti-logo-horizontal-dark.svg`) appearances, Preserve Vector Data on.
- Still to add: increased-contrast variants of each colour set (Apple asks for them for custom colours).

## Figma

Figma imports and exports variables in the W3C design tokens format (since November 2025), one JSON file per mode. Figma variables hold colours, numbers, strings and booleans; composite text styles and shadows are Figma styles.

1. Create a collection **Primitives** and import `build/figma/primitives.tokens.json` (palette, spacing, radius).
2. Create a collection **Theme** with two modes, **Light** and **Dark**. Import `theme.light.tokens.json` into Light and `theme.dark.tokens.json` into Dark. Values are resolved, so each file imports on its own.
3. Create the text styles (Display/Large … Label/Extra small) and effect styles (Elevation/1–3, header, service-card) listed in `build/figma/styles.json`, using Poppins (available in Figma as a Google Font).
4. Design with the Theme variables, never palette steps or raw hex, so designs switch between light and dark with the mode.

Re-import after every token change; importing into an existing mode updates the matching variables.

## Print

Print uses CMYK, which the W3C token format can't express, so `tokens/print.tokens.json` keeps each print colour's CMYK build in `$extensions`. `docs/print-colours.md` lists them. See [print.md](print.md).
