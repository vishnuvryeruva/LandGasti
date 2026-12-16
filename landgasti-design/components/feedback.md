# Feedback

Toasts, alerts, dialogs, progress, loading, empty states and tooltips. Live examples: `preview/feedback.html`.

## Toast (web) and snackbar (apps)

| Part | Value | Token |
| --- | --- | --- |
| Bar | Min 48px high, 6px corners, level-3 shadow, max 420px wide | `inverse-surface`, `shadow.3`, `radius.sm` |
| Text | 14 / 20px | `on-inverse-surface` |
| Action | One at most, uppercase SemiBold ("UNDO", "RETRY") | `inverse-primary` |
| Close | 36px icon button with an accessible name | `on-inverse-surface` |

- The inverse surface is a dark bar in light mode and a light bar in dark mode.
- One at a time, bottom centre (above the tab bar in apps). A new toast replaces the old one.
- Success and info toasts close after 6 seconds; pause the timer on hover or focus. A toast that closes on its own is a time limit (WCAG 2.2.1), so its content must also be available elsewhere (the page, a list, a notification). **Error toasts stay until dismissed**, because people need time to act on them.
- Announce with `role="status"` (`aria-live="polite"`). Never put the only copy of important information in a toast.

## Inline alert

Stays on the page until the problem is gone. 6px corners, a 4px left edge, an icon and a bold title.

| Tone | Fill | Edge and icon |
| --- | --- | --- |
| Info | `info-container` | `info` |
| Warning | `warning-container` | `warning` |
| Success | `success-container` | `success` |
| Error | `error-container` | `error` |
| Neutral | `neutral-container` | `border-control` edge, `neutral` icon |

Title in `heading`, body in `text`. Use `role="alert"` only for errors that appear after an action.

## Dialog

- Max 440px wide, 24px padding, 12px corners (`radius.md`), level-3 shadow, `surface-raised`. Backdrop `scrim`.
- Title `typography.title-lg` (20px SemiBold). Actions bottom right: the cancel or safe action first, the confirming action last.
- Focus moves into the dialog and returns to the trigger on close. Escape closes. Use the native `<dialog>` element or the shadcn/ui Dialog.
- Destructive confirmations name the action ("Remove Property", never "OK") and use the indigo button, not red.
- On phones, prefer a bottom sheet (see [mobile-patterns.md](mobile-patterns.md)).

## Progress and spinners

- Determinate bar: 6px high, 3px corners, `primary` on `skeleton`. Use when progress is known (uploads). Expose with `role="progressbar"` and values.
- Spinner: 28px ring, 3px stroke, `primary` arc on `skeleton`. Only for waits under a few seconds.
- Busy buttons keep their width, show a spinner and the verb ("Sending"), and stay disabled.

## Loading skeleton

Blocks in `skeleton`, 4px corners, matching the real layout. A soft shimmer runs left to right; it stops when reduced motion is on. Mark the region `aria-busy="true"`.

## Empty state

A 72px `tint` circle with a `primary` icon, a heading that says what will appear here, one line of help in `text-muted`, and one button. For no search results, suggest what to try.

## Tooltip

Web only. `inverse-surface` / `on-inverse-surface`, 13px, 4px corners. Shows on hover and keyboard focus, hides on Escape. Never holds information found nowhere else. Phones have no hover, so icon buttons there need a visible label or an accessible name.
