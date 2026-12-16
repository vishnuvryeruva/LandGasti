import { ic, card, attrJson } from '../lib.mjs';

const districts = ['Hyderabad', 'Rangareddy', 'Medchal-Malkajgiri', 'Sangareddy', 'Yadadri Bhuvanagiri', 'Vikarabad', 'Mahabubnagar'];
const places = ['Kukatpally, Hyderabad', 'Kompally, Medchal-Malkajgiri', 'Shadnagar, Rangareddy', 'Shamshabad, Rangareddy', 'Gachibowli, Hyderabad', 'Patancheru, Sangareddy', 'Bhongir, Yadadri Bhuvanagiri', 'Kollur, Sangareddy', 'Adibatla, Rangareddy', 'Ghatkesar, Medchal-Malkajgiri'];

const options = (list, selected) => list.map((d) =>
  `<li role="option" class="option" tabindex="-1" aria-selected="${selected.includes(d)}" data-value="${d}">${d}${ic('check-lg', 'ic check')}</li>`).join('');

// Custom dropdown: the WAI-ARIA APG "select-only combobox". Focus stays on the trigger; the active option is announced with aria-activedescendant.
const selectOptions = (id, list, selected) => list.map((d, i) =>
  `<li role="option" class="option" id="${id}-o${i}" aria-selected="${selected.includes(d)}" data-value="${d}">${d}${ic('check-lg', 'ic check')}</li>`).join('');
const selectBox = ({ id, label, value, open = false, error = '' }) => `<div class="field" data-select><span class="label" id="${id}-l">${label}</span>
<div class="popover"><button type="button" class="select-btn" role="combobox" data-popup data-focus="no" aria-haspopup="listbox" aria-expanded="${open}" aria-controls="${id}-list" aria-labelledby="${id}-l"${error ? ` aria-invalid="true" aria-describedby="${id}-e"` : ''}><span class="value${value ? '' : ' placeholder'}">${value || 'Choose a district'}</span>${ic('chevron-down')}</button>
<ul class="listbox${open ? ' inline' : ''}" role="listbox" id="${id}-list" aria-labelledby="${id}-l" tabindex="-1"${open ? '' : ' hidden'}>${selectOptions(id, districts, value ? [value] : [])}</ul></div>${error ? `<p class="error-msg" id="${id}-e">${ic('exclamation-triangle-fill')}${error}</p>` : ''}</div>`;

const single = selectBox({ id: 'dist', label: 'District', value: 'Rangareddy', open: true });

const native = `<div class="field"><label for="ptype">Property type</label><select id="ptype" class="select-native"><option>Open plot</option><option>Independent house</option><option>Villa</option><option>Flat</option><option>Commercial</option></select><p class="hint">On phones this opens the system picker.</p></div>`;

const combo = `<div class="field"><label for="loc">Property location</label>
<div class="popover combo" data-items='${attrJson(places)}'><div class="input-icon">${ic('search')}<input id="loc" class="input" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="loc-list" placeholder="Village, mandal or venture" autocomplete="off"></div>
<ul class="listbox" role="listbox" id="loc-list" hidden></ul></div><p class="hint">Type at least two letters, for example "sha".</p></div>`;

const multi = `<div class="field" data-multiselect><span class="label" id="svc-l">Services needed</span>
<div class="multi-field"><div class="chips"></div></div>
<div class="popover"><button type="button" class="btn btn-ghost btn-sm" data-popup data-focus="no" aria-haspopup="listbox" aria-expanded="true" aria-controls="svc-list" style="padding-left: 0">${ic('plus-lg')} Add services</button>
<ul class="listbox inline" role="listbox" aria-multiselectable="true" id="svc-list" aria-labelledby="svc-l">${options(['Photos', 'Videos', 'Boundary check', 'Encroachment check', 'Legal document check', 'Tax receipt check'], ['Photos', 'Boundary check'])}</ul></div>
<p class="hint">Choose all that apply. On phones this opens a full-screen list (see Mobile app).</p></div>`;

const checks = `<fieldset class="stack" style="gap: 0" data-check-group><legend class="label">Notify me about</legend>
<label class="check-row check-all"><input type="checkbox" class="cb" data-check-all><span>All notifications</span></label>
<div class="check-children">
<label class="check-row"><input type="checkbox" class="cb" checked><span>Visit reports<span class="sub">Photos and notes after every visit</span></span></label>
<label class="check-row"><input type="checkbox" class="cb" checked><span>Boundary or encroachment alerts</span></label>
<label class="check-row"><input type="checkbox" class="cb"><span>Monthly summary</span></label>
</div>
<label class="check-row"><input type="checkbox" class="cb" disabled><span class="muted">WhatsApp updates (coming soon)</span></label>
</fieldset>
<label class="check-row" style="border-top:1px solid var(--lg-border);margin-top: 8px"><input type="checkbox" class="cb" aria-invalid="true" aria-describedby="terms-e"><span>I agree to the terms of service</span></label>
<p class="error-msg" id="terms-e">${ic('exclamation-triangle-fill')}Accept the terms to continue.</p>`;

