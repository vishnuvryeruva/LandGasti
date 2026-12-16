import { ic, section } from '../lib.mjs';

const logo = (alt = 'Land Gasti', style = '') =>
  `<img class="logo-light" src="../assets/logos/land-gasti-logo-horizontal.svg" alt="${alt}"${style}><img class="logo-dark" src="../assets/logos/land-gasti-logo-horizontal-dark.svg" alt="${alt}"${style}>`;

// Website navigation uses the W3C disclosure pattern (buttons with aria-expanded, plain links inside), not role="menu".
const header = `<p class="desktop-note small muted">The desktop header needs a wider screen. Below 992px the site uses the menu shown in the next section.</p>
<div class="desktop-specimen">
<header class="site-header">
  <a class="logo" href="#">${logo('Land Gasti home')}</a>
  <nav class="site-nav" aria-label="Main (website header)">
    <a href="#" aria-current="page">Home</a>
    <a href="#">About</a>
    <div class="popover"><button type="button" data-popup data-focus="no" aria-expanded="true" aria-controls="svc-menu">Services ${ic('chevron-down')}</button>
      <div class="menu nav-panel" id="svc-menu">
        <ul class="plain">
          <li><a class="menu-item mega-item" href="#">${ic('border-outer')}<span>Plots in Ventures<small>Monitoring for venture plots</small></span></a></li>
          <li><a class="menu-item mega-item" href="#">${ic('house-door')}<span>Houses and Villas<small>Rental and vacant homes</small></span></a></li>
          <li class="submenu-wrap"><button type="button" class="menu-item mega-item" data-subnav aria-expanded="true" aria-controls="svc-commercial">${ic('buildings')}<span>Commercial<small>Shops, offices, warehouses</small></span>${ic('chevron-right', 'ic chev')}</button>
            <ul class="menu plain" id="svc-commercial" aria-label="Commercial"><li><a class="menu-item" href="#">Shops</a></li><li><a class="menu-item" href="#">Offices</a></li><li><a class="menu-item" href="#">Warehouses</a></li></ul></li>
        </ul>
        <div class="menu-sep"></div>
        <a class="menu-item" href="#">All services ${ic('arrow-right', 'ic chev')}</a>
      </div></div>
    <a href="#">Pricing</a>
    <a href="#">Contact</a>
  </nav>
  <a class="btn btn-primary" href="#">Enquire</a>
</header></div>`;

const mobileMenu = `<div class="row" style="align-items:flex-start;gap: 24px">
<div class="pv-card mobile-menu-card">
  <div class="site-header compact"><a class="logo" href="#">${logo('Land Gasti', ' style="height:36px"')}</a><span style="flex:1"></span><button class="icon-btn" aria-label="Close menu">${ic('x-lg')}</button></div>
  <nav aria-label="Main (mobile menu)" style="padding: 8px 8px 16px">
    <a class="side-item" href="#" aria-current="page">Home</a><a class="side-item" href="#">About</a>
    <button class="side-item" aria-expanded="true" aria-controls="mm-svc">Services ${ic('chevron-right', 'ic chev')}</button>
    <div class="side-sub" id="mm-svc"><a class="side-item" href="#">Plots in Ventures</a><a class="side-item" href="#">Houses and Villas</a><a class="side-item" href="#">Commercial</a></div>
    <a class="side-item" href="#">Pricing</a><a class="side-item" href="#">Contact</a>
    <div style="padding: 16px 12px 0"><a class="btn btn-primary" href="#" style="width:100%">Enquire</a></div>
  </nav></div>
<div class="small" style="max-width:420px"><p><b style="color:var(--lg-heading)">Website on phones:</b> the menu button opens a full-screen menu. Sub-menus expand in place (accordion); they never fly out sideways on a phone.</p><p>In the mobile apps, main navigation is the bottom tab bar instead (see Mobile app).</p></div></div>`;

