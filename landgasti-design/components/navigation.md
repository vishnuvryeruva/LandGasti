# Navigation

Website header and menus, breadcrumbs, tabs, the owner-portal sidebar and the footer. Mobile app navigation (tab bar, app bar, drawer) is in [mobile-patterns.md](mobile-patterns.md). Live examples: `preview/navigation.html`.

## Website header

| Part | Value | Token |
| --- | --- | --- |
| Bar | 96px high on desktop (landgasti.com 98px), 32px side padding, header shadow; sticky | `surface`, `shadow.header`, `size.layout.header-height` |
| Logo | Horizontal logo, 46px high; dark-mode version in dark theme | see [logo guideline](../guidelines/logo.md) |
| Links | 16px SemiBold, 44px targets | `heading` |
| Link hover | Text turns red | `cta-text` |
| Current page | 2px underline in brand indigo | `primary` |
| Call to action | One red "Enquire" button, at the right | `cta`, `on-cta` |

Below 992px, the links collapse into a menu button that opens a full-screen menu: 44px rows, sub-pages indented under their parent, the call to action at the bottom.

## Dropdown menus and submenus

- Menu: 8px padding, 4px corners (`radius.xs`), `surface-raised`, 1px `border`, level-2 shadow (`shadow.2`). Items 44px high, `typography.label-md`.
- A "mega" item may carry an icon and a one-line description (`text-muted`, `typography.body-sm`).
- Submenus open to the right on desktop (to the left if there's no room), marked with a chevron. Go one level deep at most; deeper trees belong on a page.
- Opens on click, not hover. Escape closes and returns focus.
- Website navigation dropdowns use the W3C disclosure pattern: a button with `aria-expanded` and a list of ordinary links. Don't use `role="menu"` there; screen readers treat it as an application menu.
- Action menus (the ⋮ menu, "Actions") do use `role="menu"`: arrow keys, Home and End move between items, and typing a letter jumps to the next item starting with it.
- A destructive item ("Remove property") sits last, after a divider, in `error` text with an icon.

## Overflow menu (⋮)

For row or page actions that don't fit. The trigger is a 44px icon button with an accessible name ("More actions for LG-2049"). Order: common actions first, destructive last.

## Breadcrumbs

14px, `/` separators in `text-muted`, links in `text`, the current page in `heading` Medium with `aria-current="page"`. Inside `nav aria-label="Breadcrumb"`. Hide on phones; use a back button instead.

## Tabs

48px high, `typography.label-md` (14px Medium), 16px side padding. Selected: `primary` text and a 3px `primary` underline, SemiBold. Hover: `hover` fill. Arrow keys move between tabs (WAI-ARIA tabs pattern). Tabs switch views of the same item; they never navigate to other pages. Scroll horizontally if they don't fit.

## Owner-portal sidebar

| Part | Value | Token |
| --- | --- | --- |
| Panel | 264px wide, 1px right border | `surface`, `border` |
| Item | 44px high, 6px corners, 20px icon, `typography.label-md` (14px Medium) | `text`, icon `text-muted` |
| Hover | | `hover`, `heading` |
| Current | Tint fill, indigo text and icon, SemiBold | `tint`, `primary` |
| Group | Chevron turns 90° when open; sub-items indented 32px with a 1px guide line | `border` |
| Sub-item | 40px high, `typography.body-md` (14px Regular) | `text` |

A button in the top bar collapses it to 72px: icons only, the logo becomes the symbol, and each item's name appears beside it on hover or keyboard focus. Use it on narrower desktops; on phones the sidebar becomes the app's tab bar or drawer. Groups use `aria-expanded`; the current page uses `aria-current="page"`.

## Footer

On the Midnight Indigo `band` in both themes, with the reversed logo. Column headings `on-band-strong` 16px; links `on-band`; legal line `on-band-muted`. Focus rings on the band are white (`focus-on-band`). Columns stack two-up on phones.
