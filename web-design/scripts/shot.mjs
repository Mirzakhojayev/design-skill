#!/usr/bin/env node
// shot.mjs: screenshots plus all automated checks for the web-design skill.
// It checks the page as the browser renders it, so it works the same for a single HTML file,
// React, Vue, Svelte, Tailwind or anything else: point it at the file or at the dev-server URL.
// Needs Playwright (npm install in this folder) and Chromium (npx playwright install chromium),
// or a local Chrome/Edge, which it tries automatically.
//
// Usage:
//   node shot.mjs <file-or-url> [--out dir] [--widths 1440,390] [--hero] [--wait ms] [--allow id,id] [--json]
//   node shot.mjs --sheet <sketch-a> <sketch-b> [<sketch-c> ...] [--out dir] [--wait ms]
//
//   --sheet   compare sketches: writes sheet.png (each sketch's first screen at 1440 and 390,
//             side by side, labelled A, B, C...) and thumbs.png (the same at thumbnail size,
//             for the thumbnail test). No checks are run on sketches.
//
//   --out     where screenshots and audit.json go (default .web-design/shots)
//   --widths  comma-separated viewport widths (default 1440,390)
//   --hero    first screen only
//   --wait    extra milliseconds after load for entrance animations (default 1200)
//   --allow   rule IDs the user explicitly asked for (e.g. slop/violet), not reported
//
// Screenshots: hero-<w>.png (with --hero), otherwise fold-<w>.png (first screen),
// screen-<w>-<n>.png (one per screen height, scrolled like a visitor, so scroll-driven
// sections render) and full-<w>.png (whole page, for an overview only).
//
// Exit code: 1 if any floor or slop finding, 0 otherwise, 2 on setup error.

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const args = process.argv.slice(2);
if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
  console.log('Usage: node shot.mjs <file-or-url> [--out dir] [--widths 1440,390] [--hero] [--wait ms] [--allow id,id] [--json]\n       node shot.mjs --sheet <sketch-a> <sketch-b> [<sketch-c> ...] [--out dir]');
  process.exit(args.length === 0 ? 2 : 0);
}
function opt(name, fallback) {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : fallback;
}
const valued = ['--out', '--widths', '--wait', '--allow'];
const targets = args.filter((a, i) => !a.startsWith('--') && !valued.includes(args[i - 1]));
const sheetMode = args.includes('--sheet');
const target = targets[0];
if (!target) { console.error('shot: give a file or URL'); process.exit(2); }
if (sheetMode && targets.length < 2) { console.error('shot: --sheet needs at least two sketches'); process.exit(2); }
const outDir = path.resolve(opt('--out', sheetMode ? '.web-design/sketches' : '.web-design/shots'));
const widths = opt('--widths', '1440,390').split(',').map((w) => parseInt(w, 10)).filter((w) => w > 0);
const heroOnly = args.includes('--hero');
const extraWait = parseInt(opt('--wait', '1200'), 10);
const allowed = new Set(opt('--allow', '').split(',').map((s) => s.trim()).filter(Boolean));
const asJson = args.includes('--json');
const MAX_SCREENS = 14;

