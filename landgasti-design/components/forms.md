# Form controls

Selects, checkboxes, radios, switches, chips, date pickers, upload, OTP and the step indicator. Text fields are in [input.md](input.md). Live examples: `preview/forms.html`.

All controls share these rules:

- A visible label above or beside the control, tied to it in code. Placeholders are examples, never labels.
- The edge of every control uses `border-control` (3:1 or more against its background, WCAG 1.4.11).
- Selected and checked states use `primary` (indigo). Focus is a 2px `focus` outline or the indigo border plus `focus-halo`. Red appears only for errors.
- Touch targets are at least 44 × 44px (24px is the WCAG 2.5.8 minimum; Apple asks for 44pt, Material for 48dp).
- Errors: a 2px `error` edge, an icon and a message that says how to fix it.

## Select (custom dropdown)

| Part | Value | Token |
| --- | --- | --- |
| Trigger | 48px high, 12 × 16px padding, square corners, chevron right | `field`, `heading`, `border-control` |
| Trigger open or focused | Indigo border plus halo | `primary`, `focus-halo` |
| Menu | 8px padding, 4px corners, level-2 shadow | `surface-raised`, `border`, `shadow.2`, `radius.xs` |
| Option | 44px high, `typography.label-md` (14px) | `text` |
| Option hover / keyboard active | | `hover`, `heading` |
| Option pressed | | `pressed` |
| Option selected | Indigo wash, indigo text, check icon | `selected`, `primary` |

Use the WAI-ARIA APG **select-only combobox** pattern (APG has retired its collapsible listbox example): the trigger is `role="combobox"` and keeps focus; the highlighted option is announced with `aria-activedescendant`. Keyboard: Enter, Space, Up or Down open it on the selected option; arrows, Home, End, Page Up/Down and typing a letter move the highlight; Enter, Space or Tab choose it; Escape closes without changing the value.

**Native select.** Prefer it on phones and in the apps: it opens the system picker, which is more accessible than a custom menu. Style the closed state like the trigger above.

## Searchable select (combobox) and search suggestions

- A text field with a listbox below. Matching text in each suggestion is bold (`mark` with no fill).
- Group suggestions under small uppercase headers in `text-muted` ("Places", "Your properties", "Recent").
- Keyboard: Down moves into the list, Enter picks, Escape clears the list. The field keeps focus; the active option is announced with `aria-activedescendant`.
- Show at most 8 suggestions. If nothing matches, say so in the list ("No places match 'Shamirp'").

## Multi-select

- Chosen items show as removable chips inside the field: `tint` fill, `primary` text, 32px high, pill corners, an × button with an accessible name ("Remove Kompally").
- The menu shows a checkbox per option and stays open while choosing.
- On phones, use a full-screen picker with checkboxes and a Done button (see [mobile-patterns.md](mobile-patterns.md)).

## Checkbox and radio

| State | Checkbox (22px, 4px corners) | Radio (22px circle) |
| --- | --- | --- |
| Off | 2px `border-control` edge on `field` | same |
| On | `primary` fill, `on-primary` tick | `primary` ring and 10px `primary` dot |
| Mixed | `primary` fill, `on-primary` dash | n/a |
| Disabled | `disabled-container` fill, `disabled-border` edge | same |
| Error | `error` edge plus message | same |

The whole row (box and label) is the click target. Group related options in a `fieldset` with a `legend`. A "select all" checkbox above a group shows the mixed state when only some are on, and turns them all on or off. Use radios for 2–5 exclusive choices; above that, a select.

## Switch

52 × 32px track. Off: `field` track, 2px `border-control` edge, 18px `border-control` knob. On: `primary` track, 22px `on-primary` knob. Use only for settings that apply at once; for choices submitted with a form, use a checkbox. Rows are 56px high with the label on the left.

## Segmented control and filter chips

- Segmented control: 2–4 options that switch a view. `background-alt` track, selected segment `surface` with a small shadow and `heading` text. Built as radio buttons.
- Filter chips: pill, 1px `border-control` ring, `heading` text. Selected: `tint` fill, `primary` ring and text (`aria-pressed="true"`). Several can be on at once.

## Date picker

- 40px day buttons in a 7-column grid, Sunday first, the same as the calendar month view.
- Today: 1.5px `primary` ring. Selected: `primary` fill, `on-primary` text. Days with a visit: a 5px `success` dot under the number, plus "visit scheduled" in the accessible name.
- Days outside the month are muted and not focusable.
- Keyboard: one Tab stop for the grid; arrow keys move by day and week, Home and End to the start and end of the week, Page Up and Page Down by month. The month arrows and the month name (announced when it changes) sit above the grid.
- On phones, use the native date picker.

## File upload

- Drop zone: 1.5px dashed `border-control` edge on `surface-2`, 24 × 20px padding, an upload icon in `primary`, the accepted types and size ("JPG or PNG, up to 10 MB").
- Each file is a row with name, size, a progress bar (6px, `primary` on `skeleton`) and a remove button.
- Errors stay on the row ("Too large. Choose a file under 10 MB").

## One-time code (OTP)

Six 48 × 56px boxes, 22px SemiBold digits, square corners, `border-control` edge, indigo border plus halo on focus. Paste fills all boxes. Use `autocomplete="one-time-code"` and `inputmode="numeric"`. Offer "Resend code" after 30 seconds.

## Step indicator (multi-step form)

| Step | Look |
| --- | --- |
| Done | 32px `primary` circle with an `on-primary` tick; the line after it turns `primary` |
| Current | `primary` ring and number plus `focus-halo`, label in `heading` SemiBold; `aria-current="step"` |
| To do | `border-control` ring, number and label in `text-muted` |

Show 3–5 steps. On phones, replace the row with "Step 3 of 5" and a progress bar. Keep data when the user goes back.

## Windows High Contrast (forced colours)

Windows replaces background colours with its own system colours in this mode, so any state shown only by a fill disappears. Checked boxes, radio dots, switch tracks and knobs, progress bars and chart swatches therefore set system colours (`Highlight`, `HighlightText`, `ButtonText`) inside `@media (forced-colors: active)`. Selected options, tabs, chips and the current page get a 2px `Highlight` outline. Check new controls in this mode before shipping.
