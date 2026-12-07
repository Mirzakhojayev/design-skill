#!/usr/bin/env node
// deal.mjs: picks one of several ranked design directions, with chance, for the web-design skill.
// Models tend to pick the same first idea every time. Dealing among the top candidates, weighted
// toward the best-ranked but not always choosing it, keeps runs from converging.
//
// Usage:
//   node deal.mjs --options "Best|Second|Third" [--key <category>] [--history file] [--weights 0.55,0.3,0.15] [--seed n]
//
//   --options  candidate names separated by |, ranked best first
//   --key      groups history, e.g. the business type ("software", "place")
//   --history  JSON file that remembers recent deals (default .web-design/deal-history.json)
//   --weights  custom weights, one per option (normalized automatically)
//   --seed     makes the deal repeatable, for testing

import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
function opt(name, fallback) {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] !== undefined ? args[i + 1] : fallback;
}
if (args.includes('--help') || args.includes('-h') || !opt('--options')) {
  console.log('Usage: node deal.mjs --options "Best|Second|Third" [--key category] [--history file] [--weights 0.55,0.3,0.15] [--seed n]');
  process.exit(args.includes('--help') || args.includes('-h') ? 0 : 2);
}

const options = opt('--options').split('|').map((s) => s.trim()).filter(Boolean);
if (options.length === 0) { console.error('deal: no options given'); process.exit(2); }
const key = opt('--key', 'default').toLowerCase();
const historyPath = path.resolve(opt('--history', '.web-design/deal-history.json'));

// default weights: rank 1 favoured, never certain
const defaults = { 1: [1], 2: [0.62, 0.38], 3: [0.55, 0.3, 0.15], 4: [0.45, 0.27, 0.18, 0.1] };
let weights = opt('--weights') ? opt('--weights').split(',').map(Number) : defaults[options.length] || options.map((_, i) => 1 / (i + 1));
if (weights.length !== options.length || weights.some((w) => !(w >= 0))) {
  console.error('deal: --weights needs one non-negative number per option');
  process.exit(2);
}

// history: avoid repeating a recent name, and avoid always dealing the same rank
let history = {};
try { history = JSON.parse(fs.readFileSync(historyPath, 'utf8')); } catch { history = {}; }
const recent = (history[key] || []).slice(-3);
const adjusted = weights.map((w, i) => {
  let x = w;
  if (recent.some((r) => r.name.toLowerCase() === options[i].toLowerCase())) x *= 0.35;
  const lastTwo = recent.slice(-2);
  if (lastTwo.length === 2 && lastTwo.every((r) => r.rank === i + 1)) x *= 0.5;
  return x;
});
const total = adjusted.reduce((a, b) => a + b, 0);
const probs = adjusted.map((w) => w / total);

// seeded or random draw
let rand = Math.random;
const seed = opt('--seed');
if (seed !== undefined) {
  let s = Number(seed) >>> 0 || 1;
  rand = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
let r = rand(); let pick = 0;
for (let i = 0; i < probs.length; i++) { if (r < probs[i]) { pick = i; break; } r -= probs[i]; pick = i; }

// save history
history[key] = [...(history[key] || []), { name: options[pick], rank: pick + 1, at: new Date().toISOString() }].slice(-20);
try {
  fs.mkdirSync(path.dirname(historyPath), { recursive: true });
  fs.writeFileSync(historyPath, JSON.stringify(history, null, 2));
} catch (e) {
  console.error(`deal: could not save history (${e.message}); the deal still stands.`);
}

console.log(`Dealt: ${options[pick]} (rank ${pick + 1} of ${options.length})`);
console.log(`Odds: ${options.map((o, i) => `${o} ${Math.round(probs[i] * 100)}%`).join(' · ')}`);
console.log('Take this direction unless it clearly loses to another on both audience fit and clarity; if you override it, say why in one line.');