function toUrl(t) {
  if (/^https?:\/\//i.test(t) || /^file:/i.test(t)) return t;
  const abs = path.resolve(t);
  if (!fs.existsSync(abs)) { console.error(`shot: ${t} not found`); process.exit(2); }
  return pathToFileURL(fs.statSync(abs).isDirectory() ? path.join(abs, 'index.html') : abs).href;
}
const url = toUrl(target);

// ---------- load Playwright ----------
const here = path.dirname(fileURLToPath(import.meta.url));
async function loadPlaywright() {
  const attempts = [
    () => import('playwright'),
    () => import('playwright-core'),
    () => createRequire(path.join(here, 'package.json'))('playwright'),
    () => createRequire(path.join(process.cwd(), 'package.json'))('playwright'),
  ];
  for (const a of attempts) {
    try { const mod = await a(); return mod.chromium ? mod : mod.default; } catch { /* try next */ }
  }
  return null;
}
const pw = await loadPlaywright();
if (!pw) {
  console.error(`shot: Playwright not found. Install it once:
  cd ${here} && npm install && npx playwright install chromium
Fallback: check the page against floor.md by reading the code, and note "no screenshots" in the design notes.`);
  process.exit(2);
}
let browser;
for (const launch of [() => pw.chromium.launch(), () => pw.chromium.launch({ channel: 'chrome' }), () => pw.chromium.launch({ channel: 'msedge' })]) {
  try { browser = await launch(); break; } catch { /* try next */ }
}
if (!browser) {
  console.error('shot: no Chromium available. Run: npx playwright install chromium');
  process.exit(2);
}

fs.mkdirSync(outDir, { recursive: true });

// ---------- --sheet: sketches side by side, plus thumbnails ----------
if (sheetMode) {
  const wait = parseInt(opt('--wait', '1500'), 10);
  const letters = 'ABCDEFGH';
  const shots = [];
  for (const [i, t] of targets.entries()) {
    const one = { label: letters[i] || String(i + 1), name: path.basename(t) };
    for (const [w, h] of [[1440, 900], [390, 844]]) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h } });
      const page = await ctx.newPage();
      try { await page.goto(toUrl(t), { waitUntil: 'networkidle', timeout: 30000 }); } catch { await page.goto(toUrl(t), { waitUntil: 'load', timeout: 30000 }); }
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(wait);
      one[w] = (await page.screenshot()).toString('base64');
      await ctx.close();
    }
    shots.push(one);
  }
  const compose = async (html, width, file) => {
    const ctx = await browser.newContext({ viewport: { width, height: 60 } });
    const page = await ctx.newPage();
    await page.setContent(html, { waitUntil: 'load' });
    await page.screenshot({ path: path.join(outDir, file), fullPage: true });
    await ctx.close();
  };
  const css = 'body{margin:0;padding:24px;background:#2b2b2b;color:#eee;font:600 18px/1.2 system-ui,sans-serif}' +
    '.row{display:flex;gap:24px;align-items:flex-start}.col{display:flex;flex-direction:column;gap:12px}' +
    '.lab span{font-weight:400;opacity:.7;margin-left:8px}img{display:block;box-shadow:0 0 0 1px #555}';
  const n = shots.length;
  await compose(`<style>${css}</style><div class="row">${shots.map((s) => `<div class="col"><div class="lab">${s.label}<span>${s.name}</span></div>` +
    `<img src="data:image/png;base64,${s[1440]}" width="720" height="450"><img src="data:image/png;base64,${s[390]}" width="195" height="422"></div>`).join('')}</div>`,
  n * 720 + (n - 1) * 24 + 48, 'sheet.png');
  await compose(`<style>${css}</style><div class="row">${shots.map((s) => `<div class="col"><div class="lab">${s.label}</div>` +
    `<img src="data:image/png;base64,${s[1440]}" width="300" height="188"></div>`).join('')}</div>`,
  n * 300 + (n - 1) * 24 + 48, 'thumbs.png');
  await browser.close();
  console.log(`shot: compared ${n} sketches (${shots.map((s) => `${s.label} = ${s.name}`).join(', ')})`);
  console.log(`  ${path.join(path.relative(process.cwd(), outDir) || '.', 'sheet.png')}   first screens at 1440 (top) and 390 (below)`);
  console.log(`  ${path.join(path.relative(process.cwd(), outDir) || '.', 'thumbs.png')}  the same at thumbnail size, for the thumbnail test`);
  process.exit(0);
}

// Words from copy.md's banned list. Matched in the visible text only.
const BANNED_PHRASES = [
  'elevate', 'unlock', 'unleash', 'supercharge', 'seamless', 'seamlessly', 'effortless', 'effortlessly', 'revolutionize',
  'game-changer', 'game changer', 'cutting-edge', 'next-level', 'empower', 'leverage', 'robust', 'harness', 'transform your',
  "in today's fast-paced world", 'single source of truth', 'mission-critical', 'end-to-end', 'frictionless', 'next-generation',
  'purpose-built', 'at scale', 'streamline', 'reimagine', 'deterministic core', 'future-proof', 'holistic',
];
const DEFAULT_FONTS = ['inter', 'roboto', 'arial', 'helvetica', 'helvetica neue', 'open sans', 'system-ui', '-apple-system',
  'blinkmacsystemfont', 'segoe ui', 'sans-serif', 'serif', 'poppins'];
// Not banned, but models reach for these first; flagged for a second look (craft.md).
const OVERUSED_FONTS = ['plus jakarta sans', 'cormorant', 'cormorant garamond', 'fraunces', 'syne', 'space grotesk',
  'ibm plex sans', 'ibm plex mono', 'playfair display', 'dm sans', 'manrope', 'outfit', 'sora', 'geist'];

// ---------- in-page helpers (serialized into the page) ----------
const HELPERS = `
  window.__wd = {
    sel(el) {
      if (!el || el === document.body) return 'body';
      let s = el.tagName.toLowerCase();
      if (el.id) return s + '#' + el.id;
      const cls = (el.getAttribute('class') || '').trim().split(/\\s+/).filter(Boolean).slice(0, 2);
      if (cls.length) s += '.' + cls.join('.');
      return s;
    },
    visible(el) {
      const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
      return cs.visibility !== 'hidden' && cs.display !== 'none' && Number(cs.opacity) > 0.05 && r.width > 0 && r.height > 0;
    },
    rgbs(s) {
      return [...String(s).matchAll(/rgba?\\(([^)]+)\\)/g)].map((m) => {
        const p = m[1].split(/[\\s,/]+/).filter(Boolean).map(Number);
        return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
      });
    },
    hsl({ r, g, b }) {
      r /= 255; g /= 255; b /= 255;
      const max = Math.max(r, g, b), min = Math.min(r, g, b); const l = (max + min) / 2; let h = 0, s = 0;
      if (max !== min) {
        const d = max - min; s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60;
      }
      return { h, s, l };
    },
    hex(c) { return c ? '#' + [c.r, c.g, c.b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase() : ''; },
    face(el) { return el ? getComputedStyle(el).fontFamily.split(',')[0].trim().replace(/["']/g, '') : ''; },
    ownText(el) { return [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1); },
  };
`;

