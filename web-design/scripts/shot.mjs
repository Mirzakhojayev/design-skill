#!/usr/bin/env node
// shot.mjs: screenshots plus a render audit for the web-design skill.
// Needs Playwright (npm install in this folder) and Chromium (npx playwright install chromium),
// or a local Chrome, which it tries automatically.
//
// Usage:
//   node shot.mjs <file-or-url> [--out dir] [--widths 1440,390] [--hero] [--wait ms] [--json]
//
//   --out     where screenshots and audit.json go (default .web-design/shots)
//   --widths  comma-separated viewport widths (default 1440,390)
//   --hero    first screen only (no full-page screenshot)
//   --wait    extra milliseconds after load for entrance animations (default 1200)
//
// Exit code: 1 if the audit found floor failures, 0 otherwise, 2 on setup error.

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const args = process.argv.slice(2);
if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
  console.log('Usage: node shot.mjs <file-or-url> [--out dir] [--widths 1440,390] [--hero] [--wait ms] [--json]');
  process.exit(args.length === 0 ? 2 : 0);
}
function opt(name, fallback) {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : fallback;
}
const target = args.find((a, i) => !a.startsWith('--') && !['--out', '--widths', '--wait'].includes(args[i - 1]));
const outDir = path.resolve(opt('--out', '.web-design/shots'));
const widths = opt('--widths', '1440,390').split(',').map((w) => parseInt(w, 10)).filter((w) => w > 0);
const heroOnly = args.includes('--hero');
const extraWait = parseInt(opt('--wait', '1200'), 10);
const asJson = args.includes('--json');

let url = target;
if (!/^https?:\/\//i.test(target) && !/^file:/i.test(target)) {
  const abs = path.resolve(target);
  if (!fs.existsSync(abs)) { console.error(`shot: ${target} not found`); process.exit(2); }
  url = pathToFileURL(fs.statSync(abs).isDirectory() ? path.join(abs, 'index.html') : abs).href;
}