const crumbsTabs = `<div class="pv-card stack" style="gap: 20px">
<nav aria-label="Breadcrumb (website)"><ol class="breadcrumb"><li><a href="#">Home</a></li><li><a href="#">My properties</a></li><li><a href="#">Plot 118, Shadnagar</a></li><li><span aria-current="page">Visit report, 12 Oct 2026</span></li></ol></nav>
<div><div class="tabs" role="tablist" aria-label="Property"><button class="tab" role="tab" aria-selected="true" aria-controls="tp1" id="t1">Overview</button><button class="tab" role="tab" aria-selected="false" aria-controls="tp2" id="t2" tabindex="-1">Visits <span class="count">2</span></button><button class="tab" role="tab" aria-selected="false" aria-controls="tp3" id="t3" tabindex="-1">Documents</button><button class="tab" role="tab" aria-selected="false" aria-controls="tp4" id="t4" tabindex="-1">Photos</button></div>
<div class="tabpanel" role="tabpanel" id="tp1" aria-labelledby="t1">Plot 118 · 200 sq yd · Shadnagar, Rangareddy. Last visit 12 Oct 2026.</div>
<div class="tabpanel" role="tabpanel" id="tp2" aria-labelledby="t2" hidden>2 visits scheduled this month.</div>
<div class="tabpanel" role="tabpanel" id="tp3" aria-labelledby="t3" hidden>Sale deed, encumbrance certificate, tax receipt.</div>
<div class="tabpanel" role="tabpanel" id="tp4" aria-labelledby="t4" hidden>48 photos from 6 visits.</div></div></div>`;

// Action menus (one item's actions) do use the menu pattern.
const overflow = `<div class="row" style="align-items:flex-start;gap: 40px;padding-bottom: 20px">
<div class="popover"><button class="btn btn-secondary btn-sm" data-popup aria-haspopup="menu" aria-expanded="true" aria-controls="ov-menu">Actions ${ic('chevron-down')}</button>
<div class="menu inline" id="ov-menu" role="menu" aria-label="Actions" style="width:260px">
<div class="menu-group" role="presentation">Visit</div>
<a class="menu-item" role="menuitem" href="#">${ic('calendar3')}Reschedule visit</a>
<a class="menu-item" role="menuitem" href="#">${ic('download')}Download report <span class="kbd">PDF</span></a>
<a class="menu-item" role="menuitem" href="#">${ic('share')}Share with family</a>
<div class="menu-sep" role="separator"></div>
<a class="menu-item danger" role="menuitem" href="#">${ic('trash3')}Remove property</a></div></div>
<p class="small" style="max-width:420px">Overflow and action menus: 44px rows, icons on the left, a muted group label, separators between groups. Destructive items use error text and always ask to confirm. Arrow keys, Home, End and typing a letter move between items. On phones, the same actions open in a bottom sheet.</p></div>`;