// ---------- per-width layout audit ----------
function layoutAudit(vw) {
  const { sel, visible } = window.__wd;
  const out = { overflowX: null, tapTargets: [], fold: null, bodySize: [], fonts: [], images: [] };
  const vh = window.innerHeight;

  const docW = document.documentElement.scrollWidth; const cw = document.documentElement.clientWidth;
  if (docW > cw + 1) {
    const offenders = [];
    for (const el of document.querySelectorAll('body *')) {
      const r = el.getBoundingClientRect();
      if (r.right > cw + 1 && r.width > 0 && getComputedStyle(el).position !== 'fixed') offenders.push(`${sel(el)} (right edge ${Math.round(r.right)}px)`);
      if (offenders.length >= 5) break;
    }
    out.overflowX = { scrollWidth: docW, viewport: cw, offenders };
  }

  if (vw <= 480) {
    for (const el of document.querySelectorAll('a, button, input:not([type=hidden]), select, textarea, [role=button]')) {
      if (!visible(el)) continue;
      // links inside running text are exempt (WCAG 2.2 target-size inline exception)
      if (el.tagName === 'A' && getComputedStyle(el).display === 'inline') continue;
      const r = el.getBoundingClientRect();
      let w = r.width, h = r.height;
      // a checkbox or radio inside (or tied to) a label is tapped through the label
      const lab = el.labels && el.labels[0];
      if (lab && visible(lab)) { const lr = lab.getBoundingClientRect(); w = Math.max(w, lr.width); h = Math.max(h, lr.height); }
      const small = Math.min(w, h);
      if (small < 44) {
        const range = el.type === 'range';
        out.tapTargets.push({ element: sel(el), text: (el.textContent || el.getAttribute('aria-label') || (range ? 'range slider' : '')).trim().slice(0, 30), size: `${Math.round(w)}×${Math.round(h)}`, severity: small < 24 && !range ? 'floor' : 'should' });
      }
      if (out.tapTargets.length >= 12) break;
    }
  }

  const h1 = document.querySelector('h1');
  const h1r = h1 && visible(h1) ? h1.getBoundingClientRect() : null;
  const actions = [...document.querySelectorAll('main a, main button, header a, header button, section a, section button, a.button, a.btn, button')]
    .filter((el) => visible(el) && !el.closest('nav'))
    .filter((el) => { const r = el.getBoundingClientRect(); return r.top >= 0 && r.bottom <= vh; });
  out.fold = { h1Visible: !!h1r && h1r.top >= 0 && h1r.bottom <= vh, h1Exists: !!h1, actionVisible: actions.length > 0, viewportHeight: vh };

  for (const p of [...document.querySelectorAll('main p, article p, section p')].slice(0, 40)) {
    if (!visible(p) || p.textContent.trim().length < 60) continue;
    const cs = getComputedStyle(p); const size = parseFloat(cs.fontSize);
    const lh = parseFloat(cs.lineHeight) || size * 1.5;
    const wraps = p.getBoundingClientRect().height > lh * 1.6;
    const chars = wraps ? p.getBoundingClientRect().width / (size * 0.5) : 0;
    if (size < 16) out.bodySize.push({ element: sel(p), issue: `font-size ${size}px (< 16px)` });
    else if (chars > 90) out.bodySize.push({ element: sel(p), issue: `line length about ${Math.round(chars)} characters (> 75)` });
    if (out.bodySize.length >= 6) break;
  }

  for (const el of [document.querySelector('h1'), document.querySelector('main p, p'), document.querySelector('button, a')].filter(Boolean)) {
    const fam = window.__wd.face(el);
    const generic = /^(serif|sans-serif|monospace|system-ui|cursive|fantasy|-apple-system)$/i.test(fam);
    out.fonts.push({ element: sel(el), family: fam, loaded: generic ? 'generic' : document.fonts.check(`16px "${fam}"`) });
  }

  for (const img of document.querySelectorAll('img')) {
    if (img.complete && img.naturalWidth === 0) out.images.push(img.currentSrc || img.src || sel(img));
  }
  return out;
}

