// Append after the shared helpers and component IDs. The caller selects 02 · App.
// This script deliberately creates only the six screens on the selected page.
const mobileScreens = {};
const mobileContent = {};
const mobileNavItems = [];
const mobilePage = figma.currentPage;

function mRow(name, w, gap = 12) {
  const n = row(name, w, gap);
  n.primaryAxisSizingMode = 'FIXED';
  n.counterAxisSizingMode = 'AUTO';
  return n;
}
function mLink(n, label, targetScreen) {
  links[n.id] = { label, sourceId: n.id, targetScreen };
  return n;
}
function mText(value, size = 14, weight = 'Regular', color = 'text', w = 342) {
  return T(value, size, weight, color, w);
}
function mStack(name, w = 342, gap = 8) { return A(name, w, 'VERTICAL', gap); }
function mIconButton(name, iconName) {
  const n = radius(A(name, 44, 'HORIZONTAL', 0, 0, 'white'), 12);
  n.resize(44, 44);
  n.primaryAxisSizingMode = 'FIXED';
  n.counterAxisSizingMode = 'FIXED';
  n.primaryAxisAlignItems = 'CENTER';
  n.counterAxisAlignItems = 'CENTER';
  outline(n);
  append(n, icon(iconName, 20));
  return n;
}
function mStatusBar() {
  const n = spread(mRow('Device / status bar', 342, 12));
  append(n, T('9:41', 12, 'SemiBold'));
  append(n, svgNode('<svg xmlns="http://www.w3.org/2000/svg" width="60" height="16" viewBox="0 0 60 16"><g fill="#112148"><rect x="0" y="10" width="3" height="4" rx="1"/><rect x="5" y="7" width="3" height="7" rx="1"/><rect x="10" y="4" width="3" height="10" rx="1"/><rect x="15" y="1" width="3" height="13" rx="1"/></g><path d="M23 5a10 10 0 0 1 14 0M26 8a6 6 0 0 1 8 0m-5 3 1 1 1-1" fill="none" stroke="#112148" stroke-width="2" stroke-linecap="round"/><rect x="42" y="3" width="15" height="10" rx="2" fill="none" stroke="#112148"/><rect x="44" y="5" width="11" height="6" rx="1" fill="#112148"/><path d="M59 6v4" stroke="#112148" stroke-width="2"/></svg>', 'Device indicators', 60, 16));
  return n;
}
function mBottomNav(screenName, active) {
  const outer = A('Navigation / bottom', 390, 'VERTICAL', 10, 0, 'white');
  outer.paddingTop = 10;
  outer.paddingBottom = 10;
  outer.counterAxisAlignItems = 'CENTER';
  append(outer, line(390));
  const items = mRow('Primary destinations', 350, 2);
  const nav = [
    ['Home', 'home', 'home'],
    ['Properties', 'land', 'property'],
    ['Requests', 'chat', 'request'],
    ['Documents', 'doc', 'documents']
  ];
  for (const [label, glyph, target] of nav) {
    const selected = target === active;
    const tab = radius(A('Tab / ' + label, 86, 'VERTICAL', 4, 4, selected ? 'pale' : null), 12);
    tab.counterAxisAlignItems = 'CENTER';
    append(tab, icon(glyph, 20, selected ? '#112148' : '#697187'));
    append(tab, T(label, 10, selected ? 'SemiBold' : 'Regular', selected ? 'navy' : 'muted'));
    append(items, mLink(tab, screenName + ' / ' + label, target));
    mobileNavItems.push(tab.id);
  }
  append(outer, items);
  const handle = radius(track(figma.createRectangle()), 8);
  handle.name = 'Device / home indicator';
  handle.resize(120, 4);
  fill(handle, 'navy');
  append(outer, handle);
  return outer;
}
function mScreen(key, name, index, active) {
  const root = A('App / ' + String(index + 1).padStart(2, '0') + ' / ' + name, 390, 'VERTICAL', 0, 0, 'canvas');
  mobilePage.appendChild(root);
  root.resize(390, 844);
  root.primaryAxisSizingMode = 'FIXED';
  root.counterAxisSizingMode = 'FIXED';
  root.primaryAxisAlignItems = 'SPACE_BETWEEN';
  root.counterAxisAlignItems = 'CENTER';
  root.clipsContent = true;
  radius(root, 24);
  root.x = 200 + 460 * index;
  root.y = 200;
  const content = A('Content / ' + name, 390, 'VERTICAL', 14, 24);
  content.paddingTop = 12;
  content.paddingBottom = 0;
  append(root, content);
  append(content, mStatusBar());
  append(root, mBottomNav(name, active));
  mobileScreens[key] = root;
  mobileContent[key] = content;
  return content;
}
function mHeader(parent, title, backTarget = 'property') {
  const n = mRow('Header / ' + title, 342, 12);
  append(n, mLink(mIconButton('Back / ' + title, 'back'), title + ' / Back', backTarget));
  const copy = mStack('Header copy', 286, 0);
  append(copy, mText(title, 20, 'SemiBold', 'navy', 286));
  append(copy, mText('SAMPLE EXPERIENCE', 10, 'Medium', 'muted', 286));
  append(n, copy);
  append(parent, n);
}
function mMetric(label, value, w = 98) {
  const n = mStack('Metric / ' + label, w, 2);
  append(n, mText(label, 10, 'Medium', 'muted', w));
  append(n, mText(value, 14, 'SemiBold', 'navy', w));
  return n;
}
async function mMiniStatus(label, value, glyph, tone = 'Neutral') {
  const n = spread(mRow('Status / ' + label, 310, 8));
  const left = mRow(label, 150, 8);
  append(left, icon(glyph, 18));
  append(left, mText(label, 12, 'Medium', 'text', 124));
  append(n, left);
  append(n, await badge(value, tone));
  return n;
}

