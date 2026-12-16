# Card

The two card patterns on landgasti.com.

## Service card ("What We Monitor")

| Property | Value | Token |
| --- | --- | --- |
| Fill / text | `surface` / `text`; title `heading` | `surface`, `text`, `heading` |
| Corners | 16px | `radius.lg` |
| Padding | 64px top and bottom × 32px sides (DESIGN.md can hold one value, so it lists 32px) | `spacing.64`, `spacing.32` |
| Depth | 0 5px 90px at 10% black (light); lighter surface in dark | `shadow.service-card` |
| Icon | White glyph at 28px in a 64px `logo-crimson` disc | `size.icon-disc` |
| Title | 22 / 28px Bold | `typography.headline-sm` |
| Body | 14 / 20px, one line | `typography.body-md` |
| Hover | Lifts 10px, 5px `logo-crimson` bottom edge, title turns `cta-text`; 300ms, standard easing | `motion.duration.medium`, `motion.easing.standard` |

When the whole card is a link, it gets the 2px `focus` ring. Mark unreleased services with a "Coming Soon" outline badge; don't grey out the card.

## Step card ("Enquire / Register (Free) / Subscribe")

| Property | Value | Token |
| --- | --- | --- |
| Fill / edge | `surface`, 1px `border` | `surface`, `border` |
| Corners | 6px | `radius.sm` |
| Padding | 20px | `spacing.20` |
| Title | 16 / 24px SemiBold | `typography.title-sm` |
| Highlight (recommended step) | 1px `success` edge, level-3 shadow, a success badge | `success`, `shadow.3` |

## Rules

- One icon disc per card. Apart from the disc and its hover edge and title, no red inside the card.
- Keep titles to a property type ("Plots in Ventures") and the body to one line.

## Changes from landgasti.com

| Site | Final | Why |
| --- | --- | --- |
| Service card 18px corners, 60 × 30px padding | 16px, 64 × 32px | Radius and spacing scales on a 4px grid |
| Card title 22/26px | 22/28px | Line heights on the 4px grid; less cramped when a title wraps |