// ---------- contrast of the text currently on screen ----------
// Runs at every scroll position. It looks at what is actually painted under each piece of text
// (elementsFromPoint), so text over a sibling photo, a fixed header or a sticky panel is judged correctly.
function contrastInView() {
  const { sel, visible, rgbs, ownText } = window.__wd;
  const vw = window.innerWidth, vh = window.innerHeight;
  const lum = ({ r, g, b }) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const blend = (top, bottom) => ({ r: top.r * top.a + bottom.r * (1 - top.a), g: top.g * top.a + bottom.g * (1 - top.a), b: top.b * top.a + bottom.b * (1 - top.a), a: 1 });
  const isMedia = (n) => ['IMG', 'VIDEO', 'CANVAS', 'PICTURE', 'IFRAME'].includes(n.tagName) || (getComputedStyle(n).backgroundImage || 'none') !== 'none';
  function background(el, x, y) {
    let stack = document.elementsFromPoint(x, y);
    const i = stack.indexOf(el);
    // the element may ignore pointer events; fall back to it and its ancestors
    stack = i >= 0 ? stack.slice(i) : [el, ...(() => { const a = []; for (let n = el.parentElement; n; n = n.parentElement) a.push(n); return a; })()];
    const layers = [];
    for (const n of stack) {
      if (n !== el && isMedia(n)) return null;
      if (n === el && (getComputedStyle(n).backgroundImage || 'none') !== 'none') return null;
      const c = rgbs(getComputedStyle(n).backgroundColor)[0];
      if (c && c.a > 0) { layers.push(c); if (c.a >= 1) break; }
    }
    let bg = { r: 255, g: 255, b: 255, a: 1 };
    for (let k = layers.length - 1; k >= 0; k--) bg = blend(layers[k], bg);
    return bg;
  }
  const out = { contrast: [], unchecked: 0 };
  for (const el of document.querySelectorAll('body *')) {
    if (!ownText(el) || !visible(el) || el.closest('[aria-hidden="true"]')) continue;
    const r = el.getBoundingClientRect();
    if (r.bottom <= 0 || r.top >= vh || r.right <= 0 || r.left >= vw) continue;
    const x = Math.min(Math.max(r.left + Math.min(r.width / 2, 12), 1), vw - 1);
    const y = Math.min(Math.max(r.top + r.height / 2, 1), vh - 1);
    const cs = getComputedStyle(el);
    const fg = rgbs(cs.color)[0]; if (!fg) continue;
    const bg = background(el, x, y); if (!bg) { out.unchecked++; continue; }
    const fgc = fg.a < 1 ? blend(fg, bg) : fg;
    const L1 = lum(fgc), L2 = lum(bg);
    const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
    const size = parseFloat(cs.fontSize); const bold = parseInt(cs.fontWeight, 10) >= 700;
    const need = size >= 24 || (bold && size >= 18.66) ? 3 : 4.5;
    if (ratio < need) out.contrast.push({ element: sel(el), text: el.textContent.trim().slice(0, 40), ratio: Math.round(ratio * 100) / 100, needs: need, color: cs.color });
  }
  return out;
}