// 01 / HOME — a calm overview with one clear property destination.
{
  const c = mScreen('home', 'Home', 0, 'home');
  const brand = spread(mRow('Brand & profile', 342, 12));
  append(brand, await logo(124));
  append(brand, await badge('Demo account', 'Neutral'));
  append(c, brand);
  const greeting = mStack('Greeting', 342, 2);
  append(greeting, mText('Your land. Within reach.', 24, 'SemiBold', 'navy'));
  append(greeting, mText('A little closer to home, wherever you are.', 12, 'Regular', 'muted'));
  append(c, greeting);

  const property = panel('Property / Green Meadows', 342, 'white', 16, 10);
  const heading = spread(mRow('Property title', 310, 8));
  const title = mStack('Property identity', 264, 2);
  append(title, mText('Green Meadows', 16, 'SemiBold', 'navy', 264));
  append(title, mText('Plot 12 · Medchal, Hyderabad', 11, 'Regular', 'muted', 264));
  append(heading, title);
  append(heading, icon('chevron', 20));
  append(property, heading);
  append(property, mapArt(310, 114));
  append(property, mText('Illustrative map · not a survey', 10, 'Regular', 'muted', 310));
  const foot = spread(mRow('Property report summary', 310, 8));
  append(foot, mText('Last visit\n06 Oct 2026', 11, 'Medium', 'muted', 130));
  append(foot, await badge('Review needed', 'Attention'));
  append(property, foot);
  append(c, mLink(property, 'Home / Open Green Meadows', 'property'));

  const update = panel('Latest update', 342, 'cream', 16, 8);
  const updateHead = mRow('Update heading', 310, 8);
  append(updateHead, icon('camera', 20));
  append(updateHead, mText('Your latest visit report is ready', 13, 'SemiBold', 'navy', 282));
  append(update, updateHead);
  append(update, mText('See the images and one item for review.', 12, 'Regular', 'muted', 310));
  append(c, mLink(update, 'Home / Latest visit report', 'report'));
  append(c, mLink(await button('View my property', 'Primary', 342), 'Home / View my property', 'property'));
  append(c, mText('Sample property and inspection details', 10, 'Regular', 'muted'));
}

// 02 / PROPERTY — monitoring evidence and documents in one place.
{
  const c = mScreen('property', 'Property', 1, 'property');
  mHeader(c, 'Green Meadows', 'home');
  const location = mRow('Property location', 342, 6);
  append(location, icon('pin', 16));
  append(location, mText('Plot 12 · Medchal, Hyderabad', 12, 'Regular', 'muted', 320));
  append(c, location);

  const map = mStack('Property map', 342, 4);
  append(map, mapArt(342, 130));
  append(map, mText('Illustrative boundary · not a legal survey', 10, 'Regular', 'muted'));
  append(c, map);
  const metrics = spread(mRow('Property facts', 342, 16));
  append(metrics, mMetric('PROPERTY TYPE', 'Residential'));
  append(metrics, mMetric('PLOT AREA', '240 sq yd'));
  append(metrics, mMetric('LAST VISIT', '06 Oct 2026', 110));
  append(c, metrics);

  const latest = panel('Latest inspection', 342, 'white', 16, 10);
  const label = spread(mRow('Report heading', 310, 8));
  append(label, mText('Latest inspection', 14, 'SemiBold', 'navy', 164));
  append(label, await badge('Review needed', 'Attention'));
  append(latest, label);
  append(latest, mText('One fence photo needs a closer look.', 12, 'Regular', 'muted', 310));
  append(latest, mLink(await button('Open visit report', 'Primary', 310), 'Property / Open visit report', 'report'));
  append(c, latest);
  append(c, mLink(await button('View property documents', 'Secondary', 342), 'Property / View documents', 'documents'));
  append(c, mLink(await button('Ask about this property', 'Secondary', 342), 'Property / Ask about property', 'request'));
}

