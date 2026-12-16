import { readFileSync } from 'node:fs';
import { ic, pair } from '../lib.mjs';

const light = `
  <p class="caption theme-label" data-dark-text="Dark theme">Light theme</p>
  <img class="logo-light basics-logo" src="../assets/logos/land-gasti-logo-horizontal.svg" alt="Land Gasti">
  <img class="logo-dark basics-logo" src="../assets/logos/land-gasti-logo-horizontal-dark.svg" alt="Land Gasti">
  <p class="muted eyebrow">What we monitor</p>
  <h3 class="section-title">Secure, Monitor, Report</h3>
  <p>We inspect your plot, record photos and videos, and alert you to any change, so you can manage property in Hyderabad from anywhere.</p>
  <div class="row" style="margin: 20px 0"><button class="btn btn-primary">Enquire</button><button class="btn btn-secondary">Talk to Us</button><button class="btn btn-indigo">Register (Free)</button><button class="btn" disabled>Subscribe</button></div>
  <div class="row" style="margin-bottom: 20px"><a href="#" class="link-lg">Explore More ${ic('arrow-right')}</a></div>
  <div class="stack" style="gap: 16px;margin-bottom: 20px">
    <div class="field"><label for="b-name">Your Name</label><input class="input" id="b-name" placeholder="Full name" aria-describedby="b-name-h"><p class="hint" id="b-name-h">As on the sale deed.</p></div>
    <div class="field"><label for="b-mob">Mobile Number</label><input class="input" id="b-mob" value="98480" aria-invalid="true" aria-describedby="b-mob-e"><p class="error-msg" id="b-mob-e">${ic('exclamation-triangle-fill')}Enter a 10-digit mobile number.</p></div>
  </div>
  <div class="row" style="margin-bottom: 20px"><span class="badge b-outline">Coming Soon</span><span class="badge b-alert">Boundary Change</span><span class="badge b-success">Visit Done</span><span class="badge b-progress">Under Review</span><span class="badge b-neutral">Scheduled</span><span class="badge b-warning">Visit Overdue</span></div>
  <div class="service-card">
    <span class="icon-disc">${ic('house-door')}</span>
    <h4>Plots in Ventures</h4><p class="small" style="margin: 0">Dedicated monitoring and security for venture plots.</p>
  </div>
  <div class="band-demo">
    <img src="../assets/logos/land-gasti-logo-reversed.svg" alt="Land Gasti">
    <p class="band-eyebrow">How to start</p>
    <h4>Start Smart - Register with Ease</h4>
    <p>Midnight Indigo bands stay the same in both themes.</p>
    <button class="btn btn-on-band">Get Started</button>
  </div>`;

