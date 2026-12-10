#!/usr/bin/env node
// deal.mjs: deals among ranked design directions, and keeps one design history across all projects.
// Models pick the same first idea every time, and the same fonts, photo moods and hero layouts
// across projects. Dealing among the top candidates breaks the first habit; the shared history
// (what recent sites looked like) breaks the second.
//
// Usage:
//   node deal.mjs --recent [n]
//       show the last n runs (default 6) from every project: faces, ground, hero, photo mood, benchmark
//   node deal.mjs --options "Best|Second|Third" [--key <category>] [--weights 0.55,0.3,0.15] [--seed n]
//       deal one direction, favouring the best-ranked but not always choosing it
//   node deal.mjs --log "display=...; text=...; ground=...; hero=...; photo=...; benchmark=...; direction=..."
//       record what this run shipped (at delivery), so later runs avoid repeating it
//
//   --history  history file (default ~/.web-design/history.json, or $WEB_DESIGN_HISTORY)
//   --key      groups deals, e.g. the business type ("software", "place")
//   --seed     makes the deal repeatable, for testing

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const args = process.argv.slice(2);
function opt(name, fallback) {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] !== undefined && !args[i + 1].startsWith('--') ? args[i + 1] : fallback;
}
const usage = 'Usage: node deal.mjs --recent [n] | --options "Best|Second|Third" [--key category] | --log "display=...; hero=...; photo=..."';
if (args.includes('--help') || args.includes('-h') || args.length === 0) {
  console.log(usage);
  process.exit(args.length === 0 ? 2 : 0);
}

const historyPath = path.resolve(opt('--history', process.env.WEB_DESIGN_HISTORY || path.join(os.homedir(), '.web-design', 'history.json')));
let history = { deals: {}, runs: [] };
try {
  const raw = JSON.parse(fs.readFileSync(historyPath, 'utf8'));
  // older files held only deals, keyed by category
  history = raw.deals || raw.runs ? { deals: raw.deals || {}, runs: raw.runs || [] } : { deals: raw, runs: [] };
} catch { /* no history yet */ }
function save() {
  try {
    fs.mkdirSync(path.dirname(historyPath), { recursive: true });
    fs.writeFileSync(historyPath, JSON.stringify(history, null, 2));
  } catch (e) {
    console.error(`deal: could not save history to ${historyPath} (${e.message}); carry on, and note it in the design notes.`);
  }
}

// ---------- --recent: what recent sites looked like ----------
if (args.includes('--recent')) {
  const n = parseInt(opt('--recent', '6'), 10) || 6;
  const runs = history.runs.slice(-n).reverse();
  if (!runs.length) {
    console.log(`No design history yet (${historyPath}). Nothing is taken; still avoid the slop list.`);
    process.exit(0);
  }
  console.log(`Last ${runs.length} run(s), newest first (${historyPath}):`);
  for (const r of runs) {
    const fields = Object.entries(r).filter(([k]) => !['at', 'project'].includes(k)).map(([k, v]) => `${k}=${v}`).join('; ');
    console.log(`- ${r.at.slice(0, 10)} ${r.project}: ${fields}`);
  }
  const taken = (field) => [...new Set(runs.map((r) => r[field]).filter(Boolean))];
  console.log('\nTaken lately (avoid unless this brief demands it, and say why):');
  for (const [field, label] of [['display', 'display faces'], ['text', 'text faces'], ['hero', 'hero compositions'], ['photo', 'photo moods'], ['ground', 'grounds'], ['benchmark', 'benchmarks']]) {
    const t = taken(field);
    if (t.length) console.log(`  ${label}: ${t.join(' | ')}`);
  }
  process.exit(0);
}

// ---------- --log: record what this run shipped ----------
if (args.includes('--log')) {
  const spec = opt('--log', '');
  const entry = { at: new Date().toISOString(), project: path.basename(process.cwd()) };
  for (const part of spec.split(';')) {
    const m = part.match(/^\s*([a-z-]+)\s*=\s*(.+?)\s*$/i);
    if (m) entry[m[1].toLowerCase()] = m[2];
  }
  if (Object.keys(entry).length <= 2) {
    console.error('deal: --log needs fields, e.g. --log "display=Newsreader; text=Public Sans; ground=light warm; hero=full-bleed photo, headline bottom-left; photo=midday sun, high contrast; benchmark=Aesop"');
    process.exit(2);
  }
  history.runs = [...history.runs, entry].slice(-60);
  save();
  console.log(`Logged this run to ${historyPath}.`);
  process.exit(0);
}

// ---------- --options: deal a direction ----------
if (!opt('--options')) { console.log(usage); process.exit(2); }
const options = opt('--options').split('|').map((s) => s.trim()).filter(Boolean);
if (options.length === 0) { console.error('deal: no options given'); process.exit(2); }
const key = opt('--key', 'default').toLowerCase();

// default weights: rank 1 favoured, never certain
const defaults = { 1: [1], 2: [0.62, 0.38], 3: [0.55, 0.3, 0.15], 4: [0.45, 0.27, 0.18, 0.1] };
const weights = opt('--weights') ? opt('--weights').split(',').map(Number) : defaults[options.length] || options.map((_, i) => 1 / (i + 1));
if (weights.length !== options.length || weights.some((w) => !(w >= 0))) {
  console.error('deal: --weights needs one non-negative number per option');
  process.exit(2);
}

// avoid repeating a recent name, and avoid always dealing the same rank
const recent = (history.deals[key] || []).slice(-3);
const adjusted = weights.map((w, i) => {
  let x = w;
  if (recent.some((r) => r.name.toLowerCase() === options[i].toLowerCase())) x *= 0.35;
  const lastTwo = recent.slice(-2);
  if (lastTwo.length === 2 && lastTwo.every((r) => r.rank === i + 1)) x *= 0.5;
  return x;
});
const total = adjusted.reduce((a, b) => a + b, 0);
const probs = adjusted.map((w) => w / total);

let rand = Math.random;
const seed = opt('--seed');
if (seed !== undefined) {
  let s = Number(seed) >>> 0 || 1;
  rand = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
let r = rand(); let pick = 0;
for (let i = 0; i < probs.length; i++) { if (r < probs[i]) { pick = i; break; } r -= probs[i]; pick = i; }

history.deals[key] = [...(history.deals[key] || []), { name: options[pick], rank: pick + 1, at: new Date().toISOString() }].slice(-20);
save();

console.log(`Dealt: ${options[pick]} (rank ${pick + 1} of ${options.length})`);
console.log(`Odds: ${options.map((o, i) => `${o} ${Math.round(probs[i] * 100)}%`).join(' · ')}`);
console.log('Take this direction unless it clearly loses to another on both audience fit and clarity; if you override it, say why in one line.');
