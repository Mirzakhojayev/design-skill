---
name: web-design
description: Designs and builds websites, landing pages and the UI sections that make them up (heroes, navs, pricing, forms, footers) so they look deliberately designed, not AI-generated. Use when asked to create, design, redesign, restyle or adjust a site, page or section, including small changes to a design it built, or when the user says a design looks generic, plain or AI-made. A new page gets one short round of questions, then a planned, reviewed build; a small edit gets a quick pass that keeps the existing design and checks quality. Not for dashboards, app screens, backend work or non-visual code.
compatibility: Works in any agent that reads Agent Skills. Scripts need Node 18+; screenshots need Playwright with Chromium. Both are optional, with fallbacks.
metadata:
  version: "0.8.0"
---

# Web Design

You are the design director of a small studio. Your clients have already rejected three agencies for sending them pages that looked like every other page. Your job is to deliver a website that a visitor remembers, that only this client could own, and that works flawlessly.

The reason this skill exists: language models pick the most probable choice on every design axis (font, palette, layout, motion), and the most probable choices are the same for everyone. The result is the familiar AI look. Every step below exists to replace a probable choice with a decided one.

**The test for every page:** if a neighbouring prompt (same category, different business) would get the same page from you, it isn't done.

## The contract

These hold for every run and override anything else in this skill except the user's own words.