// ---------- load Playwright ----------
async function loadPlaywright() {
  const here = path.dirname(new URL(import.meta.url).pathname);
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
  cd ${path.dirname(new URL(import.meta.url).pathname)} && npm install && npx playwright install chromium
Fallback: review the CSS at each breakpoint by reading the code, and note "no screenshots" in the design notes.`);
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

// ---------- in-page audit ----------
function auditInPage(vw) {
  const out = { overflowX: null, contrast: [], contrastUnchecked: 0, tapTargets: [], fold: null, bodySize: [], fonts: [], images: [] };
  const vh = window.innerHeight;
  const sel = (el) => {
    if (!el || el === document.body) return 'body';
    let s = el.tagName.toLowerCase();
    if (el.id) return `${s}#${el.id}`;
    const cls = (el.getAttribute('class') || '').trim().split(/\s+/).filter(Boolean).slice(0, 2);
    if (cls.length) s += '.' + cls.join('.');
    return s;
  };
  const visible = (el) => {
    const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
    return cs.visibility !== 'hidden' && cs.display !== 'none' && Number(cs.opacity) > 0.05 && r.width > 0 && r.height > 0;
  };

  // horizontal overflow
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

  // contrast
  const parse = (c) => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[\s,/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; };
  const lum = ({ r, g, b }) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const blend = (top, bottom) => ({ r: top.r * top.a + bottom.r * (1 - top.a), g: top.g * top.a + bottom.g * (1 - top.a), b: top.b * top.a + bottom.b * (1 - top.a), a: 1 });
  function background(el) {
    const layers = [];
    for (let n = el; n; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.backgroundImage && cs.backgroundImage !== 'none') return null; // over an image or gradient: unknown
      const c = parse(cs.backgroundColor);
      if (c && c.a > 0) { layers.push(c); if (c.a >= 1) break; }
    }
    let bg = { r: 255, g: 255, b: 255, a: 1 };
    for (let i = layers.length - 1; i >= 0; i--) bg = blend(layers[i], bg);
    return bg;
  }
  const seen = new Set();
  for (const el of document.querySelectorAll('body *')) {
    if (out.contrast.length >= 15) break;
    const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1);
    if (!hasText || !visible(el)) continue;
    const cs = getComputedStyle(el);
    const fg = parse(cs.color); if (!fg) continue;
    const bg = background(el); if (!bg) { out.contrastUnchecked++; continue; }
    const fgc = fg.a < 1 ? blend(fg, bg) : fg;
    const L1 = lum(fgc), L2 = lum(bg);
    const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
    const size = parseFloat(cs.fontSize); const bold = parseInt(cs.fontWeight, 10) >= 700;
    const large = size >= 24 || (bold && size >= 18.66);
    const need = large ? 3 : 4.5;
    if (ratio < need) {
      const key = `${sel(el)}|${cs.color}|${Math.round(ratio * 10)}`;
      if (seen.has(key)) continue; seen.add(key);
      out.contrast.push({ element: sel(el), text: el.textContent.trim().slice(0, 40), ratio: Math.round(ratio * 100) / 100, needs: need });
    }
  }

  // tap targets (mobile widths only)
  if (vw <= 480) {
    for (const el of document.querySelectorAll('a, button, input:not([type=hidden]), select, textarea, [role=button]')) {
      if (!visible(el)) continue;
      if (el.tagName === 'A' && el.closest('p, li') && getComputedStyle(el).display === 'inline') continue; // inline text links are exempt
      const r = el.getBoundingClientRect();
      const small = Math.min(r.width, r.height);
      if (small < 44) out.tapTargets.push({ element: sel(el), text: (el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 30), size: `${Math.round(r.width)}×${Math.round(r.height)}`, severity: small < 24 ? 'floor' : 'should' });
      if (out.tapTargets.length >= 12) break;
    }
  }

  // first screen: h1 and an action
  const h1 = document.querySelector('h1');
  const h1r = h1 && visible(h1) ? h1.getBoundingClientRect() : null;
  const actions = [...document.querySelectorAll('main a, main button, header a, header button, section a, section button, a.button, a.btn, button')]
    .filter((el) => visible(el) && !el.closest('nav'))
    .filter((el) => { const r = el.getBoundingClientRect(); return r.top >= 0 && r.bottom <= vh; });
  out.fold = { h1Visible: !!h1r && h1r.top >= 0 && h1r.bottom <= vh, h1Exists: !!h1, actionVisible: actions.length > 0, viewportHeight: vh };

  // body text size and measure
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

  // fonts actually rendering
  for (const el of [document.querySelector('h1'), document.querySelector('main p, p'), document.querySelector('button, a')].filter(Boolean)) {
    const fam = getComputedStyle(el).fontFamily.split(',')[0].trim().replace(/["']/g, '');
    const generic = /^(serif|sans-serif|monospace|system-ui|cursive|fantasy|-apple-system)$/i.test(fam);
    out.fonts.push({ element: sel(el), family: fam, loaded: generic ? 'generic' : document.fonts.check(`16px "${fam}"`) });
  }

  // broken images
  for (const img of document.querySelectorAll('img')) {
    if (img.complete && img.naturalWidth === 0) out.images.push(img.currentSrc || img.src || sel(img));
  }
  return out;
}

// ---------- run ----------
const report = { target: url, widths: [], failedRequests: [], consoleErrors: [] };
let floorFailures = 0;

for (const w of widths) {
  const h = w <= 480 ? 844 : w <= 1024 ? 1024 : 900;
  const context = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: w <= 480 ? 2 : 1 });
  const page = await context.newPage();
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

  // first screen
  await page.screenshot({ path: path.join(outDir, `${heroOnly ? 'hero' : 'fold'}-${w}.png`) });

  if (!heroOnly) {
    // scroll through so lazy images and scroll-triggered content render, then back to top
    await page.evaluate(async () => {
      const step = window.innerHeight * 0.8;
      for (let y = 0; y < document.body.scrollHeight; y += step) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(outDir, `full-${w}.png`), fullPage: true });
  }

  const a = await page.evaluate(auditInPage, w);
  report.widths.push({ width: w, ...a });
  if (a.overflowX) floorFailures++;
  floorFailures += a.contrast.length + a.tapTargets.filter((t) => t.severity === 'floor').length;
  if (!a.fold.h1Visible || !a.fold.actionVisible) floorFailures++;
  await context.close();
}
await browser.close();

