// Land Gasti preview behaviour: light/dark copies, theme switch, menus, selects, tabs, table, calendars,
// toasts, dialogs, chart tooltips and copy-to-clipboard. Preview-only, no dependencies.
// Products build these with shadcn/ui (web), SwiftUI (iOS) or Jetpack Compose (Android).
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* storage unavailable */ } } };
  const icon = (n) => `<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const iso = (d) => d.toISOString().slice(0, 10);
  const parse = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)); };
  const addDays = (d, n) => new Date(d.getTime() + n * 864e5);
  const addMonths = (d, n) => { const r = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, 1)); const last = new Date(Date.UTC(r.getUTCFullYear(), r.getUTCMonth() + 1, 0)).getUTCDate(); r.setUTCDate(Math.min(d.getUTCDate(), last)); return r; };
  const shortDate = (d) => `${DAYS[d.getUTCDay()].slice(0, 3)}, ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()].slice(0, 3)} ${d.getUTCFullYear()}`;
  const longDate = (d) => `${DAYS[d.getUTCDay()]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;

  // ---------- 1. Dark copies: the light markup is written once and copied here ----------
  // Ids, references to them and radio-group names get a "-dk" suffix; "light" in aria-labels becomes "dark".
  const REF_ATTRS = ['for', 'aria-controls', 'aria-labelledby', 'aria-describedby', 'aria-activedescendant', 'aria-owns', 'data-dialog'];
  $$('[data-mirror]').forEach((target) => {
    const src = document.getElementById(target.dataset.mirror); if (!src) return;
    const tmp = document.createElement('div'); tmp.innerHTML = src.innerHTML; // detached, so radio groups don't clash while renaming
    const ids = new Set($$('[id]', tmp).map((e) => e.id));
    $$('*', tmp).forEach((e) => {
      if (e.id) e.id += '-dk';
      REF_ATTRS.forEach((a) => { const v = e.getAttribute(a); if (v) e.setAttribute(a, v.split(/\s+/).map((x) => (ids.has(x) ? `${x}-dk` : x)).join(' ')); });
      if (e.matches('input[type="radio"][name]')) e.name += '-dk';
      const label = e.getAttribute('aria-label'); if (label) e.setAttribute('aria-label', label.replace(/\blight\b/g, 'dark').replace(/\bLight\b/g, 'Dark'));
      if (e.dataset.darkText) e.textContent = e.dataset.darkText;
    });
    target.replaceChildren(...tmp.childNodes);
  });

  // ---------- 2. Theme: light / dark / system. The class goes on <html>, as in products ----------
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  function applyTheme(mode) {
    document.documentElement.classList.toggle('dark', mode === 'dark' || (mode === 'system' && mq.matches));
    $$('.theme-switch button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
  }
  let mode = store.get('lg-theme') || 'system';
  applyTheme(mode);
  mq.addEventListener('change', () => mode === 'system' && applyTheme('system'));
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.theme-switch button'); if (!b) return;
    mode = b.dataset.mode; store.set('lg-theme', mode); applyTheme(mode);
  });

  // ---------- 3. Example links go nowhere ----------
  document.addEventListener('click', (e) => { if (e.target.closest('a[href="#"]')) e.preventDefault(); });

  // ---------- 4. Popups: dropdowns, menus, disclosure navigation, sidebar groups ----------
  const panelOf = (b) => document.getElementById(b.getAttribute('aria-controls'));
  const itemsIn = (panel) => $$('[role="menuitem"], [role="option"]:not([aria-disabled="true"])', panel).filter((x) => x.offsetParent);
  function setOpen(b, open) { b.setAttribute('aria-expanded', String(open)); const p = panelOf(b); if (p) p.hidden = !open; }
  function closeAll(except) { $$('[data-popup][aria-expanded="true"]').forEach((b) => { if (b !== except) setOpen(b, false); }); }
  function openPopup(b, where = 'selected') {
    if (b.hasAttribute('data-popup')) closeAll(b);
    setOpen(b, true);
    const p = panelOf(b); if (!p || b.dataset.focus === 'no') return;
    const items = itemsIn(p); if (!items.length) return;
    const sel = items.find((x) => x.getAttribute('aria-selected') === 'true');
    (where === 'last' ? items[items.length - 1] : where === 'first' ? items[0] : sel || items[0]).focus({ preventScroll: true });
  }
  // Submenus open to the right, or to the left when there's no room.
  function fitSubmenus() {
    $$('.submenu-wrap > .menu').forEach((m) => { m.classList.remove('flip'); if (!m.hidden && m.offsetParent && m.getBoundingClientRect().right > document.documentElement.clientWidth - 8) m.classList.add('flip'); });
  }
  window.addEventListener('resize', fitSubmenus);
  document.addEventListener('click', () => requestAnimationFrame(fitSubmenus));
  requestAnimationFrame(fitSubmenus);
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[aria-controls][aria-expanded]');
    if (b && !b.closest('.combo') && !b.matches('input[role="combobox"]')) {
      if (b.getAttribute('aria-expanded') === 'true') setOpen(b, false); else openPopup(b);
      return;
    }
    if (!e.target.closest('.popover')) closeAll();
  });
  document.addEventListener('keydown', (e) => {
    const trigger = e.target.closest('[data-popup][aria-controls]');
    if (trigger && trigger.closest('[data-select]')) return; // select-only combobox handles its own keys
    if (trigger && (e.key === 'ArrowDown' || e.key === 'ArrowUp') && trigger.getAttribute('aria-haspopup')) {
      e.preventDefault(); openPopup(trigger, trigger.getAttribute('aria-expanded') === 'true' ? 'first' : e.key === 'ArrowUp' ? 'last' : 'selected'); return;
    }
    if (e.key === 'Escape') {
      const inside = e.target.closest('.popover');
      const open = (inside && $('[data-popup][aria-expanded="true"]', inside)) || $('[data-popup][aria-expanded="true"]');
      if (open) { setOpen(open, false); open.focus(); }
      return;
    }
    const item = e.target.closest('[role="menuitem"], [role="option"]');
    const list = item && item.closest('[role="menu"], [role="listbox"]');
    if (!list || item.closest('.combo')) return;
    const items = itemsIn(list), i = items.indexOf(item);
    let next = null;
    if (e.key === 'ArrowDown') next = items[(i + 1) % items.length];
    else if (e.key === 'ArrowUp') next = items[(i - 1 + items.length) % items.length];
    else if (e.key === 'Home') next = items[0];
    else if (e.key === 'End') next = items[items.length - 1];
    else if (e.key === 'Tab') { const t = $$('[data-popup]').find((b) => panelOf(b) === list || panelOf(b)?.contains(list)); if (t) setOpen(t, false); return; }
    else if (e.key.length === 1 && /\S/.test(e.key)) { // type-ahead
      const k = e.key.toLowerCase(), order = items.slice(i + 1).concat(items.slice(0, i + 1));
      next = order.find((x) => x.textContent.trim().toLowerCase().startsWith(k));
    }
    if (next) { e.preventDefault(); next.focus(); }
  });

  // ---------- 5. Single select: WAI-ARIA APG select-only combobox (focus stays on the button) ----------
  $$('[data-select]').forEach((wrap) => {
    const btn = $('.select-btn', wrap), list = $('[role="listbox"]', wrap);
    const opts = () => $$('[role="option"]', list);
    let active = -1, typed = '', typedAt = 0;
    const isOpen = () => btn.getAttribute('aria-expanded') === 'true';
    const selectedIndex = () => Math.max(0, opts().findIndex((o) => o.getAttribute('aria-selected') === 'true'));
    function setActive(i) {
      const o = opts(); active = Math.max(0, Math.min(o.length - 1, i));
      o.forEach((x, k) => x.classList.toggle('is-active', k === active));
      btn.setAttribute('aria-activedescendant', o[active].id);
      o[active].scrollIntoView({ block: 'nearest' });
    }
    function open(i = selectedIndex()) { closeAll(btn); setOpen(btn, true); setActive(i); }
    function close() { typed = ''; setOpen(btn, false); btn.removeAttribute('aria-activedescendant'); opts().forEach((x) => x.classList.remove('is-active')); }
    function choose(i) {
      const o = opts()[i]; if (!o) return;
      opts().forEach((x) => x.setAttribute('aria-selected', String(x === o)));
      const v = $('.value', btn); v.textContent = o.dataset.value; v.classList.remove('placeholder');
      if (btn.getAttribute('aria-invalid') === 'true') { btn.removeAttribute('aria-invalid'); const err = wrap.querySelector('.error-msg'); if (err) err.hidden = true; }
    }
    function typeAhead(ch) {
      const now = Date.now(); typed = now - typedAt > 600 ? ch : typed + ch; typedAt = now;
      const o = opts(), start = typed.length === 1 ? active + 1 : active;
      const order = o.slice(start).concat(o.slice(0, start));
      const hit = order.find((x) => x.textContent.trim().toLowerCase().startsWith(typed)); if (hit) setActive(o.indexOf(hit));
    }
    if (isOpen()) setActive(selectedIndex());
    btn.addEventListener('click', () => setTimeout(() => { if (isOpen()) setActive(selectedIndex()); else close(); })); // after the shared handler toggles it
    btn.addEventListener('keydown', (e) => {
      const n = opts().length;
      if (!isOpen()) {
        if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); e.stopPropagation(); open(); }
        else if (e.key === 'Home') { e.preventDefault(); open(0); }
        else if (e.key === 'End') { e.preventDefault(); open(n - 1); }
        else if (e.key.length === 1 && /\S/.test(e.key)) { open(); typeAhead(e.key.toLowerCase()); }
        return;
      }
      const keys = { ArrowDown: () => setActive(active + 1), ArrowUp: () => setActive(active - 1), Home: () => setActive(0), End: () => setActive(n - 1),
        PageDown: () => setActive(active + 10), PageUp: () => setActive(active - 10) };
      if (keys[e.key]) { e.preventDefault(); e.stopPropagation(); keys[e.key](); return; }
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); choose(active); close(); return; }
      if (e.key === 'Tab') { choose(active); close(); return; }
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); return; }
      if (e.key.length === 1 && /\S/.test(e.key)) typeAhead(e.key.toLowerCase());
    });
    list.addEventListener('mousedown', (e) => e.preventDefault()); // keep focus on the button
    list.addEventListener('click', (e) => { const o = e.target.closest('[role="option"]'); if (!o) return; choose(opts().indexOf(o)); close(); btn.focus(); });
  });

  // ---------- 6. Multi-select with chips ----------
  $$('[data-multiselect]').forEach((wrap) => {
    const list = $('[role="listbox"]', wrap), chips = $('.chips', wrap);
    function render() {
      chips.replaceChildren(...$$('[role="option"][aria-selected="true"]', list).map((o) => {
        const c = document.createElement('span'); c.className = 'chip';
        c.innerHTML = `${o.dataset.value}<button type="button" aria-label="Remove ${o.dataset.value}">${icon('x-lg')}</button>`;
        c.querySelector('button').addEventListener('click', () => { o.setAttribute('aria-selected', 'false'); render(); });
        return c;
      }));
    }
    list.addEventListener('click', (e) => { const o = e.target.closest('[role="option"]'); if (!o) return; o.setAttribute('aria-selected', String(o.getAttribute('aria-selected') !== 'true')); render(); });
    list.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.target.click(); } });
    render();
  });

  // ---------- 7. Search with suggestions (combobox) ----------
  $$('.combo').forEach((wrap) => {
    const input = $('input', wrap), list = $('[role="listbox"]', wrap);
    const all = JSON.parse(wrap.dataset.items);
    let active = -1;
    const close = () => { list.hidden = true; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); };
    function show() {
      const q = input.value.trim().toLowerCase();
      const hits = all.filter((x) => x.toLowerCase().includes(q)).slice(0, 6);
      list.innerHTML = hits.length
        ? hits.map((x, i) => { const at = x.toLowerCase().indexOf(q); const label = q ? `${x.slice(0, at)}<mark>${x.slice(at, at + q.length)}</mark>${x.slice(at + q.length)}` : x; return `<li role="option" id="${list.id}-${i}" class="option" aria-selected="false">${icon('geo-alt-fill')}${label}</li>`; }).join('')
        : '<li class="option" aria-disabled="true">No matches. Check the spelling or try a mandal name.</li>';
      list.hidden = false; input.setAttribute('aria-expanded', 'true'); active = -1; input.removeAttribute('aria-activedescendant');
    }
    input.addEventListener('focus', show);
    input.addEventListener('input', show);
    input.addEventListener('keydown', (e) => {
      const opts = $$('[role="option"]', list);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault(); if (list.hidden) show(); if (!opts.length) return;
        active = (active + (e.key === 'ArrowDown' ? 1 : -1) + opts.length) % opts.length;
        opts.forEach((o, i) => { o.classList.toggle('is-active', i === active); o.setAttribute('aria-selected', String(i === active)); });
        input.setAttribute('aria-activedescendant', opts[active].id);
        opts[active].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter' && active >= 0) { e.preventDefault(); opts[active].click(); }
      else if (e.key === 'Escape') { if (list.hidden) input.value = ''; close(); }
    });
    list.addEventListener('mousedown', (e) => e.preventDefault());
    list.addEventListener('click', (e) => { const o = e.target.closest('[role="option"]'); if (!o) return; input.value = o.textContent.trim(); close(); });
    input.addEventListener('blur', close);
  });

  // ---------- 8. Tabs ----------
  $$('[role="tablist"]').forEach((tl) => {
    const tabs = $$('[role="tab"]', tl);
    function select(t) {
      tabs.forEach((x) => { const on = x === t; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; const p = panelOf(x); if (p) p.hidden = !on; });
    }
    tabs.forEach((t) => t.addEventListener('click', () => select(t)));
    tl.addEventListener('keydown', (e) => {
      const i = tabs.indexOf(document.activeElement); if (i < 0) return;
      const n = { ArrowRight: tabs[(i + 1) % tabs.length], ArrowLeft: tabs[(i - 1 + tabs.length) % tabs.length], Home: tabs[0], End: tabs[tabs.length - 1] }[e.key];
      if (n) { e.preventDefault(); n.focus(); select(n); }
    });
  });

  // ---------- 9. Filter chips ----------
  document.addEventListener('click', (e) => { const c = e.target.closest('.chip.filter'); if (c) c.setAttribute('aria-pressed', String(c.getAttribute('aria-pressed') !== 'true')); });

  // ---------- 10. "Select all" checkbox with the mixed state ----------
  $$('[data-check-group]').forEach((g) => {
    const all = $('[data-check-all]', g), kids = $$('.check-children input', g);
    const sync = () => { const n = kids.filter((k) => k.checked).length; all.checked = n === kids.length; all.indeterminate = n > 0 && n < kids.length; };
    all.addEventListener('change', () => { kids.forEach((k) => { k.checked = all.checked; }); sync(); });
    kids.forEach((k) => k.addEventListener('change', sync));
    sync();
  });

  // ---------- 11. Data table: sorting, paging, row selection ----------
  $$('[data-table]').forEach((wrap) => {
    const rows = JSON.parse(wrap.dataset.rows);
    const tbody = $('tbody', wrap), info = $('.page-info', wrap), pager = $('.pagination', wrap);
    const bar = $('.bulk-bar', wrap), count = $('.bulk-count', wrap), pageBox = $('[data-select-page]', wrap);
    const pageSize = Number(wrap.dataset.pageSize || 5);
    const selected = new Set();
    let sortKey = 'date', dir = 'descending', page = 1, shown = [];
    const statusClass = { 'Report ready': 'b-success', 'Visit done': 'b-success', Scheduled: 'b-neutral', 'Under review': 'b-progress', 'Visit overdue': 'b-warning', 'Boundary change': 'b-alert' };
    function render() {
      const sorted = [...rows].sort((a, b) => { const r = String(a[sortKey]).localeCompare(String(b[sortKey]), 'en', { numeric: true }); return dir === 'ascending' ? r : -r; });
      const pages = Math.ceil(sorted.length / pageSize); page = Math.min(page, pages);
      shown = sorted.slice((page - 1) * pageSize, page * pageSize);
      tbody.innerHTML = shown.map((r) => { const on = selected.has(r.id); return `<tr${on ? ' class="is-selected"' : ''}><td class="select-col"><input type="checkbox" class="cb" data-row="${r.id}" aria-label="Select ${r.id}, ${r.property}"${on ? ' checked' : ''}></td><td><span class="strong">${r.id}</span></td><td><span class="strong">${r.property}</span>${r.place}</td><td>${r.type}</td><td>${r.dateLabel}</td><td><span class="badge sm ${statusClass[r.status]}">${r.status}</span></td><td><button class="icon-btn" type="button" aria-label="More actions for ${r.id}">${icon('three-dots-vertical')}</button></td></tr>`; }).join('');
      $$('th[data-key]', wrap).forEach((th) => { th.setAttribute('aria-sort', th.dataset.key === sortKey ? dir : 'none'); $('use', th).setAttribute('href', th.dataset.key === sortKey ? (dir === 'ascending' ? '#i-arrow-up' : '#i-arrow-down') : '#i-arrow-down-up'); });
      info.textContent = `Showing ${(page - 1) * pageSize + 1}–${Math.min(page * pageSize, sorted.length)} of ${sorted.length} requests`;
      pager.innerHTML = `<button type="button" aria-label="Previous page" ${page === 1 ? 'disabled' : ''} data-p="${page - 1}">${icon('chevron-left')}</button>` +
        Array.from({ length: pages }, (_, i) => `<button type="button" data-p="${i + 1}" ${i + 1 === page ? 'aria-current="page"' : ''} aria-label="Page ${i + 1}">${i + 1}</button>`).join('') +
        `<button type="button" aria-label="Next page" ${page === pages ? 'disabled' : ''} data-p="${page + 1}">${icon('chevron-right')}</button>`;
      const onPage = shown.filter((r) => selected.has(r.id)).length;
      pageBox.checked = onPage === shown.length && onPage > 0; pageBox.indeterminate = onPage > 0 && onPage < shown.length;
      bar.hidden = selected.size === 0; count.textContent = `${selected.size} selected`;
    }
    wrap.addEventListener('click', (e) => {
      const s = e.target.closest('th[data-key] .sort');
      if (s) { const k = s.parentElement.dataset.key; dir = k === sortKey && dir === 'ascending' ? 'descending' : 'ascending'; sortKey = k; page = 1; render(); return; }
      const p = e.target.closest('.pagination button[data-p]'); if (p && !p.disabled) { page = Number(p.dataset.p); render(); $(`.pagination [data-p="${page}"]`, wrap)?.focus(); return; }
      if (e.target.closest('[data-clear]')) { selected.clear(); render(); pageBox.focus(); }
    });
    wrap.addEventListener('change', (e) => {
      const box = e.target.closest('[data-row]');
      if (box) { if (box.checked) selected.add(box.dataset.row); else selected.delete(box.dataset.row); render(); $(`[data-row="${box.dataset.row}"]`, wrap)?.focus(); }
      if (e.target === pageBox) { shown.forEach((r) => (pageBox.checked ? selected.add(r.id) : selected.delete(r.id))); render(); }
    });
    render();
  });

  // ---------- 12. Date picker: month arrows, arrow-key grid, writes the chosen date to the field ----------
  $$('[data-calendar]').forEach((cal) => {
    const today = parse(cal.dataset.today), visits = new Set((cal.dataset.visits || '').split(',').filter(Boolean));
    let selected = parse(cal.dataset.selected), view = parse(`${cal.dataset.month}-01`), focusDay = selected;
    const grid = $('.cal-grid', cal), label = $('.cal-label', cal);
    const output = cal.closest('.pv-card')?.parentElement.querySelector('[data-date-output]');
    grid.setAttribute('role', 'group'); grid.setAttribute('aria-label', 'Choose a date');
    function render(moveFocus) {
      const y = view.getUTCFullYear(), m = view.getUTCMonth();
      label.textContent = `${MONTHS[m]} ${y}`;
      if (focusDay.getUTCMonth() !== m || focusDay.getUTCFullYear() !== y) focusDay = new Date(Date.UTC(y, m, Math.min(focusDay.getUTCDate(), new Date(Date.UTC(y, m + 1, 0)).getUTCDate())));
      const first = new Date(Date.UTC(y, m, 1)).getUTCDay(), days = new Date(Date.UTC(y, m + 1, 0)).getUTCDate(), prevDays = new Date(Date.UTC(y, m, 0)).getUTCDate();
      let html = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => `<span class="dow" aria-hidden="true">${d}</span>`).join('');
      for (let i = first - 1; i >= 0; i--) html += `<span class="out" aria-hidden="true">${prevDays - i}</span>`;
      for (let d = 1; d <= days; d++) {
        const date = new Date(Date.UTC(y, m, d)), key = iso(date), isSel = key === iso(selected), isToday = key === iso(today), hasVisit = visits.has(key);
        html += `<button type="button" data-date="${key}" tabindex="${key === iso(focusDay) ? 0 : -1}" aria-pressed="${isSel}" class="${isToday ? 'today' : ''} ${hasVisit ? 'has-visit' : ''}" aria-label="${longDate(date)}${isToday ? ', today' : ''}${hasVisit ? ', visit scheduled' : ''}">${d}</button>`;
      }
      grid.innerHTML = html;
      if (moveFocus) $(`[data-date="${iso(focusDay)}"]`, grid)?.focus();
    }
    cal.addEventListener('click', (e) => {
      const step = e.target.closest('[data-cal-step]');
      if (step) { view = addMonths(view, Number(step.dataset.calStep)); render(false); return; }
      const b = e.target.closest('[data-date]'); if (!b) return;
      selected = focusDay = parse(b.dataset.date); if (output) output.value = shortDate(selected); render(true);
    });
    grid.addEventListener('keydown', (e) => {
      const b = e.target.closest('[data-date]'); if (!b) return;
      const d = parse(b.dataset.date);
      const moves = { ArrowLeft: () => addDays(d, -1), ArrowRight: () => addDays(d, 1), ArrowUp: () => addDays(d, -7), ArrowDown: () => addDays(d, 7), Home: () => addDays(d, -d.getUTCDay()), End: () => addDays(d, 6 - d.getUTCDay()), PageUp: () => addMonths(d, -1), PageDown: () => addMonths(d, 1) };
      if (!moves[e.key]) return;
      e.preventDefault(); focusDay = moves[e.key](); view = new Date(Date.UTC(focusDay.getUTCFullYear(), focusDay.getUTCMonth(), 1)); render(true);
    });
    render(false);
  });

  // ---------- 13. Event calendar: week, month and list views ----------
  $$('[data-event-calendar]').forEach((root) => {
    const today = parse(root.dataset.today), events = JSON.parse(root.dataset.events);
    const byDate = events.reduce((m, ev) => ((m[ev.date] = m[ev.date] || []).push(ev), m), {});
    const KIND = { visit: 'calendar3', report: 'file-earmark-text', alert: 'exclamation-triangle-fill' };
    const body = $('.cal-body', root), title = $('.cal-title', root);
    let view = 'month', anchor = today;
    const evHtml = (ev) => `<span class="ev ev-${ev.kind}">${icon(KIND[ev.kind])}${ev.title}</span>`;
    const dow = DAYS.map((d) => `<div class="dow" aria-hidden="true">${d.slice(0, 3)}</div>`).join('');
    const dayCell = (date, out) => {
      const key = iso(date), isToday = key === iso(today);
      return `<div class="day${out ? ' out' : ''}${isToday ? ' today' : ''}"><span class="n"><span aria-hidden="true">${date.getUTCDate()}</span><span class="sr-only">${longDate(date)}${isToday ? ', today' : ''}</span></span>${(byDate[key] || []).map(evHtml).join('')}</div>`;
    };
    function render() {
      $$('input[name^="calview"]', root).forEach((r) => { r.checked = r.value === view; });
      if (view === 'month') {
        const y = anchor.getUTCFullYear(), m = anchor.getUTCMonth(), first = new Date(Date.UTC(y, m, 1));
        const start = addDays(first, -first.getUTCDay()), weeks = Math.ceil((first.getUTCDay() + new Date(Date.UTC(y, m + 1, 0)).getUTCDate()) / 7);
        title.textContent = `${MONTHS[m]} ${y}`;
        body.innerHTML = `<div class="cal-scroll"><div class="cal-month">${dow}${Array.from({ length: weeks * 7 }, (_, i) => { const d = addDays(start, i); return dayCell(d, d.getUTCMonth() !== m); }).join('')}</div></div>`;
      } else if (view === 'week') {
        const start = addDays(anchor, -anchor.getUTCDay()), end = addDays(start, 6);
        title.textContent = `${start.getUTCDate()} ${MONTHS[start.getUTCMonth()].slice(0, 3)} – ${end.getUTCDate()} ${MONTHS[end.getUTCMonth()].slice(0, 3)} ${end.getUTCFullYear()}`;
        body.innerHTML = `<div class="cal-scroll"><div class="cal-month cal-week">${dow}${Array.from({ length: 7 }, (_, i) => dayCell(addDays(start, i), false)).join('')}</div></div>`;
      } else {
        const y = anchor.getUTCFullYear(), m = anchor.getUTCMonth();
        title.textContent = `${MONTHS[m]} ${y}`;
        const dates = Object.keys(byDate).filter((k) => k.startsWith(`${y}-${String(m + 1).padStart(2, '0')}`)).sort();
        body.innerHTML = dates.length
          ? `<ol class="agenda">${dates.map((k) => { const d = parse(k); return `<li class="${k === iso(today) ? 'today' : ''}"><span class="when"><b>${d.getUTCDate()}</b>${DAYS[d.getUTCDay()].slice(0, 3)}</span><span class="what">${byDate[k].map(evHtml).join('')}</span></li>`; }).join('')}</ol>`
          : '<p class="empty-line small muted">Nothing scheduled this month.</p>';
      }
    }
    root.addEventListener('click', (e) => {
      const s = e.target.closest('[data-step]');
      if (s) { const n = Number(s.dataset.step); anchor = view === 'week' ? addDays(anchor, 7 * n) : addMonths(anchor, n); render(); }
      if (e.target.closest('[data-today-btn]')) { anchor = today; render(); }
    });
    root.addEventListener('change', (e) => { if (e.target.matches('input[name^="calview"]')) { view = e.target.value; render(); } });
    render();
  });

  // ---------- 14. Collapsible sidebar ----------
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-collapse]'); if (!b) return;
    const shell = b.closest('[data-shell]'); const on = !shell.classList.contains('collapsed');
    shell.classList.toggle('collapsed', on); b.setAttribute('aria-pressed', String(on));
  });

  // ---------- 15. Toasts (one at a time; errors stay until dismissed; the timer pauses on hover or focus) ----------
  const region = $('.toast-region');
  let toastTimer = null, toastLeft = 0, toastStart = 0;
  const clearToast = () => { clearTimeout(toastTimer); region.innerHTML = ''; };
  const startTimer = (ms) => { clearTimeout(toastTimer); toastLeft = ms; toastStart = Date.now(); toastTimer = setTimeout(clearToast, ms); };
  function toast(text, { kind = 'ok', action = '', persist = false } = {}) {
    if (!region) return;
    region.innerHTML = `<div class="toast">${icon(kind === 'error' ? 'exclamation-triangle-fill' : 'check-circle-fill')}<span class="msg">${text}</span>${action ? `<button type="button" class="act">${action}</button>` : ''}<button type="button" class="x" aria-label="Dismiss">${icon('x-lg')}</button></div>`;
    $('.x', region).addEventListener('click', clearToast);
    if (persist) clearTimeout(toastTimer); else startTimer(6000);
    region.dataset.persist = String(persist);
  }
  if (region) {
    const pause = () => { if (region.dataset.persist === 'false' && region.firstChild) { clearTimeout(toastTimer); toastLeft -= Date.now() - toastStart; } };
    const resume = () => { if (region.dataset.persist === 'false' && region.firstChild && !region.matches(':hover') && !region.contains(document.activeElement)) startTimer(Math.max(toastLeft, 1500)); };
    region.addEventListener('mouseenter', pause); region.addEventListener('focusin', pause);
    region.addEventListener('mouseleave', resume); region.addEventListener('focusout', () => setTimeout(resume));
  }
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-toast]'); if (!t) return;
    const kind = t.dataset.toast;
    if (kind === 'saved') toast('Request saved. We will confirm the visit date.');
    if (kind === 'deleted') toast('Photo removed.', { action: 'UNDO' });
    if (kind === 'error') toast('Upload failed. Check your connection and try again.', { kind: 'error', action: 'RETRY', persist: true });
  });

  // ---------- 16. Copy colours and token names ----------
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch {
      const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); let ok = false; try { ok = document.execCommand('copy'); } catch { /* not allowed */ } ta.remove(); return ok;
    }
  }
  document.addEventListener('click', async (e) => {
    const c = e.target.closest('[data-copy]'); if (!c) return;
    const ok = await copyText(c.dataset.copy);
    toast(ok ? `Copied ${c.dataset.copy}` : `Couldn't copy. Select and copy ${c.dataset.copy} by hand.`, { kind: ok ? 'ok' : 'error' });
  });

  // ---------- 17. Dialogs ----------
  document.addEventListener('click', (e) => {
    const o = e.target.closest('[data-dialog]'); if (o) { document.getElementById(o.dataset.dialog).showModal(); return; }
    const c = e.target.closest('[data-close]'); if (c) c.closest('dialog').close();
  });

  // ---------- 18. Chart tooltips: hover and keyboard focus ----------
  (() => {
    const marks = $$('.chart [data-tip]'); if (!marks.length) return;
    const tip = document.createElement('div'); tip.className = 'chart-tip'; tip.hidden = true; tip.setAttribute('aria-hidden', 'true'); document.body.appendChild(tip);
    let focused = null;
    const place = (el, x, y) => { tip.textContent = el.dataset.tip; tip.style.left = `${x}px`; tip.style.top = `${y}px`; tip.hidden = false; };
    const placeOnMark = (el) => { const r = el.getBoundingClientRect(); place(el, r.left + r.width / 2, r.top); };
    marks.forEach((el) => {
      el.addEventListener('pointermove', (e) => place(el, e.clientX, e.clientY));
      el.addEventListener('pointerleave', () => { if (focused) placeOnMark(focused); else tip.hidden = true; });
      el.addEventListener('focus', () => { focused = el; placeOnMark(el); });
      el.addEventListener('blur', () => { focused = null; tip.hidden = true; });
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') tip.hidden = true; });
    // Focusing a mark can scroll the page; keep the tooltip on the focused mark instead of hiding it.
    window.addEventListener('scroll', () => { if (focused) placeOnMark(focused); else tip.hidden = true; }, { passive: true });
  })();

  // ---------- 19. Keep the current page visible in the preview nav ----------
  const centreNav = () => { const nav = $('.pv-nav'), cur = nav && $('[aria-current="page"]', nav); if (cur && nav.scrollWidth > nav.clientWidth) nav.scrollLeft += cur.getBoundingClientRect().left - nav.getBoundingClientRect().left - (nav.clientWidth - cur.offsetWidth) / 2; };
  centreNav(); if (document.fonts) document.fonts.ready.then(centreNav);
})();