// 03 / VISIT REPORT — dates, visual evidence, observations, next action.
{
  const c = mScreen('report', 'Visit report', 2, 'property');
  c.itemSpacing = 12;
  mHeader(c, 'Visit report', 'property');
  const meta = spread(mRow('Inspection metadata', 342, 8));
  const details = mStack('Inspection details', 205, 2);
  append(details, mText('06 Oct 2026', 20, 'SemiBold', 'navy', 205));
  append(details, mText('Green Meadows · Sample visit', 11, 'Regular', 'muted', 205));
  append(meta, details);
  append(meta, await badge('Review needed', 'Attention'));
  append(c, meta);
  const image = mStack('Sample inspection media', 342, 6);
  append(image, photoArt(342, 128));
  append(image, mText('Illustration placeholder · not a site photograph', 10, 'Regular', 'muted'));
  append(c, image);

  const observation = panel('Observation / fence photo', 342, 'amberSoft', 16, 8);
  const observationHead = mRow('Observation heading', 310, 8);
  append(observationHead, icon('alert', 20, '#92600B'));
  append(observationHead, mText('Fence photo to review', 14, 'SemiBold', 'navy', 282));
  append(observation, observationHead);
  append(observation, mText('The sample image needs clarification. Ask the team to confirm the fence condition.', 12, 'Regular', 'text', 310));
  append(c, observation);

  const checklist = panel('Visit checklist', 342, 'white', 16, 10);
  append(checklist, await mMiniStatus('Site photos', 'Added', 'camera', 'Neutral'));
  append(checklist, line(310));
  append(checklist, await mMiniStatus('Fence condition', 'Review', 'land', 'Attention'));
  append(c, checklist);
  append(c, mLink(await button('Ask for a closer look', 'Primary', 342), 'Visit report / Request fence review', 'request'));
  append(c, mText('An observation for review, not a legal finding.', 10, 'Regular', 'muted'));
}

// 04 / DOCUMENTS — preparation state, never an implied legal clearance.
{
  const c = mScreen('documents', 'Documents', 3, 'documents');
  c.itemSpacing = 12;
  mHeader(c, 'Property documents', 'property');
  const intro = mStack('Documents introduction', 342, 4);
  append(intro, mText('Everything in one place.', 22, 'SemiBold', 'navy'));
  append(intro, mText('Green Meadows · Sample document statuses', 11, 'Regular', 'muted'));
  append(c, intro);

  const collection = panel('Property document list', 342, 'white', 16, 16);
  const docs = [
    ['Schedule copy', 'Property reference', 'Received', 'Neutral'],
    ['Encumbrance certificate', 'Document check', 'Pending review', 'Attention'],
    ['Survey sketch', 'Boundary reference', 'Requested', 'Neutral']
  ];
  for (let i = 0; i < docs.length; i++) {
    const [name, type, state, tone] = docs[i];
    const item = mRow('Document / ' + name, 310, 12);
    const glyph = radius(A('Document symbol', 40, 'HORIZONTAL', 0, 0, 'pale'), 12);
    glyph.resize(40, 44);
    glyph.primaryAxisSizingMode = 'FIXED';
    glyph.counterAxisSizingMode = 'FIXED';
    glyph.primaryAxisAlignItems = 'CENTER';
    glyph.counterAxisAlignItems = 'CENTER';
    append(glyph, icon('doc', 22));
    append(item, glyph);
    const copy = mStack('Document details', 258, 3);
    append(copy, mText(name, 13, 'SemiBold', 'navy', 258));
    append(copy, await badge(state, tone));
    append(item, copy);
    append(collection, item);
    if (i < docs.length - 1) append(collection, line(310));
  }
  append(c, collection);
  const support = panel('Document support', 342, 'cream', 16, 8);
  append(support, mText('Need help with a record?', 14, 'SemiBold', 'navy', 310));
  append(support, mText('Request document support or ask about the next step.', 12, 'Regular', 'muted', 310));
  append(c, support);
  append(c, mLink(await button('Request document support', 'Primary', 342), 'Documents / Request support', 'request'));
  append(c, mText('Receipt of a document does not verify its legal status.', 10, 'Regular', 'muted'));
}