const sideItem = (icon, label, extra = '') => `<a class="side-item" href="#"${extra}>${ic(icon)}<span class="label-text">${label}</span></a>`;
const side = `<div class="app-shell" data-shell>
<aside class="sidebar" aria-label="Owner portal">
  <a class="logo" href="#"><span class="logo-full">${logo()}</span><img class="logo-mark" src="../assets/logos/land-gasti-symbol.svg" alt="Land Gasti"></a>
  ${sideItem('grid', 'Dashboard')}
  <button class="side-item" aria-expanded="true" aria-controls="sb-props">${ic('buildings')}<span class="label-text">My properties</span>${ic('chevron-right', 'ic chev')}</button>
  <div class="side-sub" id="sb-props"><a class="side-item" href="#" aria-current="page"><span class="label-text">Plot 118, Shadnagar</span></a><a class="side-item" href="#"><span class="label-text">Villa 7, Kompally</span></a><a class="side-item" href="#"><span class="label-text">Flat 304, Gachibowli</span></a></div>
  <a class="side-item" href="#">${ic('clipboard-check')}<span class="label-text">Requests</span><span class="count">2</span></a>
  <button class="side-item" aria-expanded="false" aria-controls="sb-rep">${ic('file-earmark-text')}<span class="label-text">Reports</span>${ic('chevron-right', 'ic chev')}</button>
  <div class="side-sub" id="sb-rep" hidden><a class="side-item" href="#"><span class="label-text">Visit reports</span></a><a class="side-item" href="#"><span class="label-text">Monthly summaries</span></a></div>
  ${sideItem('calendar3', 'Calendar')}
  <div class="side-group-title">Account</div>
  ${sideItem('gear', 'Settings')}${sideItem('question-circle', 'Help')}
  <div class="side-foot"><span class="avatar">RK</span><div class="small label-text"><b style="color:var(--lg-heading);display:block">Ravi Kumar</b><span class="caption">Owner</span></div><button class="icon-btn" aria-label="Sign out">${ic('box-arrow-right')}</button></div>
</aside>
<div class="app-main">
  <div class="app-topbar"><button class="icon-btn" type="button" data-collapse aria-pressed="false" aria-label="Collapse sidebar">${ic('list')}</button><nav aria-label="Breadcrumb (portal)"><ol class="breadcrumb"><li><a href="#">My properties</a></li><li><span aria-current="page">Plot 118, Shadnagar</span></li></ol></nav><span style="flex:1"></span><div class="input-icon topbar-search">${ic('search')}<input class="input" placeholder="Search" aria-label="Search"></div><button class="icon-btn notif-btn" aria-label="Notifications, 3 new">${ic('bell')}<span class="count">3</span></button></div>
  <div class="app-content"><h3 style="font-size: 22px">Plot 118, Shadnagar</h3>
  <div class="alert error">${ic('exclamation-triangle-fill')}<div><b>Boundary change found</b>A corner marker is missing on the north side. Photos are in the 12 Oct report.</div></div>
  <div class="kpis"><div class="kpi"><div class="v">6</div><div class="l">Visits this year</div></div><div class="kpi"><div class="v">48</div><div class="l">Photos</div></div><div class="kpi"><div class="v">22 Oct</div><div class="l">Next visit</div></div></div></div>
</div></div>`;

const footer = `<footer class="site-footer"><div class="footer-cols">
<div><img src="../assets/logos/land-gasti-logo-reversed.svg" alt="Land Gasti" style="height:44px;margin-bottom: 12px"><p>Property monitoring and security for plot owners, homeowners, landlords, NRIs and investors.</p></div>
<div><h3>Services</h3><a href="#">Plots in Ventures</a><a href="#">Houses and Villas</a><a href="#">Commercial</a></div>
<div><h3>Company</h3><a href="#">About</a><a href="#">Pricing</a><a href="#">FAQs</a></div>
<div><h3>Contact</h3><a href="#">${ic('telephone')} Call us</a><a href="#">${ic('envelope')} Email us</a><a href="#">${ic('geo-alt-fill')} Hyderabad</a></div>
</div><div class="footer-bottom"><span>Copyright © 2026 Land Gasti. All rights reserved.</span><span><a href="#" style="display:inline">Privacy</a> · <a href="#" style="display:inline">Terms</a></span></div></footer>
<p class="caption" style="margin-top: 12px">Footer on the Midnight Indigo band in both themes, with the reversed logo and white focus rings.</p>`;

const body = [
  section('Website header with dropdown and submenu', 'Logo, main links, a Services dropdown with a nested submenu, and the single red call to action. The active page gets the 2px crimson underline from landgasti.com. Dropdowns are disclosure buttons with plain links inside (the W3C pattern for site navigation); they open on click, not hover only, and close with Escape.', header),
  section('Website menu on phones', 'Full-screen menu with sub-menus expanding in place.', mobileMenu),
  section('Breadcrumbs and tabs', 'Breadcrumbs show where you are in the portal. Tabs switch views of the same item; arrow keys move between tabs.', crumbsTabs),
  section('Overflow and action menus', 'For actions on one item.', overflow),
  section('Owner portal: sidebar with side sub-menus', 'Desktop and tablet layout. Groups expand in place; the current page has a tint fill and primary text. The button at the top left collapses the sidebar to 72px icons, with the name shown on hover or focus. On phones, the same items move to the bottom tab bar and the drawer.', side),
  section('Footer', 'Website footer.', footer),
].join('');

export default { file: 'navigation.html', title: 'Navigation', intro: 'Website and owner-portal navigation: header, dropdowns and submenus, mobile menu, breadcrumbs, tabs, menus, sidebar and footer.', body };
