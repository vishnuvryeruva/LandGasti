# Accessibility

The standard is **WCAG 2.2 Level AA**, in both themes and on every platform. WCAG 3 is still a W3C working draft and its contrast method is undecided, so APCA is at most an optional second check.

## Contrast

| What | Minimum | WCAG |
| --- | --- | --- |
| Text under 24px (under 18.66px bold) | 4.5:1 | 1.4.3 |
| Text 24px and up (18.66px and up bold) | 3:1 | 1.4.3 |
| Control edges (input, checkbox, radio, outline badge) | 3:1 | 1.4.11 |
| Focus indicators and meaningful icons | 3:1 | 1.4.11 |

Every colour pair is checked by `npm run check:contrast`; the results are in [docs/contrast-report.md](../docs/contrast-report.md). Add a pair to `src/contrast-pairs.json` whenever a new combination appears in a design.

## Rules

- **Never rely on colour alone** (1.4.1). Errors carry a message, statuses carry a word or an icon, and links in body text are underlined.
- **Focus is always visible** (2.4.7): a 2px ring with a 2px offset in `focus` (indigo #112148; light indigo #9FB1E6 in dark), white (`focus-on-band`) on indigo bands. Fields show a 2px `primary` border with a soft halo. Focus is never red, so it can't look like an error. Never remove outlines without a replacement.
- **Touch targets** are at least 44 × 44pt on iOS and 48 × 48dp on Android. On the web, at least 24 × 24px (2.5.8), with 44px for primary actions.
- **Text resizes:** support 200% zoom on the web, Dynamic Type on iOS (`Font.custom(_:size:relativeTo:)`) and font scaling on Android (sp units).
- **Inputs:** a visible label above every field; placeholders only show examples. Input text is 16px so iOS Safari doesn't zoom. Error messages say how to fix the problem ("Enter a 10-digit mobile number"), not just "Invalid".
- **Motion:** honour reduced-motion settings (`prefers-reduced-motion`, iOS Reduce Motion, Android animator scale). Nothing flashes more than three times a second (2.3.1).
- **Images:** meaningful images have alt text; decorative images have empty alt text. Social posts carry alt text and captions (see [social-media.md](social-media.md)).
- **Gestures have a button too** (2.5.1): swipe actions and pull-to-refresh are shortcuts; the same actions are in a menu or on screen.
- **Windows High Contrast** (forced colours): states shown only by a fill (checked, selected, on) disappear, so controls set system colours or an outline in `@media (forced-colors: active)`. See [components/forms.md](../components/forms.md).
- **Disabled controls** are exempt from contrast rules, but Land Gasti keeps disabled labels readable (5.3:1 light, 6.2:1 dark).

## Platform checks

- Web: keyboard-only pass on every page; axe or Lighthouse accessibility audit; screen reader spot-check (NVDA or VoiceOver); Windows High Contrast (or Chrome DevTools' forced-colors emulation); 200% zoom.
- iOS: Increase Contrast, Reduce Transparency, Bold Text and the largest Dynamic Type size. Apple asks for an increased-contrast variant of every custom colour; these are still to be added.
- Android: TalkBack, largest font scale, and the colour-correction and contrast settings.
