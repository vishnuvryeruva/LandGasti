import { ic } from '../lib.mjs';

const LOGO = '<img class="logo-light" src="../assets/logos/land-gasti-logo-horizontal.svg" alt="Land Gasti" style="height:30px"><img class="logo-dark" src="../assets/logos/land-gasti-logo-horizontal-dark.svg" alt="Land Gasti" style="height:30px">';
const status = () => '<div class="statusbar"><span>9:41</span><span class="notch"></span><span>5G ▮</span></div>';
const tabbar = (screen, active, badge) => {
  const tabs = [['house-door', 'Home'], ['buildings', 'Properties'], ['clipboard-check', 'Requests'], ['file-earmark-text', 'Reports'], ['person-circle', 'Account']];
  return `<nav class="tabbar" aria-label="Main (${screen}, light)">${tabs.map(([icn, l]) =>
    `<a href="#"${l === active ? ' aria-current="page"' : ''}><span class="pill">${ic(icn)}</span>${l}${badge && l === 'Requests' ? `<span class="count" aria-label="${badge} new">${badge}</span>` : ''}</a>`).join('')}</nav>`;
};
const appbar = (title, { back = false, actions = '' } = {}) =>
  `<div class="appbar">${back ? `<button class="icon-btn" aria-label="Back">${ic('chevron-left')}</button>` : ''}<h3>${title}</h3>${actions}</div>`;
const li = (t, s, badge, cls, icn = 'border-outer') =>
  `<a class="list-item" href="#"><span class="thumb">${ic(icn)}</span><span class="body"><span class="title">${t}</span><span class="sub">${s}</span></span><span class="trail"><span class="badge sm ${cls}">${badge}</span></span>${ic('chevron-right', 'ic chev')}</a>`;
const visitRow = (when, where) => `<div class="row" style="gap: 12px"><span class="thumb sm">${ic('calendar3')}</span><div style="flex:1"><b class="row-title">${when}</b><div class="caption">${where}</div></div><span class="badge sm b-neutral">Scheduled</span></div>`;