const radios = `<fieldset><legend class="label">Visit frequency</legend>
<label class="check-row"><input type="radio" name="f" class="rb"><span>Once a quarter</span></label>
<label class="check-row"><input type="radio" name="f" class="rb" checked><span>Once a month<span class="sub">Recommended for open plots</span></span></label>
<label class="check-row"><input type="radio" name="f" class="rb"><span>Every two weeks</span></label>
<label class="check-row"><input type="radio" name="f" class="rb" disabled><span class="muted">Weekly (not available in this area)</span></label></fieldset>`;

const switches = `<div><label class="switch-row"><span>Push notifications<span class="sub caption" style="display:block">Visit updates and alerts</span></span><input type="checkbox" role="switch" class="switch" checked></label>
<label class="switch-row"><span>Email reports</span><input type="checkbox" role="switch" class="switch" checked></label>
<label class="switch-row" style="border-bottom:0"><span>SMS alerts</span><input type="checkbox" role="switch" class="switch"></label></div>`;

const seg = `<div class="stack"><div class="segmented" role="radiogroup" aria-label="Property type">
<label><input type="radio" name="seg" checked><span>Plot</span></label><label><input type="radio" name="seg"><span>House</span></label><label><input type="radio" name="seg"><span>Flat</span></label><label><input type="radio" name="seg"><span>Commercial</span></label></div>
<div class="row" style="gap: 8px"><button class="chip filter" aria-pressed="true">All</button><button class="chip filter" aria-pressed="false">Open plots</button><button class="chip filter" aria-pressed="false">Houses</button><button class="chip filter" aria-pressed="false">Has alerts</button></div></div>`;

const date = `<div class="field"><label for="vd">Preferred visit date</label><div class="input-icon">${ic('calendar3')}<input id="vd" class="input" value="Thu, 22 Oct 2026" readonly data-date-output></div></div>
<div class="pv-card cal-card"><div class="cal" data-calendar data-month="2026-10" data-today="2026-10-19" data-selected="2026-10-22" data-visits="2026-10-05,2026-10-12,2026-10-26,2026-11-09,2026-11-23,2026-09-28">
<div class="cal-head"><button class="icon-btn" type="button" data-cal-step="-1" aria-label="Previous month">${ic('chevron-left')}</button><b aria-live="polite" class="cal-label">October 2026</b><button class="icon-btn" type="button" data-cal-step="1" aria-label="Next month">${ic('chevron-right')}</button></div>
<div class="cal-grid"></div></div></div>`;

const errors = `<div class="stack" style="gap: 20px">
${selectBox({ id: 'dist2', label: 'District', value: '', error: 'Choose the district the property is in.' })}
<div class="field"><label for="vd2">Visit date</label><div class="input-icon">${ic('calendar3')}<input id="vd2" class="input" value="Sun, 18 Oct 2026" aria-invalid="true" aria-describedby="vd2-e"></div><p class="error-msg" id="vd2-e">${ic('exclamation-triangle-fill')}Choose a date from tomorrow onwards.</p></div>
<div class="field"><span class="label" id="otp2-l">One-time code</span><div class="otp" role="group" aria-labelledby="otp2-l" aria-describedby="otp2-e">${'482911'.split('').map((v, i) => `<input inputmode="numeric" maxlength="1" aria-label="Digit ${i + 1}" value="${v}" aria-invalid="true">`).join('')}</div><p class="error-msg" id="otp2-e">${ic('exclamation-triangle-fill')}That code didn't match. Check the SMS or resend.</p></div>
</div>`;

const upload = `<div class="field"><span class="label">Documents and photos</span>
<div class="dropzone">${ic('upload')}<b style="color:var(--lg-heading)">Drag files here or <a href="#">browse</a></b><span class="caption">PDF, JPG or PNG, up to 10 MB</span></div>
<div class="file-row">${ic('file-earmark-text')}<div class="meta"><span class="file-name">Sale-deed.pdf</span><div class="progress" role="progressbar" aria-label="Uploading Sale-deed.pdf" aria-valuenow="64" aria-valuemin="0" aria-valuemax="100" style="margin-top: 8px"><span style="width:64%"></span></div><span class="caption">Uploading, 64%</span></div><button class="icon-btn" aria-label="Cancel upload">${ic('x-lg')}</button></div>
<div class="file-row">${ic('image')}<div class="meta"><span class="file-name">Plot-front.jpg</span><br><span class="caption">Uploaded</span></div><button class="icon-btn" aria-label="Remove Plot-front.jpg">${ic('trash3')}</button></div>
<div class="file-row is-error">${ic('exclamation-triangle-fill')}<div class="meta"><span class="file-name">Drone-video.mp4</span><br><span class="caption error-text">Too large. Choose a file under 10 MB.</span></div><button class="icon-btn" aria-label="Remove Drone-video.mp4">${ic('trash3')}</button></div></div>`;