// ---------- page checks: floor and slop rules, run once on the rendered page ----------
function pageChecks(cfg) {
  const { sel, visible, rgbs, hsl, hex, face, ownText } = window.__wd;
  const F = [];
  const add = (tier, id, msg) => { if (!cfg.allowed.includes(id)) F.push({ tier, id, msg }); };
  const all = [...document.querySelectorAll('body *')].filter((el) => !['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE'].includes(el.tagName));
  const shown = all.filter(visible);
  const firstFew = (els, n = 3) => els.slice(0, n).map(sel).join(', ');

  // structure
  if (!document.querySelector('meta[name="viewport"]')) add('floor', 'floor/viewport', 'No <meta name="viewport">; phones render a shrunk desktop page.');
  if (!document.documentElement.getAttribute('lang')) add('floor', 'floor/lang', '<html> has no lang attribute.');
  const h1s = document.querySelectorAll('h1').length;
  if (h1s !== 1) add('floor', 'floor/h1-count', `${h1s} <h1> elements; use exactly one.`);
  if (!document.querySelector('main, [role="main"]')) add('floor', 'floor/main-landmark', 'No <main> landmark.');
  const noAlt = [...document.querySelectorAll('img')].filter((i) => !i.hasAttribute('alt'));
  if (noAlt.length) add('floor', 'floor/img-alt', `${noAlt.length} <img> without alt (use alt="" for decorative images): ${firstFew(noAlt)}.`);
  const fields = [...document.querySelectorAll('input, select, textarea')].filter((f) => !['hidden', 'submit', 'button', 'reset', 'image'].includes((f.type || '').toLowerCase()));
  const unlabeled = fields.filter((f) => !(f.labels && f.labels.length) && !f.getAttribute('aria-label') && !f.getAttribute('aria-labelledby'));
  if (unlabeled.length) add('floor', 'floor/input-label', `${unlabeled.length} form field(s) without a label: ${firstFew(unlabeled)}.`);
  if (!document.querySelector('link[rel~="icon"]')) add('check', 'floor/favicon', 'No favicon; reuse the brand mark as an SVG icon.');

  // stylesheet scan (works for any build tool: this is the CSS the browser actually loaded)
  let cssText = ''; let unreadable = 0;
  for (const sh of document.styleSheets) { try { for (const r of sh.cssRules) cssText += r.cssText + '\n'; } catch { unreadable++; } }
  const inlineJs = [...document.scripts].map((s) => s.textContent).join('\n');
  if (!/:focus-visible|:focus\b/.test(cssText)) add(unreadable ? 'check' : 'floor', 'floor/focus-visible', 'No :focus-visible (or :focus) styles found. Keyboard users cannot see where they are.');
  const cssAnimates = /@keyframes/.test(cssText) || shown.some((el) => getComputedStyle(el).animationName !== 'none');
  const jsAnimates = /requestAnimationFrame|\.animate\(|IntersectionObserver|ScrollTrigger|gsap|animation-timeline/.test(inlineJs + cssText);
  if ((cssAnimates || jsAnimates) && !/prefers-reduced-motion/.test(cssText + inlineJs)) {
    const bundled = !!document.querySelector('script[src]');
    add(cssAnimates || !bundled ? 'floor' : 'check', 'floor/reduced-motion', 'The page animates but nothing handles prefers-reduced-motion.');
  }
  const tAll = shown.filter((el) => { const cs = getComputedStyle(el); return cs.transitionProperty.split(',').some((p) => p.trim() === 'all') && cs.transitionDuration.split(',').some((d) => parseFloat(d) > 0); });
  if (tAll.length) add('floor', 'floor/transition-all', `${tAll.length} element(s) use transition: all (e.g. ${firstFew(tAll)}). List the properties instead.`);
  if (/scale\(\s*0(\.0+)?\s*(,\s*0(\.0+)?\s*)?\)/.test(cssText)) add('slop', 'slop/scale-zero', 'Something animates from scale(0). Start at scale(0.95) with opacity 0.');

  // type
  const h1 = document.querySelector('h1');
  const para = [...document.querySelectorAll('main p, p')].find((p) => visible(p) && p.textContent.trim().length > 40);
  const faces = [...new Set([face(h1), face(para)].filter(Boolean))];
  for (const f of faces) {
    if (cfg.defaultFonts.includes(f.toLowerCase())) add('slop', 'slop/default-font', `"${f}" is a default face. Choose faces for the subject (craft.md).`);
    else if (cfg.overusedFonts.includes(f.toLowerCase())) add('check', 'slop/overused-font', `"${f}" is one of the faces models reach for first. Keep it only if the direction gives a reason.`);
  }
  const gradText = shown.filter((el) => { const cs = getComputedStyle(el); return cs.backgroundClip === 'text' || cs.webkitBackgroundClip === 'text'; });
  if (gradText.length) add('slop', 'slop/gradient-text', `Gradient text (background-clip: text): ${firstFew(gradText)}.`);

  // eyebrows: small tracked caps labels sitting right above a heading
  const capsLabel = (el) => {
    if (el.closest('a, button, nav, footer, label, th, td, select') || !ownText(el)) return false;
    const t = el.textContent.trim(); if (t.length < 3 || t.length > 48 || el.children.length > 2) return false;
    const cs = getComputedStyle(el); const size = parseFloat(cs.fontSize); const ls = parseFloat(cs.letterSpacing) || 0;
    const caps = cs.textTransform === 'uppercase' || (t === t.toUpperCase() && /[A-Z]{3}/.test(t));
    return caps && size <= 15 && ls / size >= 0.05;
  };
  const labels = shown.filter(capsLabel);
  const aboveHeading = labels.filter((el) => { const nx = el.nextElementSibling; return nx && /^H[1-4]$/.test(nx.tagName); });
  if (aboveHeading.length >= 2) add('slop', 'slop/eyebrow', `${aboveHeading.length} small tracked caps labels above headings ("${aboveHeading.slice(0, 3).map((e) => e.textContent.trim()).join('", "')}"). At most one per page, with real information.`);
  else if (labels.length >= 8) add('check', 'slop/eyebrow', `${labels.length} small tracked caps labels across the page ("${labels.slice(0, 3).map((e) => e.textContent.trim()).join('", "')}"…). Check they carry real information and aren't decoration.`);

  // color
  const isViolet = (c) => { if (!c || c.a < 0.3) return false; const { h, s, l } = hsl(c); return h >= 250 && h <= 300 && s >= 0.35 && l >= 0.2 && l <= 0.85; };
  let violetEls = []; let violetGradient = false;
  for (const el of shown) {
    const cs = getComputedStyle(el);
    if (rgbs(cs.backgroundImage).some(isViolet)) violetGradient = true;
    if (rgbs(cs.backgroundColor).some(isViolet) || (ownText(el) && rgbs(cs.color).some(isViolet))) violetEls.push(el);
  }
  if (violetGradient || violetEls.length >= 3) add('slop', 'slop/violet', `Purple/violet ${violetGradient ? 'gradient' : 'color'} on the page${violetEls.length ? ` (e.g. ${firstFew(violetEls)})` : ''}. Take the palette from the direction's world.`);
  const groundOf = (el) => { for (let n = el; n; n = n.parentElement) { const c = rgbs(getComputedStyle(n).backgroundColor)[0]; if (c && c.a > 0.9) return c; } return { r: 255, g: 255, b: 255, a: 1 }; };
  const ground = groundOf(document.querySelector('main') || document.body);
  const actionsEls = shown.filter((el) => el.matches('a, button') && rgbs(getComputedStyle(el).backgroundColor).some((c) => c.a > 0.9));
  const actionBg = actionsEls.length ? rgbs(getComputedStyle(actionsEls[0]).backgroundColor)[0] : null;
  const g = hsl(ground);
  if (g.h >= 200 && g.h <= 235 && g.s >= 0.3 && g.l <= 0.14 && actionsEls.some((el) => { const c = hsl(rgbs(getComputedStyle(el).backgroundColor)[0]); return c.h >= 185 && c.h <= 220 && c.s >= 0.6 && c.l >= 0.4 && c.l <= 0.7; })) {
    add('slop', 'slop/dark-navy-saas', 'Dark-navy ground with sky-blue/cyan buttons: the default AI SaaS look.');
  }

  // surfaces
  const pills = shown.filter((el) => {
    const r = el.getBoundingClientRect(); if (r.height < 14 || r.height > 34 || r.width > 240) return false;
    const cs = getComputedStyle(el); if (parseFloat(cs.borderTopLeftRadius) < r.height / 2 - 1) return false;
    const bg = rgbs(cs.backgroundColor)[0]; if (!bg || bg.a < 0.05) return false;
    const t = hsl(bg); if (!(t.s >= 0.25 && (t.l >= 0.8 || bg.a <= 0.25))) return false;
    const dotChild = [...el.querySelectorAll('*')].some((c) => { const cr = c.getBoundingClientRect(); return cr.width >= 4 && cr.width <= 10 && Math.abs(cr.width - cr.height) < 1.5 && parseFloat(getComputedStyle(c).borderTopLeftRadius) >= cr.width / 2 - 0.5; });
    const before = getComputedStyle(el, '::before'); const bw = parseFloat(before.width);
    const dotBefore = before.content !== 'none' && bw >= 4 && bw <= 10 && parseFloat(before.borderTopLeftRadius) >= bw / 2 - 0.5;
    return dotChild || dotBefore || /^[●•]/.test(el.textContent.trim());
  });
  if (pills.length >= 2) add('slop', 'slop/status-dot-pills', `${pills.length} pastel status pills with colored dots (e.g. ${firstFew(pills)}). Use plain status text or a small monochrome icon.`);
  let trafficLights = false;
  for (const el of shown) {
    const dots = [...el.children].filter((k) => { const r = k.getBoundingClientRect(); return r.width >= 6 && r.width <= 16 && Math.abs(r.width - r.height) < 2; });
    if (dots.length < 3 || el.children.length > 4) continue;
    const hs = dots.map((d) => rgbs(getComputedStyle(d).backgroundColor)[0]).filter((c) => c && c.a > 0.3).map(hsl);
    if (hs.some((h) => (h.h < 15 || h.h > 345) && h.s > 0.5) && hs.some((h) => h.h >= 35 && h.h <= 55 && h.s > 0.5) && hs.some((h) => h.h >= 95 && h.h <= 150 && h.s > 0.4)) { trafficLights = true; break; }
  }
  if (trafficLights) add('slop', 'slop/fake-app-chrome', 'macOS-style red/yellow/green window dots around a product view. Show the UI frameless.');
  const isCard = (el) => { const cs = getComputedStyle(el); const r = el.getBoundingClientRect(); if (r.width < 140 || r.height < 80) return false; const bg = rgbs(cs.backgroundColor)[0]; return parseFloat(cs.borderTopLeftRadius) >= 6 && ((parseFloat(cs.borderTopWidth) > 0 && cs.borderTopStyle !== 'none') || cs.boxShadow !== 'none') && bg && bg.a > 0.5; };
  const cards = shown.filter(isCard);
  const nested = cards.filter((c) => cards.some((o) => o !== c && o.contains(c)));
  if (nested.length >= 2) add('check', 'slop/nested-cards', `${nested.length} cards sit inside other cards (e.g. ${firstFew(nested)}). Use one container level, hairlines or tonal bands.`);
  const toySvg = shown.filter((el) => {
    if (el.tagName.toLowerCase() !== 'svg' || el.closest('header, footer, a, button')) return false;
    const r = el.getBoundingClientRect(); if (r.width < 160 && r.height < 160) return false;
    const label = (el.getAttribute('class') || '') + ' ' + (el.id || '') + ' ' + (el.getAttribute('aria-label') || '');
    if (/logo|mark|brand|emblem|map|chart|diagram/i.test(label)) return false;
    return /dial|knob|gauge|rotary|sine|oscillo|meter/i.test(label) || (el.querySelectorAll('circle, path, line').length >= 6 && !!el.querySelector('[stroke-dasharray]'));
  });
  if (toySvg.length) add('check', 'slop/toy-svg-widget', `Drawn SVG widget that may read as a toy dial or gauge (${firstFew(toySvg)}). On physical/brand pages, let the photography carry the interaction.`);

  // content
  const text = document.body.innerText;
  const placeholder = text.match(/lorem ipsum|\bimage here\b|\bTODO\b|\bplaceholder text\b/i) ||
    [...document.querySelectorAll('img')].map((i) => i.currentSrc || i.src).find((s) => /placehold\.co|placeholder\.com|via\.placeholder|dummyimage\.com|picsum\.photos/i.test(s));
  if (placeholder) add('floor', 'floor/placeholder', `Placeholder content on the page: "${String(placeholder).slice(0, 60)}".`);
  const emoji = [...new Set((text.match(/\p{Extended_Pictographic}/gu) || []).filter((c) => !'©®™'.includes(c)))];
  if (emoji.some((c) => c === '✨') || /\bAI[- ]powered\b/i.test(text)) add('slop', 'slop/sparkle', 'Sparkle icon or "AI-powered" badge. Say what it does.');
  const otherEmoji = emoji.filter((c) => c !== '✨');
  if (otherEmoji.length) add('slop', 'slop/emoji', `Emoji in the page text (${otherEmoji.slice(0, 5).join(' ')}). Use an icon set or nothing.`);
  const lower = text.toLowerCase();
  const hits = cfg.banned.filter((w) => new RegExp(`(^|[^a-z])${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z]|$)`).test(lower));
  if (hits.length) add('slop', 'slop/buzzword', `Banned phrasing in the copy: ${hits.join(', ')}. Say something specific (copy.md).`);

  // fingerprint: what this page looks like, for the cross-project history (deal.mjs --log)
  const vw = window.innerWidth, vh = window.innerHeight;
  const media = [...document.querySelectorAll('img, video, canvas, picture, [style*="background-image"], section, header, div')].filter((el) => {
    if (!visible(el)) return false; const tag = el.tagName;
    if (['IMG', 'VIDEO', 'CANVAS', 'PICTURE'].includes(tag)) return true;
    const cs = getComputedStyle(el); // a background photo, not a tiled pattern
    return cs.backgroundImage.includes('url(') && (cs.backgroundRepeat.startsWith('no-repeat') || /cover|contain/.test(cs.backgroundSize));
  });
  let heroShare = 0;
  for (const el of media) {
    const r = el.getBoundingClientRect();
    const w = Math.max(0, Math.min(r.right, vw) - Math.max(r.left, 0)), h = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
    heroShare = Math.max(heroShare, (w * h) / (vw * vh));
  }
  const h1r = h1 ? h1.getBoundingClientRect() : null;
  const h1Pos = h1r ? `${h1r.top + h1r.height / 2 < vh / 2 ? 'top' : 'bottom'}-${h1r.left + h1r.width / 2 < vw * 0.4 ? 'left' : h1r.left + h1r.width / 2 > vw * 0.6 ? 'right' : 'centre'}` : 'none';
  const heroKind = heroShare >= 0.75 ? 'full-bleed media' : heroShare >= 0.3 ? 'split media' : 'type-led';
  const fingerprint = {
    display: face(h1), text: face(para), ground: hex(ground), action: hex(actionBg),
    groundTone: g.l < 0.2 ? 'dark' : g.l > 0.85 ? 'light' : 'mid', hero: `${heroKind}, headline ${h1Pos}`,
  };
  return { findings: F, fingerprint, unreadableSheets: unreadable };
}

// ---------- run ----------
const report = { target: url, widths: [], checks: [], fingerprint: null, screens: [], failedRequests: [], consoleErrors: [] };

for (const [wi, w] of widths.entries()) {
  const h = w <= 480 ? 844 : w <= 1024 ? 1024 : 900;
  const context = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  await page.addInitScript(HELPERS);
  page.on('requestfailed', (r) => { if (!report.failedRequests.includes(r.url())) report.failedRequests.push(r.url()); });
  page.on('response', (r) => { if (r.status() >= 400 && !report.failedRequests.includes(r.url())) report.failedRequests.push(`${r.status()} ${r.url()}`); });
  page.on('console', (m) => { if (m.type() === 'error' && report.consoleErrors.length < 10) report.consoleErrors.push(m.text().slice(0, 200)); });

  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
  } catch {
    try { await page.goto(url, { waitUntil: 'load', timeout: 30000 }); } catch (e) { console.error(`shot: could not load ${url}: ${e.message}`); await browser.close(); process.exit(2); }
  }
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(extraWait);

  await page.screenshot({ path: path.join(outDir, `${heroOnly ? 'hero' : 'fold'}-${w}.png`) });
  const contrast = []; const seenContrast = new Set(); let contrastUnchecked = 0;
  const collectContrast = async () => {
    const c = await page.evaluate(contrastInView);
    contrastUnchecked = Math.max(contrastUnchecked, c.unchecked);
    for (const f of c.contrast) {
      const key = `${f.element}|${f.color}|${Math.round(f.ratio * 10)}`;
      if (!seenContrast.has(key) && contrast.length < 15) { seenContrast.add(key); contrast.push(f); }
    }
  };
  await collectContrast();

  if (!heroOnly) {
    // scroll like a visitor, one screen at a time, so scroll-driven and lazy content renders in each shot
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    const count = Math.min(MAX_SCREENS, Math.ceil(total / h));
    for (let i = 0; i < count; i++) {
      await page.evaluate((y) => window.scrollTo(0, y), i * h);
      await page.waitForTimeout(450);
      const file = `screen-${w}-${String(i + 1).padStart(2, '0')}.png`;
      await page.screenshot({ path: path.join(outDir, file) });
      report.screens.push(file);
      if (i > 0) await collectContrast();
    }
    if (total > count * h) report.screensTruncated = true;
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(outDir, `full-${w}.png`), fullPage: true });
  }

  const a = await page.evaluate(layoutAudit, w);
  a.contrast = contrast; a.contrastUnchecked = contrastUnchecked;
  report.widths.push({ width: w, ...a });
  if (wi === 0) {
    const pc = await page.evaluate(pageChecks, { allowed: [...allowed], banned: BANNED_PHRASES, defaultFonts: DEFAULT_FONTS, overusedFonts: OVERUSED_FONTS });
    report.checks = pc.findings; report.fingerprint = pc.fingerprint; report.unreadableSheets = pc.unreadableSheets;
  }
  await context.close();
}
await browser.close();

