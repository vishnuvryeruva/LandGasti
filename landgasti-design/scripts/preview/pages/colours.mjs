// Colour palette page, built from the resolved tokens (see scripts/build-preview.mjs).
import { esc } from '../lib.mjs';
import { flatten, cssColor } from '../../lib/tokens.mjs';

// Ink for a swatch label: white, then brand indigo, then near-black; the first that reaches 4.5:1 (else the highest).
const inkOn = (c) => {
  const f = (x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * f(c.components[0]) + 0.7152 * f(c.components[1]) + 0.0722 * f(c.components[2]);
  const inks = [['#FFFFFF', 1], ['#112148', 0.01675], ['#0A0A0A', 0.00304]].map(([hex, li]) => [hex, (Math.max(L, li) + 0.05) / (Math.min(L, li) + 0.05)]);
  return (inks.find(([, cr]) => cr >= 4.5) || inks.sort((a, b) => b[1] - a[1])[0])[0];
};

const famNames = { indigo: 'Indigo: brand primary', crimson: 'Crimson: brand red, call to action, errors', slate: 'Slate: light-theme neutrals', grey: 'Grey: dark-theme neutrals', green: 'Green: success (teal-shifted)', amber: 'Amber: warnings and rating stars' };

export default function colours({ themes, header }) {
  const palette = flatten(themes.light.tree, 'palette');
  const usedRefs = new Set(Object.values(themes.light.color).concat(Object.values(themes.dark.color)).map((x) => (typeof x.raw === 'string' ? x.raw.replace(/[{}]/g, '') : '')));

  const ramps = Object.keys(famNames).map((fam) => {
    const steps = palette.filter((p) => p.path.startsWith(`palette.${fam}.`));
    return `<div class="pal-fam"><h3>${famNames[fam]}</h3><div class="pal-ramp">${steps.map((p) => {
      const hex = cssColor(p.value), step = p.path.split('.').pop(), used = usedRefs.has(p.path);
      return `<button type="button" class="pal-sw${used ? ' used' : ''}" style="background:${hex};color:${inkOn(p.value)}" data-copy="${hex}" aria-label="Copy ${fam} ${step}, ${hex}${used ? ', used by a role' : ''}"><b>${step}</b><span>${hex}</span>${used ? '<i aria-hidden="true">●</i>' : ''}</button>`;
    }).join('')}</div></div>`;
  }).join('\n');

  const ref = (raw) => (typeof raw === 'string' ? raw.replace(/[{}]/g, '').replace('palette.', '') : 'literal');
  const cell = (tok) => { const v = cssColor(tok.value); return `<button type="button" class="copy-cell" data-copy="${v}" aria-label="Copy ${v}"><span class="role-sw" style="background:${v}"></span>${v}</button> <span class="caption">${ref(tok.raw)}</span>`; };
  const roleRows = Object.values(themes.light.color).map((x) => {
    const d = themes.dark.color[x.name];
    return `<tr><td><button type="button" class="copy-cell" data-copy="var(--lg-${x.name})" aria-label="Copy var(--lg-${x.name})"><code>${x.name}</code></button></td><td>${cell(x)}</td><td>${cell(d)}</td><td class="small">${esc(x.description)}</td></tr>`;
  }).join('\n');

  const brand = [
    ['#112148', 'Midnight Indigo', '#112148 · CMYK C100 M90 Y38 K46', 'Logo tile, headings, bands, primary'],
    ['#ED2224', 'Vivid Crimson', '#ED2224 · CMYK C0 M99 Y100 K0', 'Logo linework, the G, pins, icon discs'],
    ['#DC1E21', 'Button red', '#DC1E21 · white text 4.94:1', 'The one red call to action per view'],
    ['#FFFFFF', 'White', '#FFFFFF', 'Logo plot lines, text on indigo and red'],
  ].map(([hex, name, meta, use]) => `<button type="button" class="brand-card" data-copy="${hex}" aria-label="Copy ${name}, ${hex}"><span class="chip-c" style="background:${hex}"></span><span class="t"><b>${name}</b>${meta}<span class="caption">${use}</span></span></button>`).join('');

  const body = `<p class="copy-hint small muted">Select any colour to copy its hex value; select a role name to copy its CSS variable.</p>
<section class="pv-section"><h2>Brand colours</h2><p class="lead">Fixed in both themes and in print. Crimson #ED2224 is for the logo, map pins and icon discs; red fills that carry text use the button red #DC1E21.</p>
<div class="brand-cards">${brand}</div></section>
<section class="pv-section"><h2>Scales</h2><p class="lead">OKLCH ramps on Tailwind v4's 50–950 lightness steps, anchored on the brand values. A dot marks a step used by a role; the others are for charts and illustration.</p>
${ramps}
</section>
<section class="pv-section"><h2>Semantic roles</h2><p class="lead">The names products use. Each role has a light and a dark value; the scale step is shown beside each hex.</p>
<div class="table-wrap"><table class="data roles"><thead><tr><th class="plain" scope="col">Role</th><th class="plain" scope="col">Light</th><th class="plain" scope="col">Dark</th><th class="plain" scope="col">Use</th></tr></thead><tbody>
${roleRows}
</tbody></table></div></section>`;

  return { file: 'colours.html', title: 'Colour palette', intro: `${esc(header)} Brand colours, the six OKLCH scales, and every semantic role with its light and dark value. Use roles in designs and code, never raw hex or scale steps. Contrast for every pair is in docs/contrast-report.md.`, body };
}
