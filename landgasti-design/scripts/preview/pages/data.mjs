import { ic, card, section, attrJson } from '../lib.mjs';

const f1 = (n) => n.toFixed(1);
const f2 = (n) => n.toFixed(2);

// ---------- Data table: sorting, paging, row selection ----------
const MON = { '09': 'Sep', '10': 'Oct' };
const rows = [
  ['LG-2051', 'Plot 118', 'Shamshabad', 'Plot', '2026-10-16', 'Boundary change'],
  ['LG-2050', 'Green Meadows Villa 7', 'Kompally', 'House', '2026-10-15', 'Report ready'],
  ['LG-2049', 'Flat 402, Lake View', 'Gachibowli', 'Flat', '2026-10-14', 'Under review'],
  ['LG-2048', 'Survey No. 233', 'Shankarpally', 'Farmland', '2026-10-12', 'Visit overdue'],
  ['LG-2047', 'Plot 52', 'Adibatla', 'Plot', '2026-10-09', 'Report ready'],
  ['LG-2046', 'House 12-4', 'Medchal', 'House', '2026-10-07', 'Report ready'],
  ['LG-2045', 'Plot 9A', 'Tukkuguda', 'Plot', '2026-10-05', 'Visit done'],
  ['LG-2044', 'Flat 1103, Sky Towers', 'Kokapet', 'Flat', '2026-10-02', 'Report ready'],
  ['LG-2043', 'Plot 77', 'Shamshabad', 'Plot', '2026-09-28', 'Report ready'],
  ['LG-2042', 'Farm Plot 4', 'Chevella', 'Farmland', '2026-09-25', 'Report ready'],
  ['LG-2052', 'Plot 140', 'Maheshwaram', 'Plot', '2026-10-22', 'Scheduled'],
  ['LG-2053', 'Villa 21, Palm Grove', 'Kompally', 'House', '2026-10-27', 'Scheduled'],
].map(([id, property, place, type, date, status]) => ({ id, property, place, type, date, dateLabel: `${Number(date.slice(8))} ${MON[date.slice(5, 7)]} 2026`, status }));

const th = (key, label) => `<th data-key="${key}" scope="col"><button class="sort" type="button">${label}${ic('arrow-down-up')}</button></th>`;
const table = `<div class="table-wrap" data-table data-page-size="5" data-rows='${attrJson(rows)}'>
<div class="bulk-bar" hidden><span class="bulk-count" aria-live="polite"></span><button class="btn btn-secondary btn-sm" type="button">${ic('calendar3')}Reschedule</button><button class="btn btn-secondary btn-sm" type="button">${ic('download')}Download reports</button><button class="btn btn-ghost btn-sm" type="button" data-clear>Clear selection</button></div>
<table class="data"><caption class="sr-only">Visit requests. Column headers are buttons that sort the table.</caption>
<thead><tr><th class="plain select-col" scope="col"><input type="checkbox" class="cb" data-select-page aria-label="Select all requests on this page"></th>${th('id', 'Request')}${th('property', 'Property')}${th('type', 'Type')}${th('date', 'Visit date')}${th('status', 'Status')}<th class="plain" scope="col"><span class="sr-only">Actions</span></th></tr></thead>
<tbody></tbody></table>
<div class="table-foot"><span class="page-info" aria-live="polite"></span><nav aria-label="Table pages"><div class="pagination"></div></nav></div></div>`;

