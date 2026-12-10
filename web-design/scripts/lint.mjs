#!/usr/bin/env node
/**
 * web-design skill linter (v0.9.5)
 * Zero-dependency Node 18+ static checker for floor.md, slop.md & copy.md rules.
 *
 * Usage:
 *   node scripts/lint.mjs <file.html> [--allow slop/violet,slop/eyebrow] [--json]
 */

import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const files = [];
const allowed = new Set();
let jsonOut = false;

for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--allow' && args[i + 1]) {
    args[++i].split(',').map(s => s.trim()).filter(Boolean).forEach(id => allowed.add(id));
  } else if (a === '--json') {
    jsonOut = true;
  } else if (!a.startsWith('-')) {
    files.push(a);
  }
}

if (files.length === 0) {
  console.error('Usage: node scripts/lint.mjs <file.html> [--allow id1,id2] [--json]');
  process.exit(2);
}

function stripScriptAndStyle(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
}

function extractStyles(html) {
  const blocks = [];
  const re = /<style\b[^>]*>([\s\S]*?)<\/style>/gi;
  let m;
  while ((m = re.exec(html))) blocks.push(m[1]);
  return blocks.join('\n');
}

function lintHtml(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8');
  const css = extractStyles(raw);
  const markup = stripScriptAndStyle(raw);
  const visibleText = markup.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  const findings = [];

  const add = (tier, id, message, detail = '') => {
    if (allowed.has(id)) return;
    findings.push({ tier, id, message, detail });
  };

  /* ================= FLOOR CHECKS (Accessibility & Baseline) ================= */
  if (!/<meta[^>]+name=["']viewport["'][^>]*>/i.test(raw)) {
    add('floor', 'floor/viewport', 'Missing responsive viewport <meta name="viewport">.');
  }
  if (!/<html[^>]+lang=["'][a-z-]+["']/i.test(raw)) {
    add('floor', 'floor/lang', 'Missing lang attribute on <html>.');
  }
  if (!/prefers-reduced-motion/i.test(css)) {
    add('floor', 'floor/reduced-motion', 'Missing @media (prefers-reduced-motion: ...) rule in CSS.');
  }
  if (!/:focus-visible/i.test(css)) {
    add('floor', 'floor/focus-visible', 'Missing :focus-visible keyboard focus styling in CSS.');
  }
  if (!/<main\b/i.test(markup)) {
    add('floor', 'floor/main-landmark', 'Missing <main> semantic landmark.');
  }
  const imgsWithoutAlt = [...markup.matchAll(/<img\b(?![^>]*\balt=)[^>]*>/gi)];
  if (imgsWithoutAlt.length > 0) {
    add('floor', 'floor/img-alt', `Found ${imgsWithoutAlt.length} <img> tag(s) without alt attribute.`);
  }
  if (!/<link[^>]+rel=["'][^"']*icon[^"']*["'][^>]*>/i.test(raw)) {
    add('check', 'floor/favicon', 'No favicon <link rel="icon"> found (reuse the bespoke SVG brand mark).');
  }

  /* ================= SLOP CHECKS (Enforced AI-Look Bans) ================= */
  // 1. slop/violet
  if (/(#8b5cf6|#7c3aed|#a855f7|#9333ea|rgba?\(\s*13[0-9],\s*9[0-9],\s*24[0-9]|linear-gradient\([^)]*(purple|violet|indigo|#7c3aed|#8b5cf6|#6366f1))/i.test(css)) {
    add('slop', 'slop/violet', 'Purple/violet gradient or accent detected.');
  }

  // 2. slop/dark-navy-saas (dark navy ground + sky-blue/cyan glowing buttons)
  const hasDarkNavyGround = /(#090f19|#0b1320|#0a101a|#0f172a|#0d1526|#0b1120)/i.test(css);
  const hasSkyCyanAccent = /(#38bdf8|#0ea5e9|#3b82f6|#22d3ee|rgba\(\s*56,\s*189,\s*248)/i.test(css);
  const hasButtonGlow = /box-shadow\s*:[^;]*rgba\(\s*(56,\s*189,\s*248|59,\s*130,\s*246|14,\s*165,\s*233)/i.test(css);
  if (hasDarkNavyGround && (hasSkyCyanAccent || hasButtonGlow)) {
    add('slop', 'slop/dark-navy-saas', 'Dark-navy (#090F19–#0F172A) + glowing sky-blue/cyan SaaS palette detected. Use Flagship Light or Stark Monochrome Carbon Dark.');
  }

  // 3. slop/fake-app-chrome (macOS 3-dot window traffic lights, pulsing SLA pills, cursor radial spotlight)
  const hasTrafficDots = /(wb-dots|window-dots|traffic-lights|<span><\/span>\s*<span><\/span>\s*<span><\/span>)/i.test(markup);
  const hasPulseStatus = /(pulse-dot|animate-pulse|pulse-ring)/i.test(raw) && /(99\.9|SLA|LIVE SANDBOX|ALL SYSTEMS)/i.test(markup);
  const hasSpotlightGlow = /radial-gradient\([^;]*var\(--m[xy]/i.test(css);
  if (hasTrafficDots || hasPulseStatus || hasSpotlightGlow) {
    const reasons = [
      hasTrafficDots && 'macOS 3-dot window header',
      hasPulseStatus && 'pulsing SLA/LIVE status pill',
      hasSpotlightGlow && 'cursor radial spotlight glow'
    ].filter(Boolean).join(', ');
    add('slop', 'slop/fake-app-chrome', `Fake app chrome / SaaS theater detected (${reasons}).`);
  }

  // 4. slop/status-dot-pills (pastel-tinted status pills with colored dots)
  const hasStatusDotBefore = /\.(status|badge|pill)[^{]*::before\s*\{[^}]*border-radius\s*:\s*50%[^}]*\}/i.test(css);
  const hasPastelBadgeBg = /\.(status|badge|pill|st-)[^{]*\{[^}]*(background\s*:\s*(rgba|var\(--[^)]*(dim|subtle|tint)))/i.test(css);
  if (hasStatusDotBefore && hasPastelBadgeBg) {
    add('slop', 'slop/status-dot-pills', 'Pastel-tinted status pills with colored dots detected. Use plain typographic status text or crisp 12-13px monochrome icons with no pill fill.');
  }

  // 5. slop/gradient-text
  if (/background-clip\s*:\s*text/i.test(css)) {
    add('slop', 'slop/gradient-text', 'Gradient text (background-clip: text) detected.');
  }

  // 6. slop/default-font
  if (/font-family\s*:\s*['"]?(Inter|Roboto|Open Sans|Arial)['"]?/i.test(css)) {
    add('slop', 'slop/default-font', 'Default AI font (Inter/Roboto/Open Sans/Arial) used as primary face.');
  }

  // 7. slop/eyebrow (more than 1 eyebrow across the page)
  const eyebrowCount = (markup.match(/class=["'][^"']*\beyebrow\b[^"']*["']/gi) || []).length;
  if (eyebrowCount > 1) {
    add('slop', 'slop/eyebrow', `Found ${eyebrowCount} eyebrow labels (max 1 per page).`);
  }

  // 8. slop/scale-zero
  if (/scale\(\s*0(\.0+)?\s*\)/i.test(css)) {
    add('slop', 'slop/scale-zero', 'Animation starts at scale(0); start at scale(0.95) with opacity instead.');
  }

  // 9. slop/sparkle
  if (/✨|AI-powered/i.test(markup)) {
    add('slop', 'slop/sparkle', 'Sparkle emoji or "AI-powered" badge detected.');
  }

  // 10. slop/toy-svg-widget (large programmer-drawn SVG rotary dials, gauges, knobs, sine waves beside photography)
  const svgTags = [...markup.matchAll(/<svg\b([^>]*)>([\s\S]*?)<\/svg>/gi)];
  const hasToySvg = svgTags.some(([, attrs, inner]) => {
    const isBrandMark = /(logo|mark|brand|emblem|badge|wordmark)/i.test(attrs);
    if (isBrandMark) return false;
    const isToyNamed = /(dial|knob|gauge|rotary|slider-svg|sine|oscilloscope|spectrum|meter-arc)/i.test(attrs + ' ' + inner);
    const vbMatch = attrs.match(/viewBox=["']\s*0\s+0\s+(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)\s*["']/i);
    const vbMax = vbMatch ? Math.max(Number(vbMatch[1]), Number(vbMatch[2])) : 0;
    const hasArcOrDialShapes = (inner.match(/<(circle|path|line)\b/gi) || []).length >= 6 && /stroke-dasharray/i.test(inner);
    return isToyNamed || (vbMax >= 160 && hasArcOrDialShapes);
  });
  if (hasToySvg) {
    add('slop', 'slop/toy-svg-widget', 'Programmer-drawn SVG dial/knob/gauge widget detected. Replace with real photography, clean typography, or subtle CSS/editorial interaction.');
  }

  // 11. slop/ai-copy-cliche (banned B2B/SaaS AI buzzwords from copy.md)
  const clicheRe = /\b(single source of truth|mission-critical|deterministic core|unlock the power|reimagine|seamlessly|elevate your|cutting-edge|next-generation|supercharge your)\b/gi;
  const clicheMatches = [...new Set((visibleText.match(clicheRe) || []).map(s => s.toLowerCase()))];
  if (clicheMatches.length > 0) {
    add('slop', 'slop/ai-copy-cliche', `AI copy cliché(s) detected: ${clicheMatches.join(', ')}. Rewrite in concrete domain language.`);
  }

  // 12. slop/nested-cards (heuristic: card/tile grid nested inside another card class)
  if (/class=["'][^"']*card[^"']*["'][^>]*>[\s\S]{0,900}class=["'][^"']*(card|cap-item|mini-card)[^"']*["']/i.test(markup)) {
    add('check', 'slop/nested-cards', 'Possible nested cards detected (card inside card). Prefer flat-first hairline grids or tonal bands.');
  }

  return findings;
}

let exitCode = 0;
const report = [];

for (const file of files) {
  const resolved = path.resolve(file);
  if (!fs.existsSync(resolved)) {
    console.error(`File not found: ${file}`);
    exitCode = 2;
    continue;
  }
  const findings = lintHtml(resolved);
  const blockers = findings.filter(f => f.tier === 'floor' || f.tier === 'slop');
  if (blockers.length > 0) exitCode = 1;
  report.push({ file, findings });
}

if (jsonOut) {
  console.log(JSON.stringify(report, null, 2));
} else {
  for (const r of report) {
    console.log(`\nLinting ${r.file}`);
    if (r.findings.length === 0) {
      console.log('  PASS — 0 floor/slop findings.');
    } else {
      for (const f of r.findings) {
        const tag = f.tier.toUpperCase().padEnd(5);
        console.log(`  [${tag}] ${f.id}: ${f.message}`);
      }
    }
  }
}

process.exit(exitCode);