// ---------- collect layout findings into the same list ----------
const layout = [];
for (const a of report.widths) {
  const w = a.width;
  if (a.overflowX) layout.push({ tier: 'floor', id: 'audit/overflow-x', msg: `[${w}px] page is ${a.overflowX.scrollWidth}px wide: ${a.overflowX.offenders.join('; ')}` });
  if (!a.fold.h1Exists) layout.push({ tier: 'floor', id: 'audit/fold', msg: `[${w}px] no <h1> on the page` });
  else if (!a.fold.h1Visible) layout.push({ tier: 'floor', id: 'audit/fold', msg: `[${w}px] the <h1> is not fully visible in the first ${a.fold.viewportHeight}px` });
  if (!a.fold.actionVisible) layout.push({ tier: 'floor', id: 'audit/fold', msg: `[${w}px] no action (link or button outside the nav) on the first screen` });
  for (const c of a.contrast) layout.push({ tier: 'floor', id: 'audit/contrast', msg: `[${w}px] ${c.element} "${c.text}" ${c.ratio}:1 (needs ${c.needs}:1)` });
  for (const t of a.tapTargets) layout.push({ tier: t.severity === 'floor' ? 'floor' : 'should', id: 'audit/tap-target', msg: `[${w}px] ${t.element} "${t.text}" is ${t.size}px (aim for 44×44)` });
  for (const b of a.bodySize) layout.push({ tier: 'should', id: 'audit/body-size', msg: `[${w}px] ${b.element}: ${b.issue}` });
  for (const img of a.images) layout.push({ tier: 'floor', id: 'audit/broken-image', msg: `[${w}px] ${img}` });
  if (a.contrastUnchecked) layout.push({ tier: 'check', id: 'audit/contrast', msg: `[${w}px] ${a.contrastUnchecked} text element(s) sit over an image or gradient; check their contrast by eye in the screenshots` });
  for (const f of a.fonts) if (f.loaded === false) layout.push({ tier: 'should', id: 'audit/font-missing', msg: `[${w}px] ${f.element} asks for "${f.family}" but it did not load; a fallback is showing` });
}
const imageFails = report.failedRequests.filter((u) => /\.(png|jpe?g|webp|avif|gif|svg)(\?|$)/i.test(u));
for (const u of imageFails.slice(0, 5)) layout.push({ tier: 'floor', id: 'audit/broken-image', msg: `failed image request: ${u}` });
const fontFails = report.failedRequests.filter((u) => /fonts\.(googleapis|gstatic)\.com|api\.fontshare\.com|\.(woff2?|ttf|otf)(\?|$)/i.test(u));
if (fontFails.length) layout.push({ tier: 'should', id: 'audit/font-missing', msg: `web fonts failed to load (${fontFails.length}); screenshots show fallback fonts, so judge type with care` });
const otherFails = report.failedRequests.filter((u) => !imageFails.includes(u) && !fontFails.includes(u));
if (otherFails.length) layout.push({ tier: 'should', id: 'audit/failed-request', msg: `failed requests: ${otherFails.slice(0, 5).join(', ')}` });
if (report.consoleErrors.length) layout.push({ tier: 'should', id: 'audit/console-error', msg: report.consoleErrors.slice(0, 3).join(' | ') });

