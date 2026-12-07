#!/usr/bin/env node
// lint.mjs: deterministic checks for the web-design skill.
// Static, dependency-free heuristics over HTML, CSS and component files.
// Severity: floor (never ship), slop (enforced AI-look bans), check (needs judgment), finish (polish).
//
// Usage:
//   node lint.mjs <file-or-dir> [...more] [--json] [--allow id1,id2]
//
// --allow  suppresses rule IDs the user explicitly unlocked (e.g. --allow slop/default-font).
// Exit code: 1 if any floor or slop finding remains, 0 otherwise, 2 on usage error.

import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
  console.log(`Usage: node lint.mjs <file-or-dir> [...] [--json] [--allow id1,id2]
Checks HTML, CSS, JSX/TSX, Vue, Svelte and Astro files against the floor and slop rules.`);
  process.exit(args.length === 0 ? 2 : 0);
}

const asJson = args.includes('--json');
const allowIdx = args.indexOf('--allow');
const allowed = new Set(allowIdx >= 0 && args[allowIdx + 1] ? args[allowIdx + 1].split(',').map((s) => s.trim()) : []);
const targets = args.filter((a, i) => !a.startsWith('--') && !(allowIdx >= 0 && i === allowIdx + 1));

const MARKUP_EXT = new Set(['.html', '.htm', '.jsx', '.tsx', '.vue', '.svelte', '.astro']);
const STYLE_EXT = new Set(['.css', '.scss', '.sass', '.less']);
const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', 'build', '.next', 'out', '.web-design', 'coverage', '.cache']);

// ---------- file collection ----------
function collect(p, acc) {
  let st;
  try { st = fs.statSync(p); } catch { console.error(`lint: cannot read ${p}`); process.exitCode = 2; return; }
  if (st.isDirectory()) {
    for (const name of fs.readdirSync(p)) {
      if (SKIP_DIRS.has(name)) continue;
      collect(path.join(p, name), acc);
    }
  } else {
    const ext = path.extname(p).toLowerCase();
    if (MARKUP_EXT.has(ext) || STYLE_EXT.has(ext)) acc.push(p);
  }
}
const files = [];
for (const t of targets) collect(t, files);
if (files.length === 0) {
  console.error('lint: no HTML, CSS or component files found in the given paths.');
  process.exit(2);
}

// ---------- helpers ----------
const findings = [];
const reported = new Set();
function report(severity, id, file, line, message) {
  if (allowed.has(id)) return;
  const k = `${id}|${file}|${line}`;
  if (reported.has(k)) return;
  reported.add(k);
  findings.push({ severity, id, file, line, message });
}
function lineAt(text, index) {
  let line = 1;
  for (let i = 0; i < index && i < text.length; i++) if (text.charCodeAt(i) === 10) line++;
  return line;
}
// Replace matches with spaces, keeping newlines, so line numbers survive.
function mask(text, re) {
  return text.replace(re, (m) => m.replace(/[^\n]/g, ' '));
}
function allMatches(text, re) {
  const out = [];
  const g = new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g');
  let m;
  while ((m = g.exec(text)) !== null) {
    out.push(m);
    if (m[0].length === 0) g.lastIndex++;
  }
  return out;
}

