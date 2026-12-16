# Data display

Tables, charts, KPIs, the calendar, timelines, lists, avatars, gallery and FAQs. Live examples: `preview/data.html`.

## Data table

| Part | Value | Token |
| --- | --- | --- |
| Frame | 1px border, 6px corners; scrolls sideways when narrow | `surface`, `border` |
| Header | 44px, 14px SemiBold | `surface-2`, `heading` |
| Cell | 12 × 14px padding, 14 / 20px text | `text` |
| Row divider | 1px | `border` |
| Row hover / pressed / selected | | `hover` / `pressed` / `selected` |
| Sort icon | Up, down or both arrows | `text-muted`; active column `primary` |
| Pagination | 40px buttons; current page filled | `primary`, `on-primary` |

- Sorting: the header is a button. First press sorts ascending, the next descending. Set `aria-sort` on the sorted column only.
- Paging: "Showing 1–10 of 48 requests" on the left (`aria-live="polite"`), page buttons on the right. 10, 25 or 50 rows per page.
- Dates sort by their ISO value, shown as "16 Oct 2026". Numbers are right-aligned.
- Status uses a badge (word plus colour): `Visit overdue` is a warning badge, `Boundary change` an alert badge. Row actions go in a ⋮ menu with an accessible name per row.
- Row selection: a checkbox column on the left. Selected rows get the `selected` fill; the checkbox's checked state is what assistive technology reads (`aria-selected` on rows only works inside `role="grid"`). The header checkbox selects every row on the page and shows the mixed state (a dash) when only some are selected. While anything is selected, a bulk-action bar on `selected` above the table shows "3 selected", the actions and Clear selection.
- On phones, show the list pattern instead of a wide table.

## Charts

**Colours.** `chart-1` to `chart-5`, always in that order. Validate the actual chart in both themes and under colour-vision simulation; this package does not include a reproducible series-separation validator.

| Slot | Light | Dark |
| --- | --- | --- |
| chart-1 | #395EB2 | #638ADB |
| chart-2 | #079B8B | #1AA291 |
| chart-3 | #D98B09 | #C38400 |
| chart-4 | #AF4DA9 | #B357AD |
| chart-5 | #D26B46 | #C1552C |

`chart-3` (amber) is under 3:1 against white. Where a mark is essential to understanding, add a contrasting outline or pattern and readable direct labels; a separate table does not by itself repair an indistinct chart mark. Every chart also provides a table view.

**Rules.**

- One series: `chart-1`, no legend; the title names it.
- Two to five series: a legend always, plus direct labels where there's room. Colour follows the category, never its rank; filtering must not repaint the others.
- More than five categories: group the smallest into "Other", or use a bar chart.
- Red (`cta`, `error`) and the status colours (`warning`, `success`) are never series colours; they're kept for alerts and status.
- Text uses text colours (`heading`, `text-muted`), never the series colour.
- One y-axis, starting at zero for bars. Light grid lines in `border`.
- Bars: 4px rounded tops. Donut slices and stacked segments: a 2px `surface` gap between them.
- Hover and keyboard focus show a tooltip with the exact value (`inverse-surface`).
- Every chart has a "View as table" option.

shadcn/ui's chart variables (`--chart-1` to `--chart-5`) map to these tokens.

## KPI tiles

`surface` card, 1px `border`, 12px corners (`radius.md`). Label `typography.body-sm` in `text-muted`, value `typography.headline-lg` (28px Bold) in `heading`, note `typography.body-sm` in `text-muted`. Four across on desktop, two on phones. Don't colour the number; if it's bad news, add a badge.

## Calendar

- 7 columns, Sunday first, a 1px `border` grid on `surface`. Day headers on `surface-2`.
- Today: the number in a 28px `primary` circle. Days outside the month: `disabled` text on `background-alt`.
- Events are 12px chips, each with an icon and a word: visit (`tint` / `primary`), report (`success-container` / `success`), alert (`error-container` / `error`).
- Offer Week, Month and List views with a segmented control, previous and next arrows (by week or month) and a Today button. On phones, default to List; the month grid is too narrow for event text.
- List view groups events by day, with the date on the left and today's date in `primary`. An empty month says so ("Nothing scheduled this month").

## Status timeline

For one request's progress. 24px dots joined by a 2px line. Done: `success` fill with a tick, the line in `success`. Current: `primary` ring plus `focus-halo`, `aria-current="step"`. To do: `border-control` ring, muted text. Each step has a title (15px SemiBold) and a time or detail (13px `text-muted`).

## List items

72px rows: a 52px `tint` thumbnail (photo or icon), title (`typography.title-sm`, `heading`, one line), detail (`typography.body-sm`, `text-muted`), status badge and chevron. The whole row is one link or button. Dividers in `border`.

## Avatars

Circles, 40px (56px large). Initials on `primary` / `on-primary`, or `tint` / `primary`; no photo and no name gives a person icon on `surface-2`. Groups overlap by 8px with a 2px `surface` ring and show "+n" after three.

## Photo gallery

4:3 tiles, 12px corners (`radius.md`), 8px gap; four across on desktop, two on phones. Each tile is a button that opens a full-screen viewer (swipe between photos, pinch to zoom, close button top left). Alt text says what the photo shows ("North boundary wall, 16 Oct 2026").

## Accordion (FAQs)

Native `details` and `summary`. Rows at least 56px, 16px SemiBold `heading` question, a chevron that turns and goes `primary` when open, 1px `border` dividers. Several can be open at once. Don't hide steps people need to finish a task inside an accordion.
