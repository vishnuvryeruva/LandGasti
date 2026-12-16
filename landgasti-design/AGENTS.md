# Land Gasti design system: instructions for coding agents

Before any UI, styling or content work, read `DESIGN.md` in this folder. It holds the colours (light theme in the front matter, dark theme in `modes.dark`), typography, spacing, shapes, components and do's and don'ts.

- `tokens/` is the source of truth (W3C DTCG 2025.10). `DESIGN.md`, `build/`, `docs/colour-roles.md` and `docs/contrast-report.md` are generated: edit the tokens or the files in `src/`, then run `npm run validate`.
- Use semantic colour roles (`text`, `cta`, `surface`), never raw hex or palette steps, in components. Use the type, spacing and radius tokens; no sizes off the scales.
- Keep WCAG 2.2 AA in both themes; `npm run check:contrast` must pass.
- Never change the logo artwork in `assets/logos/`.