// 05 / REQUEST — a prefilled sample concern with attached report context.
{
  const c = mScreen('request', 'Request concern', 4, 'request');
  mHeader(c, 'Ask the team', 'report');
  append(c, mText('Tell us what needs a closer look.', 14, 'Regular', 'muted'));
  append(c, await input('Property', 'Green Meadows · Plot 12', 342));
  append(c, await input('What can we help with?', 'Fence photo review', 342));
  const note = panel('Field / concern details', 342, 'white', 16, 8);
  append(note, mText('Your message', 12, 'Medium', 'navy', 310));
  append(note, mText('Please confirm the fence condition shown in the 06 Oct visit report.', 14, 'Regular', 'text', 310));
  append(c, note);
  const attachment = panel('Attached report reference', 342, 'pale', 12, 0);
  const attached = mRow('Attachment details', 318, 10);
  append(attached, icon('camera', 22));
  const caption = mStack('Attachment caption', 286, 1);
  append(caption, mText('06 Oct visit report attached', 12, 'Medium', 'navy', 286));
  append(caption, mText('Sample report · illustration placeholder', 10, 'Regular', 'muted', 286));
  append(attached, caption);
  append(attachment, attached);
  append(c, attachment);
  append(c, mLink(await button('Send request', 'Primary', 342), 'Request / Send sample request', 'confirmation'));
  append(c, mText('Prototype only. No request is sent to the team.', 10, 'Regular', 'muted'));
}

// 06 / CONFIRMATION — visible progress and a useful return path.
{
  const c = mScreen('confirmation', 'Confirmation', 5, 'request');
  c.itemSpacing = 12;
  mHeader(c, 'Request update', 'request');
  const result = mStack('Confirmation message', 342, 12);
  result.counterAxisAlignItems = 'CENTER';
  const check = radius(A('Success mark', 64, 'HORIZONTAL', 0, 0, 'greenSoft'), 24);
  check.resize(64, 64);
  check.primaryAxisSizingMode = 'FIXED';
  check.counterAxisSizingMode = 'FIXED';
  check.primaryAxisAlignItems = 'CENTER';
  check.counterAxisAlignItems = 'CENTER';
  append(check, icon('check', 34, '#276749'));
  append(result, check);
  const title = mText('Request received.', 24, 'SemiBold', 'navy');
  title.textAlignHorizontal = 'CENTER';
  append(result, title);
  const body = mText('Your concern and visit report are together, ready for the next step.', 13, 'Regular', 'muted', 318);
  body.textAlignHorizontal = 'CENTER';
  append(result, body);
  append(c, result);

  const receipt = panel('Sample request receipt', 342, 'white', 16, 12);
  const receiptHeading = spread(mRow('Request reference', 310, 8));
  append(receiptHeading, mText('LG-1024', 18, 'SemiBold', 'navy', 170));
  append(receiptHeading, await badge('Submitted', 'Positive'));
  append(receipt, receiptHeading);
  append(receipt, line(310));
  append(receipt, mText('Fence photo review', 14, 'SemiBold', 'navy', 310));
  append(receipt, mText('Green Meadows · Plot 12\nSample request · 06 Oct 2026', 12, 'Regular', 'muted', 310));
  append(c, receipt);

  const next = panel('What happens next', 342, 'cream', 16, 8);
  const nextHeading = mRow('Next step heading', 310, 8);
  append(nextHeading, icon('chat', 20));
  append(nextHeading, mText('What happens next', 14, 'SemiBold', 'navy', 282));
  append(next, nextHeading);
  append(next, mText('A coordinator reviews the concern and shares the next update in your request.', 12, 'Regular', 'muted', 310));
  append(c, next);
  append(c, mLink(await button('Back to my property', 'Primary', 342), 'Confirmation / Back to property', 'property'));
  append(c, mText('Sample confirmation · no live request was created', 10, 'Regular', 'muted'));
}

// Resolve target IDs for the caller's prototype wiring pass.
for (const entry of Object.values(links)) {
  if (entry && entry.targetScreen && mobileScreens[entry.targetScreen]) {
    entry.targetId = mobileScreens[entry.targetScreen].id;
  }
}
const mobileBounds = Object.fromEntries(Object.entries(mobileScreens).map(([key, n]) => [key, {
  id: n.id, name: n.name, x: n.x, y: n.y, width: n.width, height: n.height,
  contentHeight: mobileContent[key].height,
  navigationHeight: n.children[n.children.length - 1].height,
  contentFits: mobileContent[key].height + n.children[n.children.length - 1].height <= 844
}]));
return {
  screens: Object.fromEntries(Object.entries(mobileScreens).map(([key, n]) => [key, n.id])),
  links,
  createdNodeIds: [...new Set([...created, ...Object.values(mobileScreens).flatMap(allIds)])],
  bounds: mobileBounds,
  fontFamilies: [...new Set(Object.values(mobileScreens).flatMap(n => n.findAllWithCriteria({types: ['TEXT']})).flatMap(n => n.getStyledTextSegments(['fontName']).map(s => s.fontName.family)))],
  note: 'All maps, inspection images, properties, requests and statuses are sample content. Media illustrations are labeled.'
};