// ---------- Column chart: visits per month (single series) ----------
const months = [['May', 14], ['Jun', 18], ['Jul', 22], ['Aug', 19], ['Sep', 26], ['Oct', 21]];
const [W, H, L, R, T, B] = [440, 230, 36, 8, 18, 30];
const pw = W - L - R, ph = H - T - B, vmax = 30, band = pw / months.length, bw = 34;
const y = (v) => T + ph - (v / vmax) * ph;
const grid = [0, 10, 20, 30].map((v) => `<line x1="${L}" x2="${W - R}" y1="${f1(y(v))}" y2="${f1(y(v))}" stroke="var(--lg-border)" stroke-width="1"/><text x="${L - 8}" y="${f1(y(v) + 4)}" text-anchor="end" font-size="13" fill="var(--lg-text-muted)">${v}</text>`).join('');
const bars = months.map(([m, v], i) => {
  const x = L + band * i + (band - bw) / 2, top = y(v), base = y(0), r = 4;
  const d = `M${f1(x)},${f1(base)}V${f1(top + r)}Q${f1(x)},${f1(top)} ${f1(x + r)},${f1(top)}H${f1(x + bw - r)}Q${f1(x + bw)},${f1(top)} ${f1(x + bw)},${f1(top + r)}V${f1(base)}Z`;
  const tip = `${m} 2026: ${v} visits`;
  return `<g class="mark" data-tip="${tip}" tabindex="0" role="img" aria-label="${tip}"><rect x="${f1(L + band * i)}" y="${T}" width="${f1(band)}" height="${ph}" fill="transparent"/><path d="${d}" fill="var(--lg-chart-1)"/></g>` +
    `<text x="${f1(x + bw / 2)}" y="${H - 12}" text-anchor="middle" font-size="13" fill="var(--lg-text-muted)">${m}</text>` +
    (['Sep', 'Oct'].includes(m) ? `<text x="${f1(x + bw / 2)}" y="${f1(top - 6)}" text-anchor="middle" font-size="13" font-weight="600" fill="var(--lg-heading)">${v}</text>` : '');
}).join('');
const tableView = (heads, body) => `<details class="chart-table"><summary>View as table</summary><table class="data"><thead><tr>${heads.map((h) => `<th class="plain" scope="col">${h}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table></details>`;
const colChart = `<p class="chart-title">Site visits per month</p><p class="caption">May to October 2026 · sample data</p>
<svg class="chart" viewBox="0 0 ${W} ${H}" role="group" aria-label="Column chart: site visits per month, May to October 2026">${grid}${bars}</svg>
${tableView(['Month', 'Visits'], months.map(([m, v]) => `<tr><td>${m} 2026</td><td>${v}</td></tr>`).join(''))}`;

// ---------- Donut: properties by type ----------
const types = [['Plot', 23, 1], ['House', 14, 2], ['Flat', 9, 3], ['Farmland', 4, 4]];
const total = types.reduce((s, t) => s + t[1], 0);
const cx = 90, cy = 90, ro = 84, ri = 54;
const pt = (a, r) => [cx + r * Math.sin(a), cy - r * Math.cos(a)];
let a0 = 0;
const segs = types.map(([name, v, c]) => {
  const a1 = a0 + (v / total) * 2 * Math.PI, large = a1 - a0 > Math.PI ? 1 : 0;
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = [pt(a0, ro), pt(a1, ro), pt(a1, ri), pt(a0, ri)];
  a0 = a1;
  const tip = `${name}: ${v} properties (${Math.round((v / total) * 100)}%)`;
  return `<path class="mark" d="M${f2(x0)},${f2(y0)}A${ro},${ro} 0 ${large} 1 ${f2(x1)},${f2(y1)}L${f2(x2)},${f2(y2)}A${ri},${ri} 0 ${large} 0 ${f2(x3)},${f2(y3)}Z" fill="var(--lg-chart-${c})" stroke="var(--lg-surface)" stroke-width="2" stroke-linejoin="round" data-tip="${tip}" tabindex="0" role="img" aria-label="${tip}"/>`;
}).join('') + `<text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="26" font-weight="700" fill="var(--lg-heading)">${total}</text><text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="12" fill="var(--lg-text-muted)">properties</text>`;
const pct = (v) => `${Math.round((v / total) * 100)}%`;
const donut = `<p class="chart-title">Monitored properties by type</p><p class="caption">Sample data</p><div class="donut-wrap">
<svg class="chart donut" viewBox="0 0 180 180" role="group" aria-label="Donut chart: monitored properties by type">${segs}</svg>
<ul class="legend legend-list">${types.map(([n, v, c]) => `<li><i class="swatch" style="background:var(--lg-chart-${c})"></i><span class="lname">${n}</span><b>${v}</b><span class="caption">${pct(v)}</span></li>`).join('')}</ul></div>
${tableView(['Type', 'Properties', 'Share'], types.map(([n, v]) => `<tr><td>${n}</td><td>${v}</td><td>${pct(v)}</td></tr>`).join(''))}`;

const kpis = `<div class="kpis">${[['Properties monitored', '50', 'Across 9 mandals'], ['Visits this month', '21', 'Up to 19 Oct'], ['Reports sent', '18', 'This month'], ['Open alerts', '1', 'Plot 118, Shamshabad']]
  .map(([l, v, s]) => `<div class="kpi"><div class="l">${l}</div><div class="v">${v}</div><div class="caption">${s}</div></div>`).join('')}</div>`;

// ---------- Calendar: month, week and list views (rendered by preview.js from this data) ----------
const events = [
  ['2026-09-21', 'visit', 'Visit · Plot 77'], ['2026-09-25', 'report', 'Report · Farm Plot 4'], ['2026-09-28', 'report', 'Report · Plot 77'],
  ['2026-10-05', 'visit', 'Visit · Plot 9A'], ['2026-10-07', 'report', 'Report · House 12-4'], ['2026-10-09', 'report', 'Report · Plot 52'],
  ['2026-10-12', 'visit', 'Visit · Survey 233'], ['2026-10-14', 'visit', 'Visit · Flat 402'], ['2026-10-16', 'visit', 'Visit · Plot 118'],
  ['2026-10-16', 'alert', 'Alert · Boundary'], ['2026-10-20', 'report', 'Report · Flat 402'], ['2026-10-22', 'visit', 'Visit · Plot 140'],
  ['2026-10-27', 'visit', 'Visit · Villa 21'], ['2026-11-04', 'visit', 'Visit · Plot 118'], ['2026-11-12', 'visit', 'Visit · Plot 52'],
].map(([date, kind, title]) => ({ date, kind, title }));
const cal = `<div class="event-cal" data-event-calendar data-today="2026-10-19" data-events='${attrJson(events)}'>
<div class="cal-toolbar"><div class="row" style="gap: 4px"><button class="icon-btn" type="button" data-step="-1" aria-label="Previous">${ic('chevron-left')}</button><b class="cal-title" aria-live="polite"></b><button class="icon-btn" type="button" data-step="1" aria-label="Next">${ic('chevron-right')}</button><button class="btn btn-ghost btn-sm" type="button" data-today-btn>Today</button></div>
<div class="segmented" role="radiogroup" aria-label="Calendar view"><label><input type="radio" name="calview" value="week"><span>Week</span></label><label><input type="radio" name="calview" value="month" checked><span>Month</span></label><label><input type="radio" name="calview" value="list"><span>List</span></label></div></div>
<div class="cal-body"></div>
<div class="legend" style="margin-top: 12px"><span class="ev ev-visit">${ic('calendar3')}Visit</span><span class="ev ev-report">${ic('file-earmark-text')}Report</span><span class="ev ev-alert">${ic('exclamation-triangle-fill')}Alert</span></div></div>`;

// ---------- Timeline, list, avatars, gallery ----------
const timeline = `<ol class="timeline">
<li class="done"><span class="dot">${ic('check-lg')}</span><div class="t">Request received</div><div class="d">10 Oct, 4:12 pm</div></li>
<li class="done"><span class="dot">${ic('check-lg')}</span><div class="t">Visit scheduled</div><div class="d">16 Oct, 10:00 am · Field officer: R. Kumar</div></li>
<li class="current" aria-current="step"><span class="dot">${ic('dash-lg')}</span><div class="t">Report being prepared</div><div class="d">Photos uploaded · notes in review</div></li>
<li class="todo"><span class="dot"></span><div class="t">Report sent</div><div class="d">You will get an email and an app notification</div></li></ol>`;
const listRow = (icon, title, sub, badge, cls) => `<li><a class="list-item" href="#"><span class="thumb">${ic(icon)}</span><span class="body"><span class="title">${title}</span><span class="sub">${sub}</span></span><span class="trail"><span class="badge sm ${cls}">${badge}</span></span>${ic('chevron-right', 'ic chev')}</a></li>`;
const lst = `<ul class="list framed">${listRow('geo-alt-fill', 'Plot 118', 'Shamshabad · Plot · 240 sq yd', 'Boundary change', 'b-alert')}${listRow('house-door', 'Green Meadows Villa 7', 'Kompally · House', 'Report ready', 'b-success')}${listRow('building', 'Flat 402, Lake View', 'Gachibowli · Flat', 'Under review', 'b-progress')}</ul>`;
const avatars = `<div class="stack" style="gap: 16px">
<div class="row"><span class="avatar lg">SC</span><span class="avatar">RK</span><span class="avatar tint">AP</span><span class="avatar neutral">${ic('person')}</span></div>
<div class="row" style="gap: 12px"><span class="avatar">RK</span><span><b class="row-title" style="display:block">R. Kumar</b><span class="caption">Field officer · Shamshabad zone</span></span></div>
<div class="avatar-stack" role="img" aria-label="3 people follow this property"><span class="avatar">SC</span><span class="avatar tint">AP</span><span class="avatar neutral">+1</span></div></div>`;
const gallery = `<div class="gallery">${['North boundary', 'East gate', 'Corner marker', 'Road access', 'South wall', 'Survey stone', 'Drainage', 'Overview']
  .map((p) => `<button class="photo" type="button" aria-label="Open photo: ${p}">${ic('image')}${p}</button>`).join('')}</div><p class="caption" style="margin-top: 8px">Placeholders for visit photos · 16 Oct 2026</p>`;

const faqs = [
  ['What is in a visit report?', "Sample answer: the photos taken on the visit, the field officer's notes and anything that looks different from the last visit."],
  ['How do I change a visit date?', 'Sample answer: open the request, choose Reschedule and pick a new date. You will see the new date in the timeline.'],
  ['Who can see my property details?', 'Sample answer: you, the people you invite and the Land Gasti team assigned to your property.'],
  ['What happens when an alert is raised?', 'Sample answer: you get an email and an app notification with photos of what was found, and the request shows the alert at the top.'],
];
const acc = `<div class="accordion">${faqs.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${q}${ic('chevron-down')}</summary><p>${a}</p></details>`).join('')}</div><p class="caption" style="margin-top: 12px">Sample content. Replace with answers from the Land Gasti team before use.</p>`;

const body = [
  section('Data table', 'Sorting, paging and row selection. Select a column header to sort; select it again to reverse. The sort state is announced with aria-sort. Selecting rows shows the bulk-action bar.',
    card('Visit requests', table, 'Header buttons sort; arrows show direction. Five rows per page here (10–25 in products). Row height 44px minimum. Selected rows get the selected fill (pressed rows the pressed fill); the header checkbox selects the page and shows a dash when only some are selected. On phones, use the list pattern below instead of a scrolling table.', { wide: true })),
  section('Charts and numbers', 'Chart colours are chart-1 to chart-5, validated for colour-blind separation in light and dark. Values and labels use text colours, never the series colour. Red is never a series colour.',
    `${kpis}<div class="pv-grid chart-grid">${card('Column chart', colChart, 'One series in chart-1. 4px rounded tops on a zero baseline, light grid, labels only on the latest values. Hover or focus a bar for the exact number. Every chart has a table view.')}${card('Donut', donut, 'Up to 4 slices in the fixed order chart-1, 2, 3, 4, separated by a 2px surface gap. The legend carries names and values, so colour is never the only cue. More than 5 categories: use a bar chart.')}</div>`),
  section('Calendar', 'Week, month and list views of scheduled visits, reports and alerts. Each event has an icon and a word as well as a colour.',
    card('Visit calendar', cal, 'Today is a filled indigo circle. Out-of-month days are muted. The arrows move by week or month; Today returns to the current date. On phones, default to the List view; a seven-column month is too narrow for event text.', { wide: true })),
  section('Lists, people and media', 'The building blocks of detail pages.', `<div class="pv-grid">${[
    card('Status timeline', timeline, "Done steps in success green with a check, the current step with an indigo ring, upcoming steps muted. Use for one request's progress."),
    card('List items', lst, '72px rows with a 52px thumbnail, title, one line of detail and a status badge. The whole row is the link.', { cls: 'span2' }),
    card('Avatars', avatars, 'Initials on indigo, tint or neutral; 40px default, 56px large. Overlap for groups and show "+n" past three.'),
    card('Photo gallery', gallery, '4:3 tiles with 12px corners (radius.md), 4 across on desktop and 2 on phones. Each tile opens a full-screen viewer with swipe.', { cls: 'span2' }),
  ].join('')}</div>`),
  section('FAQs (accordion)', 'Native details and summary, so it works with the keyboard and screen readers without script.',
    card('Accordion', acc, "Each row is at least 56px tall. The chevron turns and goes indigo when open. Several can be open at once. Don't hide content people need to finish a task.", { wide: true })),
].join('');

export default { file: 'data.html', title: 'Data display', intro: 'Tables, charts, the calendar, timelines, lists and FAQs, using sample data in Land Gasti colours.', body };
