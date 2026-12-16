# Changelog

All notable changes to the Land Gasti design system. Versions follow semantic versioning (see README, "Versioning").

## Unreleased — brand standard review

- Added token-driven A4 letter/report, transactional email, email signature and presentation templates, plus a review gallery and cross-channel usage rules.
- Kept all supplied core palette values. The prior sample's additional action blue remains an earlier concept.
- Aligned selected website navigation to indigo, clarified permitted crimson accents, and distinguished semantic status colours from chart-series colours.
- Narrowed contrast reporting to the configured checks and documented actual-chart validation requirements.
- Direction is prepared for owner confirmation; no email or site has been published.

## 2.0.0 (19 October 2026)

Foundations rebuilt so the same values work on the web, iOS, Android, Figma and print. Breaking: several tokens were renamed.

### Renamed (update designs and code)

| Old | New | Why |
| --- | --- | --- |
| `color.accent`, `accent-hover`, `on-accent`, `accent-text` | `color.cta`, `cta-hover`, `on-cta`, `cta-text` | "accent" means the app tint on iOS and a hover colour in shadcn/ui |
| Typography: hero, section-title, card-title, title-sm, eyebrow, body, body-sm, caption, label, input, nav, button, link-lg, badge | Role scale: `display-lg/md/sm`, `headline-lg/md/sm`, `title-lg/md/sm`, `body-lg/md/sm`, `label-lg/md/sm/xs` | Names follow Material 3's 15 type roles (label-xs is one extra step) and map to iOS text styles; see guidelines/typography.md for the old-to-new table |
| Spacing 4, 10, 12, 15, 20, 24, 30, 40, 60 | 0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96 | 4px grid with an 8px rhythm; 10/15/30/60 became 12/16/32/64 |
| Radius none, submit, button, step-card, photo, property-card, service-card, pill | none, xs 4, sm 6, md 12, lg 16, xl 24, full | Size-named scale like Material 3's |
| Shadows header, card, soft, panel, tile, raised | 1, 2, 3, header, service-card | Elevation levels |
| Motion base 300ms ease-in-out | fast 150, medium 300, slow 450ms; standard, enter, exit easing | Material 3 curves; separate enter and exit |
| Breakpoint xxl | 2xl | Tailwind's name |
| size.container-max, header-height (98), avatar (90), tap-target-min | size.layout.container-max, layout.header-height (96), avatar.sm/md/lg, target.web-min/web/ios/android | Platform-specific targets; 4px grid |

### Added

- Colour roles: `warning`, `warning-container`, `info`, `info-container`, `pressed`, `selected`, `surface-raised`. Amber scale (50–950).
- Opacity (state layers) and z-index tokens.
- Print tokens (`tokens/print.tokens.json`): CMYK builds for 16 print colours and a print type scale in points; `docs/print-colours.md`.
- Fonts: Poppins Latin Extended (adds ₹), Noto Sans Telugu for Telugu, full TTFs for the apps (`assets/fonts/app/`).
- Generated platform files: Android Compose theme with all 48 Material 3 colour roles, iOS asset catalog and SwiftUI tokens, Figma variable import files and styles list.
- Web theme: type scale utilities, Land Gasti radius names, elevation shadows, motion curves, every role as a utility.
- Preview: type, spacing, radius, elevation and motion scales; warning states; preview pages generated from `scripts/preview/`.

### Changed

- Values on the 4px grid: buttons 6px corners (was 5), inputs 12 × 16px padding (was 10 × 15), service cards 16px corners and 64 × 32px padding (were 18px and 60 × 30), badges 14px (were 15), card titles 22/28 (were 22/26).
- shadcn/ui `accent` (hover highlight) now maps to `hover`; popovers use `surface-raised`.

## 1.x

Initial system: DTCG tokens with light and dark themes, web theme, DESIGN.md, guidelines, component specs, dark-mode logo and preview pages.
