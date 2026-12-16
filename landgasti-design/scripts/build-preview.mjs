// Generates the preview pages in preview/ from scripts/preview/ and the token files. Run: npm run build
// To change a page, edit scripts/preview/pages/<page>.mjs (or the shared helpers in scripts/preview/lib.mjs).
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadTheme, flatten } from './lib/tokens.mjs';
import { page } from './preview/lib.mjs';
import index from './preview/pages/index.mjs';
import colours from './preview/pages/colours.mjs';
import basics from './preview/pages/basics.mjs';
import forms from './preview/pages/forms.mjs';
import navigation from './preview/pages/navigation.mjs';
import mobile from './preview/pages/mobile.mjs';
import feedback from './preview/pages/feedback.mjs';
import data from './preview/pages/data.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const resolverPath = join(root, 'tokens', 'land-gasti.resolver.json');
const themes = {};
for (const t of ['light', 'dark']) {
  const tree = loadTheme(resolverPath, t);
  themes[t] = { tree, color: Object.fromEntries(flatten(tree, 'color').map((x) => [x.name, x])) };
}

const pages = [index, colours({ themes, header: 'Generated from tokens/ by npm run build.' }), basics, forms, navigation, mobile, feedback, data];
const ids = new Set();
for (const p of pages) {
  const html = page(p);
  // Guard: ids must be unique within a page (the dark copies get a -dk suffix at runtime).
  ids.clear();
  for (const [, id] of html.matchAll(/\sid="([^"]+)"/g)) {
    if (ids.has(id)) throw new Error(`${p.file}: duplicate id "${id}"`);
    ids.add(id);
  }
  writeFileSync(join(root, 'preview', p.file), html);
  console.log(`  wrote preview/${p.file}`);
}
