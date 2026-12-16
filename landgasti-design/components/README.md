# Components

Component specs follow landgasti.com, corrected only where the site fails WCAG 2.2 AA. Colours, type, spacing and radii come from `tokens/`. A few component details are stated only in the specs: 1.5px outline borders, the pill button's 8 × 40px padding, the 28px icon glyph and the 2px nav underline.

| Group | Spec | Covers |
| --- | --- | --- |
| Button | [button.md](button.md) | Red, indigo, outline and pill buttons |
| Input | [input.md](input.md) | Text fields and text areas |
| Badge | [badge.md](badge.md) | Status and tag pills |
| Card | [card.md](card.md) | Service, property and step cards |
| Form controls | [forms.md](forms.md) | Select, searchable select, multi-select, checkbox, radio, switch, segmented control, filter chips, date picker, upload, OTP, step indicator |
| Navigation | [navigation.md](navigation.md) | Website header, dropdowns and submenus, overflow menu, breadcrumbs, tabs, portal sidebar, footer |
| Feedback | [feedback.md](feedback.md) | Toast and snackbar, inline alert, dialog, progress, skeleton, empty state, tooltip |
| Data display | [data-display.md](data-display.md) | Sortable, paged table, charts and chart colours, KPI tiles, calendar, timeline, list items, avatars, gallery, FAQ accordion |
| Mobile app | [mobile-patterns.md](mobile-patterns.md) | Tab bar, app bar, FAB, search, pull to refresh, swipe actions, bottom sheet, drawer, phone forms |

Every component is shown in light and dark in `preview/` (open `preview/index.html` after `npm run build`).

Not covered on purpose: carousels for key content, hover-only menus, nested accordions, hamburger-only navigation in the apps, and more than one toast at a time.

Each spec lists the tokens it uses and its states (default, hover, pressed, focus, selected, disabled, error). The first four also list what changed from the live site.
