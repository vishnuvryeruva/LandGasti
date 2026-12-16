# Land Gasti design system

@DESIGN.md

- `tokens/` is the source of truth (W3C DTCG 2025.10). `DESIGN.md`, `build/`, `docs/colour-roles.md` and `docs/contrast-report.md` are generated: edit the tokens or the files in `src/`, then run `npm run validate`.
- Use semantic colour roles (`text`, `cta`, `surface`), never raw hex or palette steps, in components. Use the type, spacing and radius tokens; no sizes off the scales.
- Every change must keep WCAG 2.2 AA in both light and dark themes; `npm run check:contrast` must pass.
- Never change the logo artwork in `assets/logos/`.