const tok = JSON.parse(readFileSync(new URL('../../../build/tokens.light.json', import.meta.url), 'utf8'));
const W = { 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold' };
const IOS = { 'display-lg': 'Large Title', 'display-md': 'Large Title', 'display-sm': 'Title 1', 'headline-lg': 'Title 1', 'headline-md': 'Title 2', 'headline-sm': 'Title 2', 'title-lg': 'Title 3', 'title-md': 'Headline', 'title-sm': 'Headline', 'body-lg': 'Body', 'body-md': 'Subheadline', 'body-sm': 'Footnote', 'label-lg': 'Body', 'label-md': 'Subheadline', 'label-sm': 'Caption 1', 'label-xs': 'Caption 2' };
const M3 = (n) => (n === 'label-xs' ? '(extra)' : n.replace(/^(\w+)-(\w+)$/, (m, a, b) => `${a}${{ lg: 'Large', md: 'Medium', sm: 'Small' }[b]}`));
const typeRows = Object.entries(tok.typography).map(([n, t]) => `<tr><td><code>${n}</code></td><td><span class="type-sample" style="font-size:${t.fontSize}px;line-height:${t.lineHeight}px;font-weight:${t.fontWeight};letter-spacing:${t.letterSpacing}px">${n.startsWith('display') || n.startsWith('headline') ? 'Secure, Monitor, Report' : n.startsWith('label') ? 'Request a Visit' : 'We inspect your plot and report every change.'}</span></td><td class="nowrap">${t.fontSize}/${t.lineHeight} ${W[t.fontWeight]}${t.letterSpacing ? `, ${t.letterSpacing}px tracking` : ''}</td><td class="nowrap">${M3(n)}</td><td class="nowrap">${IOS[n]}</td></tr>`).join('');
const spaceRows = Object.entries(tok.spacing).map(([n, v]) => `<div class="space-row"><code>${n}</code><span class="space-bar" style="width:${v}px"></span><span class="caption">${v}px · Tailwind ${v / 4}</span></div>`).join('');
const radiusTiles = Object.entries(tok.radius).map(([n, v]) => `<div class="radius-tile"><span style="border-radius:${Math.min(v, 9999)}px"></span><code>${n}</code><span class="caption">${v >= 9999 ? 'full' : `${v}px`}</span></div>`).join('');
const elevTiles = ['1', '2', '3'].map((n) => `<div class="elev-tile" style="box-shadow:var(--lg-shadow-${n})"><b>Level ${n}</b><span class="caption">${{ 1: 'Cards, tiles', 2: 'Menus, popovers', 3: 'Dialogs, sheets, toasts' }[n]}</span></div>`).join('');
const motionRows = Object.entries(tok.motion.durationMs).map(([n, v]) => `<tr><td><code>${n}</code></td><td>${v}ms</td><td><span class="motion-dot" style="animation-duration:${v * 4}ms"></span></td></tr>`).join('');
const easeRows = Object.entries(tok.motion.easing).map(([n, v]) => `<tr><td><code>${n}</code></td><td colspan="2">cubic-bezier(${v.join(', ')})</td></tr>`).join('');

const body = `<h2 class="sr-only">Light and dark</h2>
<div class="theme-pair">${pair({ id: 'basics-demo', light, cls: 'theme-pane' })}</div>
<section class="pv-section"><h2>Type scale</h2><p class="lead">One role-based scale for web (px), iOS (pt) and Android (sp). Poppins for Latin and numbers; Noto Sans Telugu for Telugu. Line heights sit on a 4px grid.</p>
<div class="table-wrap"><table class="data type-table"><thead><tr><th class="plain" scope="col">Token</th><th class="plain" scope="col">Sample</th><th class="plain" scope="col">Size / line, weight</th><th class="plain" scope="col">Material 3</th><th class="plain" scope="col">iOS text style</th></tr></thead><tbody>${typeRows}</tbody></table></div>
<div class="pv-card script-card"><p class="caption">Other scripts and symbols</p><p class="script-sample" lang="te">ల్యాండ్ గస్తీ</p><p class="caption">Telugu, set in Noto Sans Telugu (Poppins has no Telugu letters).</p><p class="script-sample">₹ 1,250</p><p class="caption">The rupee sign comes from Poppins' Latin Extended file. Poppins has no tabular figures, so right-align numbers in tables.</p></div></section>
<section class="pv-section"><h2>Spacing</h2><p class="lead">A 4px grid with an 8px rhythm. Token names are the size in px; Tailwind's unit is 4px, so p-4 = 16px.</p><div class="pv-card">${spaceRows}</div></section>
<section class="pv-section"><h2>Corner radius</h2><p class="lead">Six steps plus none, named like Material 3's shape scale.</p><div class="radius-grid">${radiusTiles}</div></section>
<section class="pv-section"><h2>Elevation</h2><p class="lead">Three levels. In dark mode, raised items also use the lighter surface-raised colour, because shadows barely show on near-black.</p><div class="theme-pair">${pair({ id: 'elev-demo', light: `<p class="caption theme-label" data-dark-text="Dark theme">Light theme</p><div class="elev-grid">${elevTiles}</div>`, cls: 'theme-pane' })}</div></section>
<section class="pv-section"><h2>Motion</h2><p class="lead">Three durations and three Material 3 easing curves; everything stops when reduced motion is on.</p><div class="table-wrap"><table class="data"><thead><tr><th class="plain" scope="col">Token</th><th class="plain" scope="col">Value</th><th class="plain" scope="col">Example (slowed 4×)</th></tr></thead><tbody>${motionRows}${easeRows}</tbody></table></div></section>`;

export default { file: 'basics.html', title: 'Basics', intro: 'The foundations in light and dark: logo, buttons, inputs, badges, the service card and the indigo band, then the type, spacing, radius, elevation and motion scales.', body };