const screens = [
  ['home', 'Home: app bar, brand card, tab bar', 'Main navigation is the bottom tab bar with five destinations (Apple: three to five tabs). The indigo card is the brand moment; the only red is the alert badge.',
    status() + `<div class="appbar large"><div class="tools"><span style="padding-left: 12px">${LOGO}</span><span><button class="icon-btn" aria-label="Menu">${ic('list')}</button><button class="icon-btn notif-btn" aria-label="Notifications, 3 new">${ic('bell')}<span class="count">3</span></button></span></div><h3>Good evening, Ravi</h3></div>
<div class="scroll"><div class="pad stack" style="gap: 16px">
<div class="m-hero"><b>3 properties monitored</b><span class="small">Next visit Thu, 22 Oct</span><div class="m-stats"><div><div class="v">6</div><div class="l">Visits this year</div></div><div><div class="v">48</div><div class="l">Photos</div></div><div><div class="v">1</div><div class="l">Alert</div></div></div></div>
<div class="alert error compact">${ic('exclamation-triangle-fill')}<div><b>Boundary change · Plot 118</b>Corner marker missing on the north side.</div></div>
<h4 class="m-subhead">Upcoming visits</h4>
<div class="m-card stack" style="gap: 12px">${visitRow('Thu, 22 Oct · 10:00', 'Plot 118, Shadnagar')}${visitRow('Mon, 26 Oct · 11:30', 'Villa 7, Kompally')}</div>
</div></div>` + tabbar('Home', 'Home', 2)],

  ['list', 'Properties: search, filters, pull-to-refresh, swipe actions, floating action button', 'Pull down to refresh (spinner in a raised circle). Swipe a row left to reveal actions; the same actions are also in the row\'s menu, because swipes are invisible to some users. One red floating action button per screen at most, above the tab bar.',
    status() + appbar('Properties') + `
<div class="pad" style="padding-bottom: 12px"><div class="searchbar">${ic('search')}Search properties</div></div>
<div class="pad row chip-row"><button class="chip filter" aria-pressed="true">All</button><button class="chip filter" aria-pressed="false">Plots</button><button class="chip filter" aria-pressed="false">Houses</button><button class="chip filter" aria-pressed="false">Alerts</button></div>
<div class="scroll"><div class="ptr"><span class="ring"><span class="spinner"></span></span>Refreshing…</div>
<ul class="list" style="border-top:1px solid var(--lg-border)">
<li>${li('Plot 118', 'Shadnagar, Rangareddy', 'Alert', 'b-alert')}</li>
<li class="swipe"><div class="actions"><button class="a1">${ic('calendar3')}Visit</button><button class="a2">${ic('trash3')}Remove</button></div><div class="front">${li('Villa 7', 'Kompally, Medchal-Malkajgiri', 'Scheduled', 'b-neutral', 'house-door')}</div></li>
<li>${li('Flat 304', 'Gachibowli, Hyderabad', 'Report ready', 'b-success', 'building')}</li>
<li>${li('Plot 42', 'Adibatla, Rangareddy', 'Under review', 'b-progress')}</li>
</ul></div>
<button class="fab" aria-label="Add property">${ic('plus-lg')}</button>` + tabbar('Properties', 'Properties', 2)],

  ['search', 'Search with suggestions', 'Recent searches first, then matching places as you type, with the typed part in bold. Each row is a 44pt target.',
    status() + `<div class="appbar"><button class="icon-btn" aria-label="Back">${ic('chevron-left')}</button><div class="searchbar active" style="flex:1;margin-right: 8px">${ic('search')}<span>sha</span><span class="caret"></span><span style="flex:1"></span>${ic('x-lg')}</div></div>
<div class="scroll"><div class="suggest"><h3>Places</h3>
<div class="option">${ic('geo-alt-fill')}<span><mark>Sha</mark>dnagar, Rangareddy</span></div><div class="option">${ic('geo-alt-fill')}<span><mark>Sha</mark>mshabad, Rangareddy</span></div><div class="option">${ic('geo-alt-fill')}<span>Ghat<mark>sha</mark>la Venture, Medchal</span></div></div>
<div class="suggest"><h3>Your properties</h3><div class="option">${ic('border-outer')}<span>Plot 118, <mark>Sha</mark>dnagar</span></div></div>
<div class="suggest" style="border-bottom:0"><h3>Recent</h3><div class="option">${ic('clock-history')}<span>Kompally villas</span></div><div class="option">${ic('clock-history')}<span>Visit reports October</span></div></div></div>`],

  ['detail', 'Request detail: status timeline and snackbar', 'The timeline is the Land Gasti-specific pattern: done steps in success green with a check, the current step ringed, upcoming steps muted. Snackbar: one at a time, above the bottom bar, with one action.',
    status() + appbar('Request LG-2049', { back: true, actions: `<button class="icon-btn" aria-label="More">${ic('three-dots-vertical')}</button>` }) + `
<div class="scroll"><div class="m-section" style="padding-top: 4px"><div class="row" style="justify-content:space-between"><div><b class="row-title" style="font-size: 18px">Plot 118</b><div class="caption">Shadnagar, Rangareddy</div></div><span class="badge sm b-progress">Under review</span></div></div>
<div class="m-section" style="padding-top: 0"><h4 class="m-subhead">Progress</h4><ol class="timeline">
<li class="done"><span class="dot">${ic('check-lg')}</span><div class="t">Request received</div><div class="d">Mon, 12 Oct · 09:14</div></li>
<li class="done"><span class="dot">${ic('check-lg')}</span><div class="t">Visit done</div><div class="d">Fri, 16 Oct · 32 photos, 2 videos</div></li>
<li class="current" aria-current="step"><span class="dot">3</span><div class="t">Report under review</div><div class="d">We will notify you when it is ready</div></li>
<li class="todo"><span class="dot">4</span><div class="t">Report ready</div></li></ol></div></div>
<div class="m-toast"><div class="toast">${ic('check-circle-fill')}<span class="msg">Visit date changed to 22 Oct</span><button class="act">UNDO</button></div></div>
<div class="bottom-action"><button class="btn btn-primary">Call Support</button></div>`],

  ['form', 'New request: multi-step form on mobile', '"Step 3 of 5" with a progress bar replaces the five-label stepper on narrow screens. Selects open the system picker; multi-select opens a full-screen list. The primary action is pinned to the bottom.',
    status() + appbar('New request', { back: true }) + `
<div class="pad" style="padding-bottom: 12px"><div class="row" style="justify-content:space-between;font-size: 13px"><span class="row-title" style="font-size: 13px">Step 3 of 5 · Services</span><span class="caption">60%</span></div><div class="progress" role="progressbar" aria-label="Step 3 of 5" aria-valuenow="3" aria-valuemin="1" aria-valuemax="5" style="margin-top: 8px"><span style="width:60%"></span></div></div>
<div class="scroll"><div class="pad stack" style="gap: 20px;padding-top: 4px">
<div class="field"><span class="label">Property type</span><div class="segmented full" role="radiogroup" aria-label="Property type"><label><input type="radio" name="mt" checked><span>Plot</span></label><label><input type="radio" name="mt"><span>House</span></label><label><input type="radio" name="mt"><span>Flat</span></label></div></div>
<div class="field"><span class="label" id="mf-d">District</span><button class="select-btn" aria-haspopup="listbox" aria-labelledby="mf-d mf-dv"><span id="mf-dv">Rangareddy</span>${ic('chevron-down')}</button></div>
<div class="field"><span class="label" id="mf-s">Services</span><button class="select-btn" aria-labelledby="mf-s mf-sv"><span id="mf-sv">Photos, Boundary check</span>${ic('chevron-right')}</button></div>
<div class="field"><span class="label" id="mf-p">Preferred date</span><button class="select-btn" aria-labelledby="mf-p mf-pv"><span id="mf-pv">Thu, 22 Oct 2026</span>${ic('calendar3')}</button></div>
<label class="switch-row" style="border-bottom:0"><span>Notify me by SMS</span><input type="checkbox" role="switch" class="switch" checked></label>
</div></div><div class="bottom-action"><button class="btn btn-primary">Continue</button></div>`],

  ['picker', 'Multi-select: full-screen list', 'On phones, choosing several items happens on its own screen: checkboxes on 56pt rows, a count in the title and Done to confirm.',
    status() + `<div class="appbar"><button class="icon-btn" aria-label="Close">${ic('x-lg')}</button><h3>Services (2)</h3><button class="btn btn-ghost btn-sm done-btn">Done</button></div>
<div class="pad" style="padding-bottom: 12px"><div class="searchbar">${ic('search')}Search services</div></div>
<div class="scroll picker-list">${[['Photos', 'Photos from every visit', true], ['Videos', 'Walk-around of the boundary', false], ['Boundary check', 'Corner markers and fencing', true], ['Encroachment check', 'Neighbouring construction', false], ['Legal document check', 'Encumbrance and tax receipts', false], ['Tax receipt check', 'Annual property tax', false]]
      .map(([t, s, c]) => `<label class="check-row"><input type="checkbox" class="cb"${c ? ' checked' : ''}><span style="flex:1">${t}<span class="sub">${s}</span></span></label>`).join('')}</div>`],

  ['sheet', 'Bottom sheet over a scrim', 'Replaces dropdown and overflow menus on phones. Grab handle, title, 52pt rows, destructive item last. Tapping the scrim or swiping down closes it.',
    status() + appbar('Plot 118', { back: true }) + `<div class="scroll"><div class="m-section"><div class="m-card" style="height:120px"></div><div class="m-card" style="height:80px;margin-top: 12px"></div></div>
<div class="sheet-wrap"><div class="sheet" role="dialog" aria-label="Property actions"><div class="grab"></div><h4 class="m-subhead" style="padding: 4px 20px 8px">Plot 118, Shadnagar</h4>
<a class="menu-item" href="#">${ic('calendar3')}Request a visit</a><a class="menu-item" href="#">${ic('download')}Download latest report</a><a class="menu-item" href="#">${ic('share')}Share with family</a><a class="menu-item" href="#">${ic('pencil')}Edit details</a><div class="menu-sep"></div><a class="menu-item danger" href="#">${ic('trash3')}Remove property</a></div></div></div>`],

  ['drawer', 'Side drawer with sub-menus', 'For secondary destinations only (settings, help, documents); main navigation stays in the tab bar. Sub-menus expand in place.',
    status() + `<div class="scroll"><div class="drawer-wrap"><nav class="drawer" aria-label="More (light)">
<div class="who"><span class="avatar lg">RK</span><div><b class="row-title">Ravi Kumar</b><span class="caption" style="display:block">+91 98480 xxxxx</span></div></div>
<a class="side-item" href="#">${ic('file-earmark-text')}Documents</a>
<button class="side-item" aria-expanded="true" aria-controls="dr-set">${ic('gear')}Settings ${ic('chevron-right', 'ic chev')}</button>
<div class="side-sub" id="dr-set"><a class="side-item" href="#" aria-current="page">Notifications</a><a class="side-item" href="#">Language</a><a class="side-item" href="#">Appearance</a></div>
<a class="side-item" href="#">${ic('question-circle')}Help and FAQs</a><a class="side-item" href="#">${ic('telephone')}Contact us</a>
<div style="margin-top: auto"><a class="side-item" href="#">${ic('box-arrow-right')}Sign out</a></div></nav></div></div>`],

  ['empty', 'Loading skeleton and empty state', 'Skeletons mirror the layout while data loads (no spinners for whole screens). Empty states explain what will appear and give one next step.',
    status() + appbar('Reports') + `<div class="scroll"><div class="pad stack" style="gap: 12px" aria-busy="true">
${[['70%', '45%'], ['60%', '35%']].map(([a, b]) => `<div class="m-card row" style="gap: 12px"><span class="skel skel-thumb"></span><div style="flex:1" class="stack"><span class="skel" style="height:12px;width:${a}"></span><span class="skel" style="height:10px;width:${b}"></span></div></div>`).join('')}
<div class="empty"><span class="art">${ic('file-earmark-text')}</span><b class="row-title" style="font-size: 18px">No reports yet</b><span class="small muted">Your first report appears here after the first visit.</span><button class="btn btn-secondary btn-sm">Request a Visit</button></div>
</div></div>` + tabbar('Reports', 'Reports', 2)],
];

const body = `<div class="phones">${screens.map(([key, title, desc, inner]) =>
  `<section class="phone-pair"><h2>${title}</h2><p>${desc}</p><div class="phone-row">` +
  `<figure class="phone" aria-label="${title}, light theme"><div class="screen lg-light" id="ph-${key}">${inner}</div></figure>` +
  `<figure class="phone" aria-label="${title}, dark theme"><div class="screen lg-dark" data-mirror="ph-${key}"></div></figure>` +
  '</div></section>').join('')}</div>`;

export default { file: 'mobile.html', title: 'Mobile app', intro: 'iOS and Android screens in light and dark. Built with SwiftUI and Jetpack Compose from the same tokens; these mock-ups show layout, colour and states.', body };
