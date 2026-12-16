// Loads the DTCG 2025.10 token files through the resolver and resolves aliases.
// No dependencies, so it runs anywhere Node 20+ runs (Windows, macOS, Linux).
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));

function deepMerge(target, source) {
  for (const [k, v] of Object.entries(source)) {
    if (v && typeof v === 'object' && !Array.isArray(v) && !('$value' in v) && target[k] && typeof target[k] === 'object') {
      deepMerge(target[k], v);
    } else {
      target[k] = structuredClone(v);
    }
  }
  return target;
}

function loadSources(sources, baseDir) {
  const tree = {};
  for (const s of sources) {
    const doc = s.$ref ? readJson(join(baseDir, s.$ref)) : s;
    deepMerge(tree, doc);
  }
  return tree;
}

/** Returns the merged token tree for one theme ("light" | "dark"), following the resolver's resolutionOrder. */
export function loadTheme(resolverPath, theme) {
  const resolver = readJson(resolverPath);
  if (resolver.version !== '2025.10') throw new Error(`Unsupported resolver version ${resolver.version}`);
  const baseDir = dirname(resolverPath);
  const tree = {};
  for (const step of resolver.resolutionOrder) {
    const [, kind, name] = step.$ref.split('/'); // "#/sets/x" or "#/modifiers/y"
    if (kind === 'sets') deepMerge(tree, loadSources(resolver.sets[name].sources, baseDir));
    else if (kind === 'modifiers') {
      const mod = resolver.modifiers[name];
      const ctx = mod.contexts[theme] ?? mod.contexts[mod.default];
      if (!ctx) throw new Error(`No context "${theme}" in modifier ${name}`);
      deepMerge(tree, loadSources(ctx, baseDir));
    }
  }
  return tree;
}

function getPath(tree, path) {
  return path.split('.').reduce((node, key) => (node == null ? undefined : node[key]), tree);
}

/** Resolves "{a.b.c}" aliases anywhere inside a value. Throws on a broken or circular reference. */
export function resolveValue(tree, value, seen = []) {
  if (typeof value === 'string') {
    const m = value.match(/^\{([^}]+)\}$/);
    if (!m) return value;
    if (seen.includes(m[1])) throw new Error(`Circular reference: ${[...seen, m[1]].join(' -> ')}`);
    const target = getPath(tree, m[1]);
    if (!target || !('$value' in target)) throw new Error(`Broken reference {${m[1]}}`);
    return resolveValue(tree, target.$value, [...seen, m[1]]);
  }
  if (Array.isArray(value)) return value.map((v) => resolveValue(tree, v, seen));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolveValue(tree, v, seen)]));
  }
  return value;
}

/** Walks a group and returns [{ path, name, type, value, description }] with aliases resolved and $type inherited. */
export function flatten(tree, rootPath) {
  const out = [];
  const walk = (node, path, inheritedType) => {
    const type = node.$type ?? inheritedType;
    if ('$value' in node) {
      out.push({ path, name: path.split('.').slice(1).join('-'), type, value: resolveValue(tree, node.$value), raw: node.$value, description: node.$description, extensions: node.$extensions });
      return;
    }
    for (const [k, v] of Object.entries(node)) if (!k.startsWith('$') && v && typeof v === 'object') walk(v, `${path}.${k}`, type);
  };
  walk(getPath(tree, rootPath), rootPath, getPath(tree, rootPath)?.$type);
  return out;
}

/** DTCG color object -> CSS string (#rrggbb, or rgb(... / a) when alpha < 1). */
export function cssColor(c) {
  if (typeof c === 'string') return c;
  const [r, g, b] = c.components.map((x) => Math.round(x * 255));
  if (c.alpha != null && c.alpha < 1) return `rgb(${r} ${g} ${b} / ${c.alpha})`;
  return (c.hex ?? `#${[r, g, b].map((x) => x.toString(16).padStart(2, '0')).join('')}`).toUpperCase();
}

export const dimToCss = (d) => (typeof d === 'object' ? `${d.value}${d.unit}` : String(d));

/** WCAG 2.x relative luminance and contrast ratio, with alpha blended over the background. */
export function contrast(fg, bg) {
  const rgb = (c) => [...c.components];
  const blend = (top, under) => {
    const a = top.alpha ?? 1;
    return rgb(top).map((v, i) => v * a + under[i] * (1 - a));
  };
  const lum = (v) => {
    const f = (x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
    return 0.2126 * f(v[0]) + 0.7152 * f(v[1]) + 0.0722 * f(v[2]);
  };
  const b = rgb(bg);
  const f = blend(fg, b);
  const [l1, l2] = [lum(f), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}
