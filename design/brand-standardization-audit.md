# Brand standardization review — 19 October 2026

## Recommendation

Adopt the new `landgasti-design` package as the brand foundation. Its logo-derived Midnight Indigo `#112148`, Vivid Crimson `#ED2224`, white and cool greys are a stronger shared identity than the previous sample's additional action blue `#2557A7`. Keep `#2557A7` in the archived sample only; do not introduce it as a third brand colour. This is a consistency decision, not a contrast defect: white on that blue is 7.00:1.

Keep the new exact core colours: Indigo `#112148` for structure, headings and interface selection; Crimson `#ED2224` for unchanged logo artwork and limited brand marks; accessible CTA red `#DC1E21` for filled actions with white labels; hover red `#C41A1D`; light ground `#F3F5F8`; blue tint `#EEF3FA`; body ink `#3B4559`; secondary text `#59677B`; divider `#DCE2EB`; control border `#7D8AA0`. Red should be an emphasis within a blue-led system. An illustrative composition of 80% neutral, 15% indigo and 5% red can communicate the balance, but must not become a measured quota or suppress real error states.

In stakeholder-facing material, call these **Brand indigo**, **Logo crimson**, and **Action red**. Explain that the code token `primary` means indigo for system controls, while the primary CTA uses `cta`; otherwise “primary colour” and “primary button” appear to disagree.

## Verified

- Read `AGENTS.md`, the full generated `DESIGN.md`, colour/type/logo/print/platform guidelines, component specifications and build/check scripts.
- Ran `npm run check:contrast`: **92 configured theme/pair checks, zero failures**. Each `@grounds` check takes the lowest contrast across five named surfaces. This does not enumerate every possible colour combination or certify a complete interface.
- Both light and dark sources resolve 55 semantic colour roles. Their generated flat colour files agree with the current source. The stored hex values agree with rounded RGB components.
- White/action-red: **4.94:1**. White/hover-red: **5.98:1**. White/logo-crimson: **4.33:1**, so the logo red must not carry ordinary small white text. The logo artwork itself is exempt from the text-contrast requirement.

W3C specifies 4.5:1 for ordinary text and 3:1 for large text (18pt regular / 14pt bold); logos and inactive controls have exceptions. See [W3C 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). Required control/state indicators need 3:1 against adjacent colours; a text-labelled button need not have a contrasting outer boundary when its content identifies the control. See [W3C 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).

## Corrections before calling the system standardized

| Location | Issue | Recommended correction |
| --- | --- | --- |
| `src/design-md.body.md:9` | “Every text pair” / “verifies every pair” overstates a configured token test. | Say: “The configured colour pairs pass the contrast thresholds in `src/contrast-pairs.json`. Validate actual components, interaction states and content separately.” |
| `scripts/check-contrast.mjs:33` | Report description names four page grounds, while the JSON includes `surface-raised` as a fifth. | Derive the ground list from `spec.grounds` or list all five. |
| `src/design-md.body.md:50,63`; `guidelines/colour.md:18`; `components/card.md:13` | Red icon discs are specified, then crimson icons/decorations are forbidden. | Define one rule: interface icons are indigo; a deliberate service-card glyph may be white within a small crimson disc; logo/functional alerts are exceptions to the one-prominent-CTA rule. Avoid repeated large red discs in document templates. |
| `src/design-md.body.md:51`; `components/navigation.md:13` | “Red is never a selected colour” contradicts the red current-page underline. | Either change the current-page underline to `primary` (preferred for one rule everywhere), or explicitly limit the exception to the public website. Keep application selections indigo. |
| `guidelines/colour.md:33,50`; `components/data-display.md:32,43` | “Warning amber … never used for charts” reads as a hue ban despite an amber chart slot. | State that semantic status tokens (`warning`, `success`, `error`) are not chart-series tokens; dedicated chart slots may use related hues without conveying status. |
| `components/mobile-patterns.md:39`; `components/button.md:37`; `components/feedback.md:37` | A red destructive swipe action and indigo destructive confirmation are allowed, but the scope distinction is easy to miss. | Explicitly document the native swipe exception and retain a named, consistent confirmation treatment. Do not imply all red actions mean danger. |
| `guidelines/logo.md:51` | Logo minimum size remains provisional, so templates cannot enforce a settled standard. | Pick and visually proof a conservative horizontal minimum (for example 120px screen / 25mm print) for this release; keep clear space and original artwork fixed. |

The dark hover fill `#C41A1D` is 2.60:1 against raised `#242424`, despite passing its white-label test. This is a gap in the blanket “all control edges meet 3:1” claim, **not proof that a labelled button fails WCAG**. Prefer the narrower claim above. If retaining an internal rule that every filled-button boundary must exceed 3:1 in every state, add the missing hover/ground check and use a contrasting edge, or add a dark-only hover colour such as `#D81C20` (white 5.11:1; raised dark 3.03:1).

Chart slot 3 is 2.75:1 on white. The supplied package acknowledges it, but a table view does not automatically make an essential low-contrast chart line legible. Require a contrasting outline/pattern and directly readable labels wherever that mark is essential; alternatively evaluate a darker amber such as `#C47B00` (3.40:1 on white), then repeat the series-separation review. The repository contains no reproducible colour-blindness validator for the stated chart validation claim.

## Cross-channel completion

The package has useful digital and print exports but not complete reusable office/email masters. Add a small, shared set: A4 letter/report, proposal cover plus content/table page, 16:9 presentation cover/content page, transactional email and signature, and social post. Reuse the same logo position, indigo titles, cool-grey tables, limited red emphasis and footer/contact treatment.

Specify a portable email fallback such as `Arial, Helvetica, sans-serif`, with Poppins used where available; choose an approved office fallback when Poppins cannot be installed. Use real, selectable text. Provide a logo with its white backing for email, an image-blocked fallback, responsive 600px email layout, underlined links and a single prominent action. Preview light/dark and common mail clients; a web-theme export alone does not guarantee email rendering.

For print, retain source CMYK builds and black-only small text, and keep Pantone/proofing explicitly provisional. Do not call an unproofed physical print match “confirmed.” Do not convert every document into a dark brand cover: readable white pages with indigo structure and one restrained crimson device are the standard.

Confidence: **high** in palette coherence, measured ratios and source inconsistencies; **medium** in channel execution until actual template renders are reviewed; **unverified** for printer matches and the claimed chart colour-blindness validation. No token, logo, component, build-source or Figma mutation was made during this audit. Only the requested generated contrast report and this audit document were written.
