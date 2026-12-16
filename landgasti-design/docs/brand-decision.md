# Land Gasti master brand standard

Prepared 20 October 2026. **Recommendation complete; owner confirmation pending.**

Adopt the supplied `landgasti-design` red-and-blue system as the shared source of truth. Its core palette is sufficient. Keep the calm white/cool-gray foundation of the earlier sample, and use the logo's Midnight Indigo and Crimson consistently across products and communications. The prior sample's additional action blue `#2557A7` remains an earlier concept.

## Palette to confirm

| Stakeholder name | Screen value | Role |
| --- | --- | --- |
| Brand Indigo | #112148 | Structure, headings, navigation, selected controls and brand bands |
| Logo Crimson | #ED2224 | Unchanged logo artwork and deliberate small brand accents |
| Action Red | #DC1E21 | One prominent CTA with white text; hover #C41A1D |
| White | #FFFFFF | Main reading surfaces |
| Cool Gray | #F3F5F8 | Alternate sections and quiet panels |
| Blue Tint | #EEF3FA | Selection and information backgrounds |
| Body Ink | #3B4559 | Body copy on light surfaces |
| Secondary Text | #59677B | Supporting copy |

Use Poppins for the brand, Noto Sans Telugu for Telugu, and Arial/Helvetica for email or an office fallback. Preserve original logo artwork. Indigo leads; red is a controlled emphasis. This is a hierarchy, not an equal red/blue split or a requirement to use gradients.

White on Action Red measures 4.94:1; white on Logo Crimson measures 4.33:1. Keep the two red roles separate so ordinary small button labels use the more readable fill. The configured light/dark contrast checks pass; this does not certify every possible interface. See [the contrast report](contrast-report.md) and [W3C's text contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).

## Review artifacts

- [Figma master palette and usage](https://www.figma.com/design/4pEwnFxLW2Q0nYsAuv29st?node-id=153-4682)
- [Figma applications across channels](https://www.figma.com/design/4pEwnFxLW2Q0nYsAuv29st?node-id=153-4683)
- [Reusable template gallery](../templates/index.html): A4 letterhead, visit report, transactional email, signature, and presentation cover/content
- [Cross-channel rules](../guidelines/cross-channel.md) and [template instructions](../templates/README.md)

The local templates and Figma sheet use the same source palette. The Figma applications are editable composition examples; the generated HTML masters control document dimensions and email fallback fonts. Existing website/app screens remain earlier design work until this direction is confirmed and applied to them.

## Confirmation record

| Decision | Status |
| --- | --- |
| Master palette and color roles | Recommended; awaiting owner confirmation |
| Typography and channel templates | Prepared for review |
| Approved by / effective date | Not yet recorded |

After confirmation, record the approver and effective version here, then use `tokens/` for any future palette changes. Regenerate outputs with `npm run validate`; avoid per-template color edits.

Browser-printed PDFs are RGB review proofs. Existing CMYK values are supplied in the print tokens; physical print matching and Pantone choices remain subject to the printer's proof. Email has been checked in Chromium at narrow and desktop widths, not certified in Outlook, Gmail or Apple Mail. Nothing has been sent or published.