const imageFails = report.failedRequests.filter((u) => /\.(png|jpe?g|webp|avif|gif|svg)(\?|$)/i.test(u));
const brokenImages = new Set([...report.widths.flatMap((a) => a.images), ...imageFails.map((u) => u.replace(/^\d{3} /, ''))]);
floorFailures += brokenImages.size;
const fontFails = report.failedRequests.filter((u) => /fonts\.(googleapis|gstatic)\.com|api\.fontshare\.com|\.(woff2?|ttf|otf)(\?|$)/i.test(u));
fs.writeFileSync(path.join(outDir, 'audit.json'), JSON.stringify(report, null, 2));

if (asJson) {
  console.log(JSON.stringify(report, null, 2));
} else {
  const lines = [`shot: ${url}`, `screenshots and audit.json in ${path.relative(process.cwd(), outDir) || '.'}`];
  for (const a of report.widths) {
    const w = a.width;
    lines.push(`\n[${w}px]`);
    if (a.overflowX) lines.push(`  floor  audit/overflow-x     page is ${a.overflowX.scrollWidth}px wide in a ${a.overflowX.viewport}px viewport: ${a.overflowX.offenders.join('; ')}`);
    if (!a.fold.h1Exists) lines.push('  floor  audit/fold           no <h1> on the page');
    else if (!a.fold.h1Visible) lines.push(`  floor  audit/fold           the <h1> is not fully visible in the first ${a.fold.viewportHeight}px`);
    if (!a.fold.actionVisible) lines.push('  floor  audit/fold           no action (link or button outside the nav) visible on the first screen');
    for (const c of a.contrast) lines.push(`  floor  audit/contrast       ${c.element} "${c.text}" ${c.ratio}:1 (needs ${c.needs}:1)`);
    for (const t of a.tapTargets) lines.push(`  ${t.severity === 'floor' ? 'floor ' : 'should'} audit/tap-target     ${t.element} "${t.text}" is ${t.size}px (aim for 44×44)`);
    for (const b of a.bodySize) lines.push(`  should audit/body-size      ${b.element}: ${b.issue}`);
    for (const img of a.images) lines.push(`  floor  audit/broken-image   ${img}`);
    if (a.contrastUnchecked) lines.push(`  check  audit/contrast       ${a.contrastUnchecked} text element(s) sit over an image or gradient; check their contrast by eye in the screenshots`);
    for (const f of a.fonts) if (f.loaded === false) lines.push(`  should audit/font-missing   ${f.element} asks for "${f.family}" but it did not load; a fallback is showing`);
    if (lines[lines.length - 1] === `\n[${w}px]`) lines.push('  no findings');
  }
  if (imageFails.length) lines.push(`\nfloor  audit/broken-image   failed image requests: ${imageFails.slice(0, 5).join(', ')}`);
  if (fontFails.length) lines.push(`should audit/font-missing   web fonts failed to load (${fontFails.length}); screenshots show fallback fonts, so judge type with care`);
  const otherFails = report.failedRequests.filter((u) => !imageFails.includes(u) && !fontFails.includes(u));
  if (otherFails.length) lines.push(`should audit/failed-request failed requests: ${otherFails.slice(0, 5).join(', ')}`);
  if (report.consoleErrors.length) lines.push(`should audit/console-error  ${report.consoleErrors.slice(0, 3).join(' | ')}`);
  lines.push(`\nshot: ${floorFailures} floor failure(s).`);
  console.log(lines.join('\n'));
}
process.exit(floorFailures > 0 ? 1 : 0);
