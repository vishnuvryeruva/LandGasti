# Button

landgasti.com's call to action: a red fill with white Medium type, tracked 1px, 6px corners.

| Property | Value | Token |
| --- | --- | --- |
| Text | 16 / 24px Medium, 1px letter spacing, Title Case verb | `typography.label-lg` |
| Padding | 12px × 24px (48px tall) | `spacing.12`, `spacing.24` |
| Corners | 6px; pill variant fully round with 8px × 40px padding | `radius.sm`, `radius.full` |
| Primary fill / text | #DC1E21 / white (4.94:1) | `cta` / `on-cta` |
| Hover and pressed | #C41A1D (5.98:1) | `cta-hover` |
| Focus | 2px indigo ring, 2px offset; white on indigo bands | `focus` / `focus-on-band` |
| Disabled | Grey fill, readable label; no opacity fade | `disabled-container` / `disabled` |
| Transition | 150ms, standard easing | `motion.duration.fast`, `motion.easing.standard` |

## Variants

- **Primary** (default): the one primary action per view.
- **Secondary:** transparent with a 1.5px `border-strong` edge and `heading` label; hover fills with `hover`, pressed with `pressed`. Use it beside a primary button.
- **Indigo:** `primary` fill with `on-primary` label, for light grounds where an outline is too quiet. On an indigo band, use a white button instead.
- **Link:** "Explore More →" in `heading`, `typography.title-lg` (20px SemiBold); turns `cta-text` and underlines on hover, and the arrow nudges right.
- **Pill:** the rounded shape from the site's "Visit" buttons.
- **Small:** 40px tall, 8 × 16px padding, `typography.label-md`, for tables, toolbars and dense panels (not for touch-first screens).

## Changes from landgasti.com

| Site | Final | Why |
| --- | --- | --- |
| Fill #ED2224 (white 4.33:1) | #DC1E21 (4.94:1) | WCAG 1.4.3 |
| 5px corners | 6px (`radius.sm`) | One radius scale for every platform |
| Hover lightens to #F14E50 (white 3.5:1) | Darkens to #C41A1D (5.98:1) | WCAG 1.4.3 |
| Browser-default focus | 2px indigo `focus` ring | WCAG 2.4.7 |

## Don't

- Put two red buttons side by side.
- Use red for a destructive confirmation; use an explicit label ("Remove Property") on the indigo button (see [feedback.md](feedback.md)).
- Set button labels in all caps, or below 44pt / 48dp touch height on mobile.
