# Input

A labelled text field or text area, square-cornered like the landgasti.com contact form.

| Property | Value | Token |
| --- | --- | --- |
| Label | 14 / 20px Medium, `heading`, always visible above the field | `typography.label-md` |
| Text | 16 / 24px Regular, `heading` | `typography.body-lg` |
| Placeholder | An example only, never the label | `text-muted` |
| Padding | 12px × 16px (48px tall) | `spacing.12`, `spacing.16` |
| Corners | Square | `radius.none` |
| Fill | White / #121212 | `field` |
| Border | 1px, #7D8AA0 / #737373 (3.2:1+) | `border-control` |
| Focus | 2px `primary` border plus a 4px soft halo; never red | `primary`, `focus-halo` |
| Error | 2px `error` border plus a message below in `error` that says how to fix it | `error` |
| Hint | 13 / 20px under the field | `typography.body-sm`, `text-muted` |
| Disabled | Grey fill and border, readable text | `disabled-container`, `disabled-border`, `disabled` |

## Changes from landgasti.com

| Site | Final | Why |
| --- | --- | --- |
| Border #444 at 20% (#DADADA, 1.4:1) | #7D8AA0 (3.2–3.5:1) | WCAG 1.4.11: control edges need 3:1 |
| Text 14px | 16px | iOS Safari zooms the page into fields under 16px |
| Padding 10 × 15px | 12 × 16px | Spacing scale on a 4px grid |
| No visible focus style | Indigo border + halo | WCAG 2.4.7, and focus must not look like an error |

## Accessibility

- Tie label, hint and error to the field (`for`/`id`, `aria-describedby`, `aria-invalid`).
- Labels are Title Case nouns ("Your Name", "Property Location").
- Error messages are specific: "Enter a 10-digit mobile number", not "Invalid".
