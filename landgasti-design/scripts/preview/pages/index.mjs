import { ic } from '../lib.mjs';

const cards = [
  ['colours.html', 'Colour palette', 'Brand colours, the six scales and every role in light and dark. Select a colour to copy it.', 'grid'],
  ['basics.html', 'Basics', 'Logo, type, buttons, inputs, badges, cards and bands, light and dark side by side.', 'border-outer'],
  ['forms.html', 'Forms', 'Select, searchable select, multi-select, checkbox, radio, switch, segmented control, date picker, upload, OTP, the step indicator and error states.', 'clipboard-check'],
  ['navigation.html', 'Navigation', 'Website header with dropdown submenus, mobile menu, breadcrumbs, tabs, owner-portal sidebar (expanded and collapsed), overflow menus and footer.', 'list'],
  ['mobile.html', 'Mobile app', 'Phone screens in light and dark: tab bar, app bar, floating action button, search suggestions, pull-to-refresh, swipe actions, bottom sheet, drawer, forms and snackbar.', 'house-door'],
  ['feedback.html', 'Feedback', 'Toasts, alerts, dialogs, progress, loading skeletons, empty states and tooltips.', 'bell'],
  ['data.html', 'Data display', 'Table with sorting, paging and row selection, charts, calendar, status timeline, list items, FAQs, avatars and photo gallery.', 'bar-chart'],
];

const body = `<div class="pv-grid">${cards.map(([h, t, d, i]) =>
  `<a class="pv-card hub-card" href="${h}"><span class="thumb">${ic(i)}</span><span><h2>${t}</h2><span class="small muted">${d}</span></span></a>`).join('')}</div>
<section class="pv-section"><h2>How to read these pages</h2>
<ul class="small read-list">
<li>Every colour comes from <code>build/web/theme.css</code>, which is generated from <code>tokens/</code>. Use the switch at the top right to see light, dark or your system setting.</li>
<li>Component styles follow landgasti.com, corrected only where the site fails WCAG 2.2 AA. Specs are in <code>components/</code>.</li>
<li>Side-by-side examples show light and dark together. Only the light copy is written; the dark copy is made from it when the page opens, so the two never drift apart.</li>
<li>Mobile screens follow Apple's HIG and Material 3: a bottom tab bar for main navigation, sheets instead of dropdowns, 44pt / 48dp touch targets.</li>
<li>These pages are a visual reference. Products build the same components with shadcn/ui (web), SwiftUI (iOS) and Jetpack Compose (Android).</li>
<li>The pages are generated: edit <code>scripts/preview/</code> and run <code>npm run build</code>, never the HTML.</li>
</ul></section>`;

export default { file: 'index.html', title: 'Land Gasti design system', intro: 'Every part of the system in one place: colours, components and mobile app patterns, in light and dark.', body };