const otp = `<div class="field"><span class="label" id="otp-l">Enter the 6-digit code sent to +91 98480 xxxxx</span>
<div class="otp" role="group" aria-labelledby="otp-l">${'4829  '.split('').map((v, i) => `<input inputmode="numeric" maxlength="1" aria-label="Digit ${i + 1}" value="${v.trim()}">`).join('')}</div>
<p class="hint">Didn't get it? <a href="#">Resend in 0:24</a></p></div>`;

const stepper = `<ol class="stepper" aria-label="Request progress"><li class="done">Property</li><li class="done">Location</li><li class="current" aria-current="step">Services</li><li>Visit date</li><li>Review</li></ol>
<div class="row" style="justify-content:space-between;margin-top: 24px"><button class="btn btn-secondary">Back</button><button class="btn btn-primary">Continue</button></div>
<p class="caption" style="margin-top: 12px">Mobile: show "Step 3 of 5 · Services" with a progress bar instead of five labels.</p>
<div class="progress" style="margin-top: 8px" role="progressbar" aria-valuenow="3" aria-valuemin="1" aria-valuemax="5" aria-label="Step 3 of 5"><span style="width:60%"></span></div>`;

const text = `<div class="stack" style="gap: 16px"><div class="field"><label for="n1">Owner name</label><input id="n1" class="input" placeholder="As on the sale deed"></div>
<div class="field"><label for="n2">Survey number</label><input id="n2" class="input is-focus" value="221/A"><p class="hint">Focus: indigo border and halo, never red.</p></div>
<div class="field"><label for="n3">Notes for the visit</label><textarea id="n3" class="input" rows="3" placeholder="Gate code, landmarks, people on site"></textarea></div>
<div class="field"><label for="n4">Venture name</label><input id="n4" class="input" value="Not editable after approval" disabled></div></div>`;

const body = `<div class="pv-grid">${[
  card('Text fields', text, 'Square, 1px border-control edge, 16px text, label above. States: default, focus, error, disabled.'),
  card('Select (custom dropdown)', single, 'The WAI-ARIA select-only combobox: focus stays on the button. Enter, Space, Up or Down open it on the selected option; arrows, Home, End and typing a letter move; Enter, Space or Tab choose; Escape closes without changing. Listbox on surface-raised, shadow.2, 4px corners. Selected option: selected fill, primary text and a check.'),
  card('Select (native)', native, 'Use the native select on mobile web and in apps; it opens the system picker.'),
  card('Searchable select with suggestions', combo, 'Combobox: suggestions filter as you type, matches in bold, arrow keys and Enter to choose. Show a helpful message when nothing matches.'),
  card('Multi-select', multi, 'Selected items show as removable chips (tint and primary). The list stays open while choosing.'),
  card('Checkboxes', checks, '22px box, 2px border-control edge, primary fill when checked. "All notifications" shows the mixed state (a dash) when only some are on. Whole row is the 44px touch target.'),
  card('Radio group', radios, 'One choice from a short list (2–5). For longer lists, use a select.'),
  card('Switches', switches, 'Immediate on/off settings. Track: primary when on; border-control edge when off (3:1).'),
  card('Segmented control and filter chips', seg, 'Segmented: 2–4 mutually exclusive views. Filter chips: toggle filters on lists.'),
  card('Date picker', date, 'Today has an indigo ring; the selected day is filled; a green dot marks days with a visit. The arrows change month.'),
  card('Error states', errors, 'A 2px error edge, an icon and a message that says how to fix it, tied to the control with aria-describedby. Never red without words.'),
  card('File and photo upload', upload, 'Dashed drop zone on surface-2. Each file shows progress and can be cancelled or removed. Errors stay on the file row.'),
  card('OTP code', otp, 'Six boxes, numeric keypad (inputmode=numeric). Auto-advance and paste support in products.'),
  card('Multi-step form indicator', stepper, 'Done steps: primary with a check. Current step: ring and bold label. Upcoming: muted.'),
].join('')}</div>`;

export default { file: 'forms.html', title: 'Forms', intro: 'Every input Land Gasti needs for the request form, owner portal and app settings, with focus, error, disabled and selected states.', body };