// ---------- color parsing ----------
function hexToRgb(hex) {
  let h = hex.replace('#', '');
  if (h.length === 3 || h.length === 4) h = h.split('').map((c) => c + c).join('');
  if (h.length !== 6 && h.length !== 8) return null;
  const n = parseInt(h.slice(0, 6), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function hslToRgb(h, s, l) {
  h = ((h % 360) + 360) % 360; s /= 100; l /= 100;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0, g = 0, b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
}
function rgbToHsl([r, g, b]) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0, s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
    else if (max === g) h = ((b - r) / d + 2) * 60;
    else h = ((r - g) / d + 4) * 60;
  }
  return [h, s, l];
}
const COLOR_RE = /#[0-9a-fA-F]{3,8}\b|rgba?\(\s*[\d.]+[\s,]+[\d.]+[\s,]+[\d.]+[^)]*\)|hsla?\(\s*-?[\d.]+(?:deg)?[\s,]+[\d.]+%[\s,]+[\d.]+%[^)]*\)/g;
function parseColor(str) {
  if (str.startsWith('#')) return hexToRgb(str);
  const nums = str.match(/-?[\d.]+/g)?.map(Number);
  if (!nums || nums.length < 3) return null;
  if (str.startsWith('rgb')) return nums.slice(0, 3).map((v) => Math.max(0, Math.min(255, Math.round(v))));
  if (str.startsWith('hsl')) return hslToRgb(nums[0], nums[1], nums[2]);
  return null;
}
function dist(a, b) {
  return Math.sqrt((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2);
}

// ---------- per-file preparation ----------
// For each file: css (style text), markup (markup with <style>/<script> masked), text (visible-ish text).
const prepared = files.map((file) => {
  const raw = fs.readFileSync(file, 'utf8');
  const ext = path.extname(file).toLowerCase();
  let css = '';
  let markup = '';
  if (STYLE_EXT.has(ext)) {
    css = raw;
  } else {
    // keep CSS from <style> blocks at their original positions (rest masked)
    css = raw.replace(/[\s\S]/g, (c) => (c === '\n' ? '\n' : ' '));
    for (const m of allMatches(raw, /<style[^>]*>([\s\S]*?)<\/style>/i)) {
      const start = m.index + m[0].indexOf(m[1]);
      css = css.slice(0, start) + m[1] + css.slice(start + m[1].length);
    }
    // inline style="..." attributes count as CSS too
    for (const m of allMatches(raw, /style\s*=\s*"([^"]*)"/i)) {
      const start = m.index + m[0].indexOf(m[1]);
      css = css.slice(0, start) + m[1] + css.slice(start + m[1].length);
    }
    markup = mask(raw, /<style[^>]*>[\s\S]*?<\/style>/gi);
    markup = mask(markup, /<script[^>]*>[\s\S]*?<\/script>/gi);
    markup = mask(markup, /<!--[\s\S]*?-->/g);
  }
  const cssNoComments = mask(css, /\/\*[\s\S]*?\*\//g);
  // visible text: markup with tags masked
  const text = markup ? mask(markup, /<[^>]+>/g) : '';
  return { file, ext, raw, css: cssNoComments, markup, text };
});

const allCss = prepared.map((p) => p.css).join('\n');
const allMarkup = prepared.map((p) => p.markup).join('\n');
const hasMarkup = prepared.some((p) => p.markup);
const anyMarkupFile = prepared.find((p) => p.markup) || prepared[0];

// class attribute tokens (HTML class=, JSX className=)
function classAttrs(markup) {
  return allMatches(markup, /\bclass(?:Name)?\s*=\s*(?:"([^"]*)"|'([^']*)'|\{`([^`]*)`\})/).map((m) => ({ index: m.index, value: m[1] ?? m[2] ?? m[3] ?? '' }));
}

// ---------- FLOOR: project-level ----------
const hasFocusVisible = /:focus-visible|:focus\b|focus-visible:|focus:ring|focus:outline-(?!none)/.test(allCss + allMarkup);
const hasInteractive = /<(a|button|input|select|textarea)\b/i.test(allMarkup);
if (hasMarkup && hasInteractive && !hasFocusVisible) {
  report('floor', 'floor/no-focus-style', anyMarkupFile.file, 1, 'No :focus-visible (or :focus) styles anywhere. Keyboard users cannot see where they are.');
}
const hasMotion = /\btransition\s*:|\btransition-property\s*:|@keyframes|\banimation\s*:|\banimation-name\s*:/.test(allCss) || /\b(transition|animate-)[\w-]*/.test(classAttrs(allMarkup).map((c) => c.value).join(' '));
const handlesReducedMotion = /prefers-reduced-motion|motion-safe:|motion-reduce:/.test(allCss + allMarkup + prepared.map((p) => p.raw).join('\n'));
if (hasMotion && !handlesReducedMotion) {
  report('floor', 'floor/no-reduced-motion', anyMarkupFile.file, 1, 'Animations or transitions exist but nothing handles prefers-reduced-motion.');
}

// font families
const families = new Map(); // normalized -> {file,line}
const GENERIC = new Set(['serif', 'sans-serif', 'monospace', 'cursive', 'fantasy', 'system-ui', 'ui-sans-serif', 'ui-serif', 'ui-monospace', 'ui-rounded', 'inherit', 'initial', 'unset', 'emoji', 'math', 'fangsong', '-apple-system', 'blinkmacsystemfont']);
for (const p of prepared) {
  for (const m of allMatches(p.css, /font-family\s*:\s*([^;}{]+)/i)) {
    const first = m[1].split(',')[0].trim().replace(/["']/g, '');
    const norm = first.toLowerCase();
    if (!first || norm.startsWith('var(') || GENERIC.has(norm)) continue;
    if (!families.has(norm)) families.set(norm, { name: first, file: p.file, line: lineAt(p.css, m.index) });
  }
  for (const m of allMatches(p.raw, /fonts\.googleapis\.com\/css2?\?([^"'\s>]+)/)) {
    for (const fm of allMatches(m[1], /family=([^&:;]+)/)) {
      const name = decodeURIComponent(fm[1].replace(/\+/g, ' ')).trim();
      const norm = name.toLowerCase();
      if (!families.has(norm)) families.set(norm, { name, file: p.file, line: lineAt(p.raw, m.index) });
    }
  }
}
{
  const list = [...families.values()];
  const mono = list.filter((f) => /mono|code|courier/i.test(f.name));
  const limit = mono.length > 0 ? 3 : 2;
  if (list.length > limit) {
    report('floor', 'floor/font-families', list[0].file, list[0].line, `${list.length} font families in use (${list.map((f) => f.name).join(', ')}). Keep to two, or three if one is a monospace utility.`);
  }
}

// raw colors outside :root
{
  let outside = 0; let first = null;
  for (const p of prepared) {
    // mask :root blocks (including inside media queries) and @font-face
    const css = mask(mask(p.css, /:root\s*(?:\[[^\]]*\])?\s*\{[^}]*\}/g), /\[data-theme[^\]]*\]\s*\{[^}]*\}/g);
    for (const m of allMatches(css, COLOR_RE)) {
      outside++;
      if (!first) first = { file: p.file, line: lineAt(css, m.index) };
    }
  }
  if (outside > 6) {
    report('floor', 'floor/raw-color', first.file, first.line, `${outside} raw color values outside :root. Define colors as custom properties in :root and reference them with var().`);
  }
}

// ---------- per-file checks ----------
const BUZZWORDS = ['elevate', 'unlock', 'unleash', 'supercharge', 'seamless', 'seamlessly', 'effortless', 'effortlessly', 'revolutionize', 'revolutionise', 'game-changer', 'game changer', 'cutting-edge', 'next-level', 'empower', 'leverage', 'robust', 'harness', 'transform your', 'in today\'s fast-paced', 'take it to the next level'];
const DEFAULT_FONTS = ['inter', 'roboto', 'arial', 'helvetica', 'helvetica neue', 'open sans', 'poppins', 'space grotesk', 'segoe ui'];
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);

const shadowCounts = new Map();
let eyebrowCount = 0; let eyebrowFirst = null;
let revealCount = 0; let revealFirst = null;
let middotCount = 0; let middotFirst = null;
let sectionNumCount = 0; let sectionNumFirst = null;
let violetHits = []; const colorsSeen = [];

for (const p of prepared) {
  const { file, ext, css, markup, text, raw } = p;
  const isHtmlDoc = (ext === '.html' || ext === '.htm') && /<html[\s>]/i.test(raw);

  // --- CSS checks ---
  for (const m of allMatches(css, /transition(?:-property)?\s*:\s*all\b/i)) report('floor', 'floor/transition-all', file, lineAt(css, m.index), '`transition: all` animates properties you did not mean to. List the properties.');
  for (const m of allMatches(css, /outline\s*:\s*(?:none|0)\b/i)) {
    if (!hasFocusVisible) report('floor', 'floor/focus-removed', file, lineAt(css, m.index), 'Focus outline removed with no :focus-visible replacement.');
  }
  for (const m of allMatches(css, /@keyframes\s+[\w-]+\s*\{([\s\S]*?\})\s*\}/)) {
    if (/(^|[\s;{])(width|height|top|left|right|bottom|margin[\w-]*|padding[\w-]*)\s*:/.test(m[1])) report('floor', 'floor/animate-layout', file, lineAt(css, m.index), 'Keyframes animate a layout property (width/height/top/left/margin/padding). Animate transform, opacity, filter or clip-path.');
  }
  for (const m of allMatches(css, /transition(?:-property)?\s*:\s*([^;}]+)/i)) {
    if (/(^|[\s,])(width|height|top|left|right|bottom|margin|padding)\b/.test(m[1])) report('floor', 'floor/animate-layout', file, lineAt(css, m.index), 'Transition on a layout property. Use transform or opacity.');
  }
  for (const m of allMatches(css, /background-clip\s*:\s*text/i)) report('slop', 'slop/gradient-text', file, lineAt(css, m.index), 'Gradient text (background-clip: text). Use weight, size or a solid color.');
  for (const m of allMatches(css, /backdrop-filter\s*:\s*[^;]*blur/i)) report('check', 'slop/glass', file, lineAt(css, m.index), 'Backdrop blur (glass). Allowed only where it sits over imagery; remove if decorative.');
  for (const m of allMatches(css, /filter\s*:\s*blur\(\s*(\d+(?:\.\d+)?)px/i)) {
    if (Number(m[1]) >= 40) report('slop', 'slop/blob', file, lineAt(css, m.index), `Heavy blur (${m[1]}px) looks like a background blob or orb. Use a real image or composition.`);
  }
  for (const m of allMatches(css, /scale\(\s*0\s*\)|scale\s*:\s*0\s*[;}]/)) report('slop', 'slop/scale-zero', file, lineAt(css, m.index), 'Animating from scale(0). Start from scale(0.95) with opacity 0.');
  for (const m of allMatches(css, /box-shadow\s*:\s*([^;}]+)/i)) {
    const v = m[1].trim().replace(/\s+/g, ' ').toLowerCase();
    if (v === 'none' || v.startsWith('var(') || v.startsWith('inset')) continue;
    const e = shadowCounts.get(v) || { count: 0, file, line: lineAt(css, m.index) };
    e.count++; shadowCounts.set(v, e);
  }
  // rules: eyebrow (uppercase + tracking) and side stripe (border-left + radius)
  for (const m of allMatches(css, /([^{}]+)\{([^{}]*)\}/)) {
    const sel = m[1].trim(); const body = m[2];
    const ruleLine = lineAt(css, m.index + (m[1].length - m[1].trimStart().length));
    if (/text-transform\s*:\s*uppercase/i.test(body)) {
      const ls = body.match(/letter-spacing\s*:\s*([\d.]+)(em|px|rem)/i);
      const isTracked = ls && ((ls[2] === 'em' || ls[2] === 'rem') ? Number(ls[1]) >= 0.08 : Number(ls[1]) >= 1.5);
      if (isTracked && !/\b(button|btn|nav|th|kbd)\b/i.test(sel)) {
        eyebrowCount++; if (!eyebrowFirst) eyebrowFirst = { file, line: ruleLine, sel };
      }
    }
    const bl = body.match(/border-left\s*:\s*(\d+)px\s+solid/i) || body.match(/border-left-width\s*:\s*(\d+)px/i);
    if (bl && Number(bl[1]) >= 2 && /border-radius\s*:\s*(?!0[;\s}])/i.test(body)) report('slop', 'slop/side-stripe', file, ruleLine, `Colored bar down one side of a rounded box (${sel}). Use a full border, a tint or a leading label.`);
    // default fonts as a face (skip code/pre selectors)
    const ff = body.match(/font-family\s*:\s*([^;}]+)/i);
    if (ff && !/\b(code|pre|kbd|samp)\b/i.test(sel)) {
      const first = ff[1].split(',')[0].trim().replace(/["']/g, '').toLowerCase();
      if (DEFAULT_FONTS.includes(first) || (first === 'system-ui' || first === '-apple-system' || first === 'sans-serif')) {
        report('slop', 'slop/default-font', file, ruleLine, `Default font as a face: ${ff[1].split(',')[0].trim()} (${sel}). Choose faces for the subject.`);
      }
    }
  }
  // custom properties that define fonts in :root
  for (const m of allMatches(css, /--[\w-]*font[\w-]*\s*:\s*([^;}]+)/i)) {
    const first = m[1].split(',')[0].trim().replace(/["']/g, '').toLowerCase();
    if (DEFAULT_FONTS.includes(first)) report('slop', 'slop/default-font', file, lineAt(css, m.index), `Font token set to a default face: ${m[1].split(',')[0].trim()}.`);
  }
  // colors
  for (const m of allMatches(css, COLOR_RE)) {
    const rgb = parseColor(m[0]);
    if (!rgb) continue;
    const [h, s, l] = rgbToHsl(rgb);
    colorsSeen.push({ rgb, h, s, l, file, line: lineAt(css, m.index), str: m[0] });
    if (h >= 236 && h <= 300 && s >= 0.4 && l >= 0.25 && l <= 0.85) violetHits.push({ file, line: lineAt(css, m.index), str: m[0] });
  }

  // --- markup checks ---
  if (markup) {
    const classes = classAttrs(markup);
    for (const c of classes) {
      const v = ` ${c.value} `;
      const line = lineAt(markup, c.index);
      // Tailwind arbitrary colors, e.g. bg-[#F4F1EA]
      for (const am of allMatches(c.value, /\[(#[0-9a-fA-F]{3,8})\]/)) {
        const rgb = hexToRgb(am[1]); if (!rgb) continue;
        const [h, s, l] = rgbToHsl(rgb);
        colorsSeen.push({ rgb, h, s, l, file, line, str: am[1] });
        if (h >= 236 && h <= 300 && s >= 0.4 && l >= 0.25 && l <= 0.85) violetHits.push({ file, line, str: am[1] });
      }
      if (/\stransition-all\s/.test(v)) report('floor', 'floor/transition-all', file, line, 'Tailwind `transition-all`. Use transition-colors, transition-transform or transition-opacity.');
      if (/\s(focus:)?outline-none\s/.test(v) && !hasFocusVisible) report('floor', 'floor/focus-removed', file, line, '`outline-none` with no focus-visible replacement.');
      if (/\s(bg-clip-text)\s/.test(v)) report('slop', 'slop/gradient-text', file, line, 'Gradient text (bg-clip-text).');
      if (/\s(from|via|to|bg|text|border|ring|shadow|fill|stroke)-(violet|purple|indigo|fuchsia)-\d{2,3}/.test(v)) violetHits.push({ file, line, str: c.value.match(/(from|via|to|bg|text|border|ring|shadow|fill|stroke)-(violet|purple|indigo|fuchsia)-\d{2,3}/)[0] });
      if (/\sbackdrop-blur(-\w+)?\s/.test(v)) report('check', 'slop/glass', file, line, 'Backdrop blur (glass). Allowed only over imagery.');
      if (/\sblur-(2xl|3xl)\s/.test(v)) report('slop', 'slop/blob', file, line, 'Heavy blur class; looks like a background blob.');
      if (/\sscale-0\s/.test(v)) report('slop', 'slop/scale-zero', file, line, 'scale-0 entrance. Start from scale-95 with opacity-0.');
      if (/\suppercase\s/.test(v) && /\stracking-(wide|wider|widest|\[[\d.]+(em|px)\])\s/.test(v)) { eyebrowCount++; if (!eyebrowFirst) eyebrowFirst = { file, line, sel: 'uppercase + tracking' }; }
      if (/\s(eyebrow|kicker|overline|pretitle|pre-title)[\w-]*\s/i.test(v)) { eyebrowCount++; if (!eyebrowFirst) eyebrowFirst = { file, line, sel: c.value }; }
      if (/\sborder-l-(2|4|8|\[\d+px\])\s/.test(v) && /\srounded/.test(v)) report('slop', 'slop/side-stripe', file, line, 'Side stripe on a rounded box.');
      if (/\s(fade-?up|fade-?in-?up|reveal|animate-on-scroll|aos-\w+)\s/i.test(v)) { revealCount++; if (!revealFirst) revealFirst = { file, line }; }
      const sh = v.match(/\sshadow(-sm|-md|-lg|-xl|-2xl)?\s/);
      if (sh) { const key = `tailwind ${sh[0].trim()}`; const e = shadowCounts.get(key) || { count: 0, file, line }; e.count++; shadowCounts.set(key, e); }
      if (/\sfont-(inter|roboto|poppins)\s/i.test(v)) report('slop', 'slop/default-font', file, line, 'Default font class.');
    }
    for (const m of allMatches(markup, /\sdata-aos\s*=/)) { revealCount++; if (!revealFirst) revealFirst = { file, line: lineAt(markup, m.index) }; }

    // images
    for (const m of allMatches(markup, /<img\b[^>]*>/i)) {
      const tag = m[0]; const line = lineAt(markup, m.index);
      if (!/\balt\s*=/.test(tag)) report('floor', 'floor/img-alt', file, line, '<img> without alt. Use alt="" for decorative images.');
      if (!(/\bwidth\s*=/.test(tag) && /\bheight\s*=/.test(tag)) && !/aspect-ratio|aspect-/.test(tag) && !/\bfill\b/.test(tag)) report('floor', 'floor/img-dimensions', file, line, '<img> without width and height (or aspect-ratio). Causes layout shift.');
    }
    // placeholders
    for (const m of allMatches(markup, /lorem ipsum|placehold\.co|placeholder\.com|via\.placeholder|dummyimage\.com|>\s*image here\s*</i)) report('floor', 'floor/placeholder', file, lineAt(markup, m.index), `Placeholder content: "${m[0].replace(/[<>]/g, '').trim()}".`);
    // headline accent word
    const cssTargetsH1Inline = /h1[^{,]*\s(span|em|i|mark|strong|b)\b[^{]*\{/i.test(allCss);
    for (const m of allMatches(markup, /<h1\b[^>]*>([\s\S]*?)<\/h1>/i)) {
      if (/<(em|i|mark)\b|<span[^>]*(italic|accent|highlight|gradient|serif|text-\[?#|color\s*:|font-style)/i.test(m[1]) || (cssTargetsH1Inline && /<(span|strong|b)\b/i.test(m[1]))) report('slop', 'slop/headline-accent-word', file, lineAt(markup, m.index), 'Headline has a word set in a different style (italic, accent color or serif). Let the whole headline carry the weight.');
    }
    // inputs without labels
    if (/\.(html?|jsx|tsx|vue|svelte|astro)$/.test(file)) {
      for (const m of allMatches(markup, /<(input|select|textarea)\b[^>]*>/i)) {
        const tag = m[0];
        if (/type\s*=\s*["'](hidden|submit|button|reset|image)["']/i.test(tag)) continue;
        if (/aria-label(ledby)?\s*=/.test(tag)) continue;
        const id = tag.match(/\bid\s*=\s*["']([^"']+)["']/);
        if (id && new RegExp(`(for|htmlFor)\\s*=\\s*["']${id[1].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["']`).test(markup)) continue;
        const before = markup.slice(0, m.index);
        const lastOpen = before.lastIndexOf('<label'); const lastClose = before.lastIndexOf('</label');
        if (lastOpen > lastClose) continue;
        report('floor', 'floor/input-label', file, lineAt(markup, m.index), `<${m[1]}> without a visible label (label for=id, a wrapping label, or aria-label).`);
      }
    }
    // nested cards (light tag-stack parse)
    {
      const stack = [];
      for (const m of allMatches(markup, /<\/?([a-zA-Z][\w-]*)\b([^>]*?)(\/?)>/)) {
        const name = m[1].toLowerCase(); const closing = m[0].startsWith('</');
        if (closing) {
          const i = stack.map((s) => s.name).lastIndexOf(name);
          if (i >= 0) stack.length = i;
          continue;
        }
        if (VOID.has(name) || m[3] === '/') continue;
        const cls = (m[2].match(/class(?:Name)?\s*=\s*["'{`]+([^"'`}]*)/) || [])[1] || '';
        const isCard = /(^|\s|-)card(\s|$|-)/i.test(cls) && !/card-(body|header|footer|title|text|content|img|image|media|icon|meta)/i.test(cls);
        if (isCard && stack.some((s) => s.card)) report('slop', 'slop/nested-cards', file, lineAt(markup, m.index), 'A card nested inside another card. Use one container level.');
        stack.push({ name, card: isCard });
      }
    }
    // HTML document checks
    if (isHtmlDoc) {
      const htmlTag = raw.match(/<html\b[^>]*>/i);
      if (htmlTag && !/\blang\s*=/.test(htmlTag[0])) report('floor', 'floor/html-lang', file, lineAt(raw, htmlTag.index), '<html> without lang attribute.');
      if (!/<meta[^>]+name\s*=\s*["']viewport["']/i.test(raw)) report('floor', 'floor/viewport', file, 1, 'Missing <meta name="viewport" content="width=device-width, initial-scale=1">.');
      const h1s = allMatches(markup, /<h1\b/i).length;
      if (h1s !== 1) report('floor', 'floor/h1-count', file, 1, `Page has ${h1s} <h1> elements; use exactly one.`);
    }
    // text checks
    for (const m of allMatches(text, /\p{Extended_Pictographic}/u)) {
      if (/[\u00a9\u00ae\u2122]/.test(m[0])) continue;
      report('slop', m[0] === '\u2728' ? 'slop/sparkle' : 'slop/emoji', file, lineAt(text, m.index), `Emoji in page text: ${m[0]}. Use an icon set or nothing.`);
    }
    for (const m of allMatches(text, /\bAI[- ]powered\b/i)) report('slop', 'slop/sparkle', file, lineAt(text, m.index), '"AI-powered" badge copy. Say what it does.');
    for (const m of allMatches(text, /\S\s+[·•]\s+\S/)) { middotCount++; if (!middotFirst) middotFirst = { file, line: lineAt(text, m.index) }; }
    for (const m of allMatches(markup, /(learn more|read more|see more|get started|explore)\s*(→|-&gt;|&rarr;)/i)) { middotCount++; if (!middotFirst) middotFirst = { file, line: lineAt(markup, m.index) }; }
    for (const m of allMatches(markup, />\s*0[1-9]\s*[./)—–-]?\s*</)) { sectionNumCount++; if (!sectionNumFirst) sectionNumFirst = { file, line: lineAt(markup, m.index) }; }
    const lowerText = text.toLowerCase();
    for (const w of BUZZWORDS) {
      const re = new RegExp(`\\b${w.replace(/[-']/g, (c) => `\\${c}`)}\\b`, 'gi');
      for (const m of allMatches(lowerText, re)) report('slop', 'slop/buzzword', file, lineAt(text, m.index), `Buzzword in copy: "${w}". Say something specific.`);
    }
  }
}

// ---------- aggregated slop checks ----------
if (violetHits.length) {
  const f = violetHits[0];
  report('slop', 'slop/violet', f.file, f.line, `Violet/purple/indigo color used ${violetHits.length}× (first: ${f.str}). Take the palette from the direction's world.`);
}
{
  const cream = colorsSeen.find((c) => dist(c.rgb, [0xf4, 0xf1, 0xea]) < 14);
  const terracotta = colorsSeen.find((c) => dist(c.rgb, [0xd9, 0x77, 0x57]) < 36);
  if (cream && terracotta) report('slop', 'slop/cream-terracotta', cream.file, cream.line, `Cream ground (${cream.str}) with terracotta accent (${terracotta.str}): the "tasteful" model default.`);
}
{
  const nearBlack = colorsSeen.find((c) => c.l < 0.09 && c.l > 0.005 && c.s < 0.15);
  const acid = colorsSeen.find((c) => (c.h >= 65 && c.h <= 150 && c.s >= 0.7 && c.l >= 0.45 && c.l <= 0.7) || (c.h >= 2 && c.h <= 20 && c.s >= 0.8 && c.l >= 0.45 && c.l <= 0.62));
  if (nearBlack && acid) report('slop', 'slop/near-black-acid', nearBlack.file, nearBlack.line, `Near-black ground (${nearBlack.str}) with an acid accent (${acid.str}): the "dev tool" default.`);
}
for (const [value, e] of shadowCounts) {
  if (e.count >= 4) report('slop', 'slop/same-shadow', e.file, e.line, `The same shadow is used ${e.count}× (${value.slice(0, 60)}). Pick one depth strategy and vary it with intent.`);
}
if (eyebrowCount >= 2) report('slop', 'slop/eyebrow', eyebrowFirst.file, eyebrowFirst.line, `${eyebrowCount} small tracked ALL-CAPS labels (eyebrows), first: ${eyebrowFirst.sel}. At most one per page, carrying real information.`);
if (revealCount >= 4) report('slop', 'slop/scroll-fade-all', revealFirst.file, revealFirst.line, `${revealCount} elements fade/slide in on scroll. Keep one orchestrated moment.`);
if (middotCount >= 2) report('slop', 'slop/middot', middotFirst.file, middotFirst.line, `${middotCount} middle-dot meta strings or arrow-glued links. Use real words.`);
if (sectionNumCount >= 2) report('slop', 'slop/section-numbers', sectionNumFirst.file, sectionNumFirst.line, `${sectionNumCount} section numbers (01, 02...). Number only real sequences.`);

// ---------- output ----------
const order = { floor: 0, slop: 1, check: 2, finish: 3 };
findings.sort((a, b) => order[a.severity] - order[b.severity] || a.file.localeCompare(b.file) || a.line - b.line);
const counts = findings.reduce((acc, f) => ((acc[f.severity] = (acc[f.severity] || 0) + 1), acc), {});

if (asJson) {
  console.log(JSON.stringify({ files: files.length, counts, findings }, null, 2));
} else {
  if (findings.length === 0) {
    console.log(`lint: ${files.length} file(s) checked, no findings.`);
  } else {
    for (const f of findings) console.log(`${f.severity.padEnd(6)} ${f.id.padEnd(26)} ${path.relative(process.cwd(), f.file)}:${f.line}  ${f.message}`);
    console.log(`\nlint: ${files.length} file(s): ${counts.floor || 0} floor, ${counts.slop || 0} slop, ${counts.check || 0} check.`);
    if (counts.floor || counts.slop) console.log('Fix every floor and slop finding. Use --allow <id> only for items the user explicitly asked for.');
  }
}
process.exit(counts.floor || counts.slop ? 1 : 0);