const findings = [...report.checks, ...layout].filter((f) => !allowed.has(f.id));
report.findings = findings;
fs.writeFileSync(path.join(outDir, 'audit.json'), JSON.stringify(report, null, 2));
const blocking = findings.filter((f) => f.tier === 'floor' || f.tier === 'slop').length;

if (asJson) {
  console.log(JSON.stringify(report, null, 2));
} else {
  const order = { floor: 0, slop: 1, check: 2, should: 3 };
  const lines = [`shot: ${url}`, `screenshots and audit.json in ${path.relative(process.cwd(), outDir) || '.'}`];
  if (!heroOnly) lines.push(`review these: fold-<w>.png and screen-<w>-NN.png (${report.screens.length} screens${report.screensTruncated ? `, first ${MAX_SCREENS} per width only` : ''}); full-<w>.png is an overview`);
  if (report.unreadableSheets) lines.push(`note: ${report.unreadableSheets} stylesheet(s) could not be read (cross-origin); style checks may miss rules in them`);
  lines.push('');
  for (const f of [...findings].sort((a, b) => order[a.tier] - order[b.tier])) lines.push(`  ${f.tier.padEnd(6)} ${f.id.padEnd(22)} ${f.msg}`);
  if (!findings.length) lines.push('  no findings');
  const fp = report.fingerprint;
  if (fp) lines.push(`\nfingerprint: display="${fp.display}" text="${fp.text}" ground=${fp.ground} (${fp.groundTone}) action=${fp.action || 'none'} hero=${fp.hero}`);
  lines.push(`\nshot: ${blocking} floor/slop finding(s). Fix every floor and slop finding; "check" needs your judgment; "should" is advice.`);
  console.log(lines.join('\n'));
}
process.exit(blocking > 0 ? 1 : 0);
