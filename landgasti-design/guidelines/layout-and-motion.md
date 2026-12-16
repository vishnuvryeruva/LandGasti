# Layout, shape, depth and motion

Values live in `tokens/primitives.tokens.json` (spacing, radius, size, breakpoints, motion, opacity, z) and `tokens/semantic.*.tokens.json` (shadows and surfaces).

## Spacing

A 4px grid with an 8px rhythm: Material uses an 8dp grid with 4dp for small details; Apple doesn't prescribe a grid, but 4 and 8pt steps fit its 44pt targets. Token names are the size in px.

| Token | px | Typical use |
| --- | --- | --- |
| spacing.2 | 2 | Hairline nudges, focus-ring offset |
| spacing.4 | 4 | Icon-to-text in dense rows, chip padding |
| spacing.8 | 8 | Gaps inside controls, between an icon and its label |
| spacing.12 | 12 | Field padding (vertical), gaps in lists |
| spacing.16 | 16 | Field padding (horizontal), card padding on phones, phone screen margins |
| spacing.20 | 20 | Card padding |
| spacing.24 | 24 | Button padding (horizontal), dialog padding, gaps between cards |
| spacing.32 | 32 | Service-card padding, gaps between groups |
| spacing.40 / 48 | 40 / 48 | Section padding on phones |
| spacing.64 / 80 / 96 | 64 / 80 / 96 | Section padding on desktop |

On the web, Tailwind's spacing unit is 4px, so `p-2` = 8px, `p-4` = 16px and `gap-6` = 24px: use Tailwind numbers that are on this scale. landgasti.com's 10, 15, 30 and 60px become 12, 16, 32 and 64px.

## Layout

- Website content sits in a centred 1140px column (`size.layout.container-max`; `max-w-site` in Tailwind). The desktop header is 96px tall.
- Website sections pad 48px top and bottom on phones and 64–96px on desktop, alternating `background` and `background-alt`.
- Phone screens: 16px side margins; 8px between related items, 16–24px between groups.

## Breakpoints

| Name | Min width | Typical layout |
| --- | --- | --- |
| (base) | 0 | Mobile portrait: one column |
| sm | 576px | Mobile landscape |
| md | 768px | Tablet: two columns |
| lg | 992px | Small desktop: navigation inline |
| xl | 1200px | Desktop: 1140px container |
| 2xl | 1400px | Wide desktop |

These are Bootstrap 5's values, which match the site's 1140px container; confirm them against landgasti.com's stylesheet before building. The largest is named `2xl` (Tailwind's name) rather than Bootstrap's `xxl`. The apps follow platform size classes instead: Android window size classes (compact under 600dp, medium 600–839dp, expanded 840–1199dp, large 1200–1599dp, extra-large 1600dp and up) and iOS compact and regular size classes.

## Shape

| Token | Radius | Use | Material 3 slot |
| --- | --- | --- | --- |
| radius.none | 0 | Inputs and text areas (square, as on the site) | — |
| radius.xs | 4px | Menus, dropdowns, tooltips, checkboxes | extraSmall |
| radius.sm | 6px | Buttons, step cards, alerts, tables | small |
| radius.md | 12px | Photos, dialogs, KPI tiles, cards inside the apps | medium |
| radius.lg | 16px | Service and property cards, FAB, phone list cards | large |
| radius.xl | 24px | Bottom sheets and large panels (top corners), drawers | extraLarge |
| radius.full | fully round | Pill buttons, badges, chips, avatars, icon disc | — |

landgasti.com's radii map onto this scale: 4px stays xs; 5 and 6px become sm (6px); 10px becomes md (12px); 16 and 18px become lg (16px); 50px pills become full. On the web the Tailwind names match (`rounded-xs` … `rounded-xl`, `rounded-full`).

## Elevation

| Level | Shadow token | Light theme | Dark theme | Use |
| --- | --- | --- | --- | --- |
| 0 | none | `background` | `background` (#121212) | Page |
| 1 | shadow.1 | `surface` + soft shadow | `surface` (#1E1E1E) | Cards, tiles |
| 2 | shadow.2 | `surface-raised` + shadow | `surface-raised` (#242424) | Menus, dropdowns, popovers, sticky bars |
| 3 | shadow.3 | `surface-raised` + stronger shadow | `surface-raised` (#242424) | Dialogs, sheets, toasts, FAB |

Shadows barely show on near-black, so in dark mode depth comes from the lighter surfaces; never rely on a shadow alone. Two shadows keep landgasti.com's look on the website only: `shadow.header` (sticky header) and `shadow.service-card` (0 5px 90px at 10% black).

## Motion

| Token | Value | Use |
| --- | --- | --- |
| motion.duration.fast | 150ms | Hover, press and toggle feedback; tooltips |
| motion.duration.medium | 300ms | Menus, accordions, the service-card lift (landgasti.com's 0.3s) |
| motion.duration.slow | 450ms | Sheets, drawers, dialogs, page transitions |
| motion.easing.standard | cubic-bezier(0.2, 0, 0, 1) | Things that move or change on screen |
| motion.easing.enter | cubic-bezier(0, 0, 0, 1) | Things arriving (decelerate) |
| motion.easing.exit | cubic-bezier(0.3, 0, 1, 1) | Things leaving (accelerate) |

The curves are Material 3's standard, standard-decelerate and standard-accelerate. On iOS, use the system's default spring animations for navigation and sheets and these durations for custom transitions.

- Hover on service cards: the card lifts 10px, gains a 5px `logo-crimson` bottom edge, and its title turns `cta-text`. Navigation items get a 2px crimson underline.
- Honour reduced-motion settings (`prefers-reduced-motion`, iOS Reduce Motion, Android animator duration scale): drop movement and keep only colour changes.

## States and stacking

- **Interaction states:** `hover` (pointer over), `pressed` (finger or mouse down; the only feedback on touch screens), `selected` (chosen rows, options, ranges) and the `focus` ring. On Android, Material's state layers can be used instead: the content colour at `opacity.state.hover` 8%, `focus` 10%, `pressed` 10%, `dragged` 16%.
- **Stacking on the web** (`z`): dropdown 1000, sticky 1020, overlay 1040, modal 1050, toast 1060, tooltip 1070.

## Sizes

| Token | Value |
| --- | --- |
| size.target.web-min | 24px (WCAG 2.2 SC 2.5.8 minimum) |
| size.target.web | 44px (recommended; every primary action) |
| size.target.ios | 44pt |
| size.target.android | 48dp |
| size.icon.sm / md / lg | 16 / 20 / 24 |
| size.avatar.sm / md / lg | 32 / 40 / 56 |
| size.icon-disc | 64 (crimson icon disc on service cards) |
| size.focus-ring | 2 (ring width and offset) |
