import { ic, card } from '../lib.mjs';

const toasts = `<div class="stack">
<div class="toast">${ic('check-circle-fill')}<span class="msg">Request saved. We will confirm the visit date.</span><button class="x" aria-label="Dismiss">${ic('x-lg')}</button></div>
<div class="toast">${ic('check-circle-fill')}<span class="msg">Photo removed.</span><button class="act">UNDO</button></div>
<div class="toast">${ic('exclamation-triangle-fill')}<span class="msg">Upload failed. Check your connection.</span><button class="act">RETRY</button><button class="x" aria-label="Dismiss">${ic('x-lg')}</button></div>
<div class="row" style="gap: 8px"><button class="btn btn-secondary btn-sm" data-toast="saved">Show success</button><button class="btn btn-secondary btn-sm" data-toast="deleted">Show with Undo</button><button class="btn btn-secondary btn-sm" data-toast="error">Show error</button></div></div>`;

const alerts = `<div class="stack">
<div class="alert info">${ic('info-circle-fill')}<div><b>Visit scheduled</b>Thu, 22 Oct at 10:00. We will call 30 minutes before.</div></div>
<div class="alert success">${ic('check-circle-fill')}<div><b>Report ready</b>Your 16 Oct visit report has 32 photos.</div></div>
<div class="alert warning">${ic('exclamation-triangle-fill')}<div><b>Visit overdue</b>The 12 Oct visit to Survey No. 233 hasn't happened yet. <a href="#">Reschedule</a></div></div>
<div class="alert error">${ic('exclamation-triangle-fill')}<div><b>Boundary change found</b>A corner marker is missing on the north side. <a href="#">View photos</a></div></div>
<div class="alert neutral">${ic('info-circle-fill')}<div><b>Maintenance tonight</b>The app may be slow from 11pm to midnight.</div></div></div>`;

const dialogs = `<div class="dialog-stage"><div class="dialog static" role="dialog" aria-modal="true" aria-labelledby="dlg-t">
<h3 id="dlg-t">Remove Plot 118?</h3><p class="small">Monitoring stops and the next visit is cancelled. Reports already sent stay in your email.</p>
<div class="actions"><button class="btn btn-secondary btn-sm">Keep Property</button><button class="btn btn-indigo btn-sm">Remove Property</button></div></div></div>
<div class="row" style="margin-top: 12px"><button class="btn btn-secondary btn-sm" data-dialog="demo-dialog">Open a real dialog</button></div>
<dialog class="dialog" id="demo-dialog" aria-labelledby="dd-t"><h3 id="dd-t">Reschedule visit?</h3><p class="small">Choose a new date in the next step. Your field officer will be told.</p>
<div class="actions"><button class="btn btn-secondary btn-sm" data-close>Cancel</button><button class="btn btn-primary btn-sm" data-close>Continue</button></div></dialog>`;

const progress = `<div class="stack" style="gap: 20px">
<div><div class="row" style="justify-content:space-between;font-size: 14px"><span class="row-title">Uploading 3 photos</span><span class="caption">2 of 3</span></div>
<div class="progress" role="progressbar" aria-valuenow="66" aria-valuemin="0" aria-valuemax="100" aria-label="Upload progress" style="margin-top: 8px"><span style="width:66%"></span></div></div>
<div class="row"><span class="spinner" role="status" aria-label="Loading"></span><span class="small">Loading your properties…</span></div>
<button class="btn btn-primary" disabled><span class="spinner sm"></span>Sending</button></div>`;

const skelRow = (a, b) => `<div class="row" style="gap: 12px"><span class="skel skel-thumb"></span><div class="stack" style="flex:1;gap: 8px"><span class="skel" style="height:14px;width:${a}"></span><span class="skel" style="height:12px;width:${b}"></span></div></div>`;
const skeleton = `<div class="stack" role="status" aria-busy="true" aria-label="Loading">${skelRow('70%', '40%')}${skelRow('55%', '30%')}<span class="skel" style="height:120px;border-radius: 12px"></span></div>`;

const empty = `<div class="empty"><span class="art">${ic('buildings')}</span><b class="row-title" style="font-size: 18px">No properties yet</b><span class="small muted" style="max-width:320px">Add your plot, house or flat and we will start monitoring it.</span><button class="btn btn-primary btn-sm">Add Property</button></div>
<div class="empty" style="border-top:1px solid var(--lg-border)"><span class="art">${ic('search')}</span><b class="row-title">No results for "Shamirpet"</b><span class="small muted">Check the spelling or search by mandal.</span></div>`;

const tip = `<div style="padding-top: 48px"><span class="tooltip-demo"><button class="icon-btn outlined" aria-label="Download" aria-describedby="tt1">${ic('download')}</button><span class="tooltip" role="tooltip" id="tt1">Download report (PDF)</span></span></div>`;

const body = `<div class="pv-grid">${[
  card('Toasts and snackbars', toasts, 'Inverse surface (dark bar in light mode, light bar in dark mode). One at a time, bottom centre, 6 seconds; the timer pauses on hover or focus. A toast that closes on its own is a time limit (WCAG 2.2.1), so its content must also be available elsewhere; errors stay until dismissed. At most one action. Announced with role=status.'),
  card('Inline alerts', alerts, 'For messages that must stay on the page: info (indigo), success (teal-green), warning (amber), error (red) and neutral. A 4px edge, an icon and a bold title, so meaning never relies on colour alone.'),
  card('Dialog and confirmation', dialogs, 'Scrim behind, surface-raised, 12px corners (radius.md), focus moves into the dialog and returns on close. Destructive confirmations name the action ("Remove Property") and use the indigo button, not red.'),
  card('Progress and spinners', progress, 'Determinate bar when progress is known; spinner only for short waits. Buttons show a spinner and stay disabled while sending.'),
  card('Loading skeleton', skeleton, 'Mirror the real layout while loading. The shimmer stops when reduced motion is on.'),
  card('Empty states', empty, 'Say what will appear and offer one next step.'),
  card('Tooltip (web only)', tip, 'Short labels for icon buttons on desktop. Shows on hover and keyboard focus, hides on Escape. Never the only way to find information; phones have no hover, so icon buttons there need visible labels or an accessible name.'),
].join('')}</div>`;

export default { file: 'feedback.html', title: 'Feedback', intro: 'How the products talk back: toasts, alerts, dialogs, progress, loading, empty states and tooltips.', body };