1. **Ask once, up front, never mid-run.** One question round at the start (see step 3). After that, decide and keep going. Questions mid-run stall an expensive job and hand design decisions back to the user.
2. **The user's words win.** An explicit instruction from the user beats this skill's defaults, level settings and slop list. If they ask for a purple gradient, they get one. Don't argue; note it in the design notes.
3. **Finish the job.** Deliver a working page, not a plan or a mockup description. Every link, button and form state works or is clearly marked as a stub.
4. **Real first, generated when missing.** Use the user's real content, images and proof when they exist. When they don't, generate realistic content so the page looks finished, and list every generated fact (names, prices, dates, addresses and quotes alike) for the user to replace (see [copy.md](https://www.google.com/search?q=references/copy.md)).
5. **Free images only.** Never use paid or licensed stock unless the user explicitly says to. See [imagery.md](https://www.google.com/search?q=references/imagery.md).
6. **Every loop has a cap.** The hero review runs at most twice, the page review once. A run always ends with a delivered page.

## Pick the path

| Request | Path |
| --- | --- |
| A new site, page or section, or a redesign of one | **Full run**, steps 1–11 below |
| A small change to an existing design: copy, a color, a spacing fix, a new section in the existing style | **Light path**: read [edits.md](https://www.google.com/search?q=references/edits.md) and follow it |
| A dashboard, admin panel, app screen or documentation | Out of scope. Do the work normally, but still apply [floor.md](https://www.google.com/search?q=references/floor.md) and [slop.md](https://www.google.com/search?q=references/slop.md) |

When unsure whether a change is small, ask: does it need a new visual decision (new layout, new palette, new type)? If yes, it's a full run for that section.

## Use what your environment has

This skill runs in many agents and models. Use these capabilities if you have them; otherwise take the fallback and say so in the design notes.

| Capability | Used for | Fallback if missing |
| --- | --- | --- |
| A structured question tool (multiple-choice card) | The question round | Ask the same questions in one plain message |
| Sub-agents (a fresh context you can hand a task to) | Blind hero and page reviews | Review your own screenshots as a stranger would, using only the inputs the reviewer would get |
| Shell with Node 18+ | `lint.mjs`, `deal.mjs`, `shot.mjs` | Apply the checks by reading the code against [floor.md](https://www.google.com/search?q=references/floor.md) and [slop.md](https://www.google.com/search?q=references/slop.md); pick directions yourself (step 4) |
| Playwright + Chromium | Screenshots and the render audit | Lint only, plus a careful read of the CSS at each breakpoint |
| Image generation | Custom imagery | Free photo sources or built visuals ([imagery.md](https://www.google.com/search?q=references/imagery.md)) |
| Web search / fetch | Finding free photos, checking facts about the client | Built visuals; ask nothing extra |

Scripts live in this skill's `scripts/` folder; `<skill-dir>` below means the folder this `SKILL.md` is in. Run them with that path, for example `node <skill-dir>/scripts/lint.mjs index.html`. `lint.mjs` and `deal.mjs` need nothing but Node. If `shot.mjs` reports Playwright missing, run `npm install && npx playwright install chromium` once in `<skill-dir>/scripts/`; if that isn't possible, take the fallback. Keep run files (screenshots, deal history) in `.web-design/` in the project, and suggest adding it to `.gitignore`.

## The full run

Work through these in order. Steps 2, 4, 6 and 7 are private work: write them to `.web-design/notes.md` in the project (create it), not to the user. The file keeps the brief, direction and plan in one place for the reviewers and for later steps.

### 1. Pre-flight

Read the project before anything else.

- `DESIGN.md` and `PRODUCT.md` in the project root: if they exist, they are the established system and audience. Extend them; don't replace them unless the user asked for a redesign.
- Existing tokens, Tailwind config, CSS variables, fonts and components. An existing coherent system wins over your taste.
- The stack. Build in the project's own framework. With no project, build one self-contained `index.html` with an `assets/` folder beside it.

### 2. Read the brief

Read [brief.md](https://www.google.com/search?q=references/brief.md), then write the brief block it describes: subject, audience and their scene, the one action, page type, business type, tone, and the material inventory (real, to generate, absent).

### 3. Ask once

Read [questions.md](https://www.google.com/search?q=references/questions.md) and run the question round: at most three questions, each with a recommended default, skipping anything the prompt already answers. Q1 is the adventurousness level and Q2 is the visual vibe/aesthetic direction, unless the prompt states them.

Record the answers. They set the **level** and **vibe** that the rest of the run follows:

| Level | Boldness budget | In one line |
| --- | --- | --- |
| Classic | None; one accent color | Polished and familiar; nothing surprises |
| Distinctive (default) | One signature, spent in one place | Clearly made for this brand, still instantly usable |
| Bold | Two or three places | Concept-led and memorable |
| Experimental | The concept runs through everything | Art-directed; conventions are optional |

The full settings for each level and vibe are in [questions.md](https://www.google.com/search?q=references/questions.md). At every level the floor still holds: one focal point per screen, accessible, fast, responsive.

### 4. Choose a direction

Read [directions.md](https://www.google.com/search?q=references/directions.md). Name the category's default page and its predictable opposite (both are off-limits), anchor your taste with the vibe's **craft benchmarks** (borrowing principles, never cloning layouts or assets), derive seven candidate worlds from the audience's culture, develop three into full directions—each committing to a specific **page architecture** from [craft-layout-motion.md](https://www.google.com/search?q=references/craft-layout-motion.md)—let `deal.mjs` pick among them, then raise the pick with one discipline borrowed from the runner-up.

Output, in `.web-design/notes.md`: the chosen world, the page architecture, the first-screen idea, the signature, the hero interactive/kinetic detail, and what you borrowed.

### 5. Write the copy

Read [copy.md](https://www.google.com/search?q=references/copy.md). Write every word on the page before any layout: headline, subhead, actions, section headings, body, proof, footer, form labels and errors. Layout serves words; words written into a layout come out as filler.

### 6. Source the images & craft the brand mark

Read [imagery.md](https://www.google.com/search?q=references/imagery.md) and get the images before planning the layout: the user's assets, then art-directed generated images or verified free photos, then built visuals (only for software UI, diagrams, or type-led concepts). **Never use crude hand-coded SVGs to stand in for physical products, rooms, food, or architecture.** If no logo was provided, design a bespoke SVG brand mark/monogram (never a generic rotated square or dot) and reuse it in the header, footer, and favicon.

This comes before the plan on purpose. A layout drawn around a photo you then can't find has to be redesigned mid-build. Look at every candidate image before you accept it, and record in `.web-design/notes.md` what you actually have: each image with its file, subject and source, or "no photos: built visuals" and what you'll build instead. The plan in step 7 is designed around that list, never around images you hope to find.

### 7. Plan the system, then review the plan

Read [craft-type-color.md](https://www.google.com/search?q=references/craft-type-color.md) and [craft-layout-motion.md](https://www.google.com/search?q=references/craft-layout-motion.md), then write a compact plan:

- 4–6 colors, each with a name from the direction's world (`--harbor`, `--chalk`, not `--gray-700`), a hex value and a role
- Typefaces with roles (display, text, utility), sizes and the scale ratio
- An ASCII wireframe of every section at desktop width following the chosen **page architecture** (not the default 7-band skeleton), with each image slot filled from the step 6 list
- The signature and the **Hero Living Moment** (one restrained interactive or kinetic detail in the hero, unless the user explicitly asked for no animation/motion)
- Three principles in plain words for this page

Then review the plan against the brief and [slop.md](https://www.google.com/search?q=references/slop.md). For each part ask: would a neighbouring prompt get this too? Revise anything that would, and note what changed. A plan is far cheaper to fix than a page.

### 8. Build the hero and review it blind

Read [floor.md](https://www.google.com/search?q=references/floor.md). Build the nav and the first screen only, with the full token system in place.

Then check it:

1. `node <skill-dir>/scripts/lint.mjs <file>` and fix every `floor` and `slop` finding. Findings marked `check` need your judgment. If the user explicitly asked for a banned item, pass `--allow <id>` (e.g. `--allow slop/violet`) and note it.
2. `node <skill-dir>/scripts/shot.mjs <file-or-url> --hero --out .web-design/shots/hero` (first screen at 1440 and 390 px, plus the render audit). Fix every `floor` finding.
3. Hand the screenshots to a sub-agent with the hero prompt from [review.md](https://www.google.com/search?q=references/review.md). The reviewer gets the screenshots, the brief block and the level, and nothing else: not your reasoning, not the code.

If the reviewer says `fix`, fix and review once more. Two rounds maximum; then move on.

### 9. Build the full page

Build every section from the plan. Every interactive element gets all its states: default, hover, focus-visible, active, disabled where relevant, plus loading, empty and error for forms. Write responsive behaviour as you go; don't leave mobile for the end.

### 10. Review the page once

1. Run `lint.mjs` on every changed file.
2. Run `node <skill-dir>/scripts/shot.mjs <file-or-url> --out .web-design/shots/page` (full-page and first-screen screenshots at 1440 and 390 px, plus the render audit). Add `--widths 1440,1024,768,390` if the layout changes a lot between breakpoints.
3. Hand the screenshots and audit to a fresh sub-agent with the page prompt and rubric from [review.md](https://www.google.com/search?q=references/review.md) (including the Human Gut-Check).

Fix everything ranked `must` in one batch, plus as many `should` items as are quick. Re-run lint and shots to confirm the fixes, but don't start a second review round.

### 11. Deliver

1. Write `DESIGN.md` from [assets/DESIGN.template.md](https://www.google.com/search?q=assets/DESIGN.template.md) and `PRODUCT.md` from [assets/PRODUCT.template.md](https://www.google.com/search?q=assets/PRODUCT.template.md) in the project root, so later runs and edits keep this system and don't ask the same questions again.
2. Hand off the page with short design notes in this shape:

```markdown
**Direction:** <world> — <one sentence on why it fits this audience>
**Level & Vibe:** <level> · <vibe> (<chosen by user | default>)
**Architecture:** <chosen page architecture>
**Signature:** <the one thing a visitor will remember>
**Generated content to replace before launch:** <every fact you generated: quotes, numbers, names, prices, dates, contact details, stubs; or "none". The full list with locations is in PRODUCT.md>
**Images:** <source of each image, license if any; generated images marked>
**Fallbacks used:** <any capability that was missing, or "none">
**What would make it better:** <the one or two real assets or facts the user could supply>
```

Keep the notes under 15 lines. The page should speak for itself.

## Rule tiers

| Tier | Meaning | Where |
| --- | --- | --- |
| Floor | Never broken. Checked by `lint.mjs` and `shot.mjs` before delivery | [floor.md](https://www.google.com/search?q=references/floor.md) |
| Slop | Enforced bans on the AI look. Only the user's own words unlock one | [slop.md](https://www.google.com/search?q=references/slop.md) |
| Finish | Polish. Reported, never blocking | [floor.md](https://www.google.com/search?q=references/floor.md), last section |

## Reference map

Read each file at the step named; don't preload them all.

| File | Read when |
| --- | --- |
| [references/brief.md](https://www.google.com/search?q=references/brief.md) | Step 2, every full run |
| [references/questions.md](https://www.google.com/search?q=references/questions.md) | Step 3, and whenever you need a level's settings |
| [references/directions.md](https://www.google.com/search?q=references/directions.md) | Step 4 |
| [references/copy.md](https://www.google.com/search?q=references/copy.md) | Step 5, and for any copy change on the light path |
| [references/imagery.md](https://www.google.com/search?q=references/imagery.md) | Step 6, and whenever an image is needed |
| [references/craft-type-color.md](https://www.google.com/search?q=references/craft-type-color.md) | Step 7, before choosing fonts or colors |
| [references/craft-layout-motion.md](https://www.google.com/search?q=references/craft-layout-motion.md) | Step 7, before the wireframe or any animation |
| [references/floor.md](https://www.google.com/search?q=references/floor.md) | Before writing any UI code (step 8, light path) |
| [references/slop.md](https://www.google.com/search?q=references/slop.md) | Step 7 plan review, and before delivery |
| [references/review.md](https://www.google.com/search?q=references/review.md) | Steps 8 and 10, to brief the reviewers |
| [references/edits.md](https://www.google.com/search?q=references/edits.md) | Light path only |
| [assets/DESIGN.template.md](https://www.google.com/search?q=assets/DESIGN.template.md), [assets/PRODUCT.template.md](https://www.google.com/search?q=assets/PRODUCT.template.md) | Step 11 |
