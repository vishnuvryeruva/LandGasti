# Mobile app patterns

iOS (SwiftUI, Apple HIG) and Android (Jetpack Compose, Material 3) screens built from the same tokens. Use native components and apply Land Gasti colours and type; don't rebuild system controls. Live examples in light and dark: `preview/mobile.html`.

Touch targets: 44pt on iOS, 48dp on Android. Text in Poppins with Dynamic Type (iOS) and sp units (Android).

## Bottom tab bar

| Part | Value | Token |
| --- | --- | --- |
| Bar | 1px top divider | `surface`, `border` |
| Tabs | Five: Home, Properties, Requests, Reports, Account. Icon plus a 12px label, always shown | `text-muted` |
| Selected | Indigo icon and label; a 56 × 32dp `tint` pill behind the icon (Material 3 Expressive's indicator size) | `primary`, `tint` |
| Labels | `typography.label-sm` (12px Medium) | |
| Badge | Count on the icon, top right, `typography.label-xs` | `cta`, `on-cta` |

Three to five tabs (Apple's guidance). The tab bar is the main navigation; don't hide main sections in a drawer, because people find hidden navigation far less often.

## App bar

- Standard: 56px, back button left, title `typography.title-md` (18px SemiBold), up to two icon actions right.
- Large title on top-level screens: `typography.headline-lg` (28px Bold), collapses to standard on scroll.
- `background` fill; a 1px `border` appears only once content scrolls under it.

## Floating action button

One per screen at most, for the main action ("New request"). 56px, 16px corners (`radius.lg`), `cta` fill, `on-cta` icon, level-3 shadow (`shadow.3`). Sits above the tab bar. Optional on iOS, where a "+" in the app bar is more usual.

## Search bar and suggestions

48px, pill corners, `surface-2`, 16px text. Active: `primary` border plus halo. Suggestions follow the combobox rules in [forms.md](forms.md): grouped (Places, Your properties, Recent), matching text in bold, at most 8.

## Pull to refresh

Use the system control (`refreshable` in SwiftUI, `PullToRefreshBox` in Compose). Tint the spinner `primary`. After refresh, show "Updated just now" in `text-muted` or a snackbar if something changed. Every pull-to-refresh list also needs a visible way to refresh for people who can't swipe (a menu item or a button in the empty state).

## Swipe actions on list rows

- Up to two actions, revealed by swiping left: a safe action in `primary` ("Visit") and the destructive one at the far edge in `cta` ("Remove"), each with an icon and a word.
- Red is used here because iOS shows destructive swipe actions in red; Android has no default colour, so the apps match. A full swipe never deletes at once: it asks for confirmation or offers Undo in a snackbar (on iOS set `swipeActions(allowsFullSwipe: false)`, because a full swipe otherwise runs the first action).
- Swipe is a shortcut only. The same actions must be in the row's ⋮ menu or detail screen (WCAG 2.5.1, and for VoiceOver and TalkBack users, who reach them as custom actions).

## Bottom sheet

- For short choices and actions. `surface-raised`, 24px top corners (`radius.xl`), a 36 × 4px grab handle in `border-control`, `scrim` behind.
- Items 52px high with an icon; a destructive item last in `error`.
- Swipe down or tap the scrim to close; there's also a visible close or Cancel.
- Use instead of dropdown menus on phones.

## Navigation drawer

For secondary destinations only (Settings, Help, Sign out). 296px, `surface`, 24px corners on the open edge (`radius.xl`), `scrim` behind, the user's name and avatar at the top. Items follow the sidebar spec in [navigation.md](navigation.md).

## Snackbar

The app version of the toast in [feedback.md](feedback.md): above the tab bar, 12px from the edges, one at a time, one action at most, errors stay until dismissed.

## Forms on phones

- One column, labels above fields, the main button fixed at the bottom (`surface` bar with a 1px top `border`).
- Multi-step forms show "Step 3 of 5" with a progress bar.
- Multi-select opens a full-screen picker with checkboxes and Done.
- Use the right keyboard (`numberPad`, `.phonePad`, `KeyboardType.Phone`) and autofill types.

## Loading and empty states

Skeletons that match the screen, then content. Empty states follow [feedback.md](feedback.md) with one button.
