# One Land Gasti standard across channels

**Decision status: recommended standard, pending owner confirmation.** The supplied red-and-blue system is sufficient as the shared foundation. Use one governed palette with defined roles; individual documents and screens should not introduce their own blue or red.

The identity is **Midnight Indigo-led, with a purposeful Crimson accent**, on white and cool grey. A “blend” means both brand colours are present in the visual hierarchy. It does not require equal colour coverage, red/blue gradients, or two competing primary actions.

## Core roles

| Role | Token / screen value | Use |
| --- | --- | --- |
| Brand structure | `primary` / `heading` · **#112148** | Headings, navigation, bands, links and selected states |
| Main action | `cta` · **#DC1E21** | At most one prominent filled action per screen or email; white label |
| Original logo red | `logo-crimson` · **#ED2224** | Unchanged logo artwork and permitted small brand marks; not a small-text button fill |
| Page / paper | `background` / `surface` · **#FFFFFF** | Main reading and writing surfaces |
| Alternate surface | `background-alt` · **#F3F5F8** | Section separation and quiet panels |
| Indigo tint | `tint` · **#EEF3FA** | Information panels and selection backgrounds |
| Body copy | `text` · **#3B4559** | Screen and email paragraphs |
| Secondary copy | `text-muted` · **#59677B** | Supporting text, never essential copy made faint |
| Dividers | `border` · **#DCE2EB** | Rules and separators; controls use `border-control` instead |

White on Action Red meets normal-text contrast. White on original Logo Crimson does not meet the normal-text threshold, so those two reds must remain separate roles. Use the existing success, warning and error roles for real status, always with a written label. Do not turn ordinary progress or selection red.

The exact source values remain in `tokens/`. This table explains their usage; it is not a second editable palette. Components and template generators consume semantic tokens. Generated HTML may contain resolved hex values because email and print export need concrete values.

## Channel rules

| Channel | Typography | Colour and layout behaviour |
| --- | --- | --- |
| Website and app | Poppins; Noto Sans Telugu for Telugu | Indigo headings and structure, white/cool-grey surfaces, a single red primary action; dark mode uses its own semantic values |
| Letters and reports | Poppins; print type tokens | White paper, indigo headings, thin grey rules, original full-colour logo. Red may appear only in the logo when no action is needed |
| Email | Arial/Helvetica fallback | White logo header, indigo headings, readable body text, one Action Red CTA for a transactional action |
| Email signature | Arial/Helvetica fallback | Compact name, role and contact details; original logo on white, no promotional button stack |
| Presentations | Poppins; product type scale | White or indigo-led compositions, spacious content, consistent footer and original logo. A slide without an action does not need a red panel |
| Printed collateral | Poppins / Noto Sans Telugu | Use print tokens and the agreed printer profile; physical proofs control colour approval |

Use Poppins 400 for body copy, 500 for labels, 600 for subheadings and 700 for major headings. Documents use 12pt body and 9pt footers; email uses 16px body and 14px supporting copy. A typeface substitution should be an explicit channel fallback, not a new brand font.

Whitespace should dominate most reading surfaces. Indigo provides structure; red directs attention. The unchanged logo already supplies both brand colours, so repeating large red decorations across every page is unnecessary. Avoid cream/beige backgrounds, red-and-blue gradients, heavy patterns and unrelated accent colours.

## Logo and production

Use the supplied artwork unchanged. Use the full-colour horizontal logo on white, the approved dark variant on dark surfaces, and the reversed artwork on indigo. Do not recolour it through CSS filters or recreate the wordmark with live text.

Email previews show the original SVG; production email should use a PNG exported from that exact artwork, on a white header. Keep useful alternative text and test image-blocked rendering. The logo image is decorative identity; the message must remain understandable without it.

Print uses the existing CMYK values: Indigo **C100 M90 Y38 K46** and Crimson **C0 M99 Y100 K0**, sourced in the print tokens from the logo master. Small body text uses **K100**, secondary text uses the specified black-only tint. Browser HTML/PDF is an RGB review proof. The printer must confirm the profile, substrate and physical proof; Pantone matches remain unconfirmed. See [print.md](print.md).

## Template governance

The [template gallery](../templates/index.html) demonstrates the same system in an A4 letter, property report, transactional email, signature, and 16:9 presentation. These are editable source templates with explicit replacement fields and clearly labelled sample content.

Maintain colour and type changes in `tokens/`, regenerate outputs, and run the design checks. Maintain channel composition in `scripts/build-templates.mjs`; avoid editing resolved colours in generated HTML. Review a document, email and product screen together after a brand change so one channel does not drift.

Record owner confirmation against the palette and the template set, with an effective version/date. Owner confirmation of this direction is separate from printer proof approval and email-client verification. Until that decision is recorded, label the work as a proposal rather than a final approved brand standard.
