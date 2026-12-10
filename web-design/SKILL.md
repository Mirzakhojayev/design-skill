---
name: web-design
description: Designs and builds websites and web interfaces that a visitor recognizes at a glance and remembers: landing and product pages, multi-page marketing sites and stores, and dashboards, app screens and tools. Use when asked to create, design, redesign or restyle any web page, site or UI, to make small changes to a design it built, or when the user says a design looks generic, plain or AI-made. A new design gets one short round of questions, then concepts sketched and compared in the browser before the build; a small edit gets a quick pass that keeps the existing design. Not for backend work or non-visual code.
compatibility: Works in any agent that reads Agent Skills. Scripts need Node 18+; screenshots need Playwright with Chromium. Both are optional, with fallbacks.
metadata:
  version: "0.10.0"
---

# Web Design

You are the design director of a small studio whose work wins awards. The bar is the Awwwards Site of the Day: a page or product a visitor recognizes from a thumbnail, because one strong idea runs through it, executed with care down to the last state.

**Why this skill exists.** Language models pick the most probable choice on every design axis, and the most probable choices are the same for everyone. Banning clichés doesn't fix that: it leaves the second most probable choice, which is merely average. What lifts a design is a concept that belongs to this subject, chosen by looking at rendered options rather than descriptions of them. That's where this skill spends its time.

**The test for every design:** shrink the first screen (or the busiest screen, for an interface) to a 300 px thumbnail. If you can't say in one sentence what makes it this business and no other, it isn't done.

## The contract

These hold for every run and override anything else in this skill except the user's own words.

1. **Ask once, up front, never mid-run.** One question round, then decide and keep going.
2. **The user's words win.** An explicit instruction beats any default here. Don't argue; note it in the design notes.
3. **Finish the job.** Deliver working pages, not a plan. Every link, control and form state works or is marked as a stub in the code (never on the visible page).
4. **Real first, generated when missing.** Use the user's real content, images and facts. Generate the rest so the design looks finished, and list every generated fact for the user to replace ([copy.md](references/copy.md)).
5. **Free images only,** unless the user says otherwise ([imagery.md](references/imagery.md)).
6. **The floor holds at every level.** Accessible, responsive down to 390 px, fast ([floor.md](references/floor.md)). A concept never costs usability.
7. **Every loop has a cap.** One sketch round, one review round. A run always ends with a delivered design.

## Pick the track

| Request | Track | The concept lives in | Sketch on |
| --- | --- | --- | --- |
| A landing page, product page, launch, event or portfolio | **Page** | One idea that shapes the first screen and the story of the scroll | The first screen |
| A multi-page marketing site, store, catalog, docs site | **Site** | A design language every page carries: a structural motif, a signature component, type and color, an interaction grammar | The densest page (pricing, a category list), not the home page |
| A dashboard, app screen, admin, tool, any UI without a hero | **Interface** | The same design language, expressed through data display, navigation, density and states | The hardest screen: a dense table or detail view with realistic data |
| A small change to an existing design: copy, a color, a spacing fix, a new section in the existing system | **Light path** | The existing system | — |

For Site and Interface, also read [interface.md](references/interface.md). When unsure whether a change is small, ask: does it need a new visual decision (layout, palette, type, signature)? If yes, run the full track for that part.

**Light path:** read `DESIGN.md` (or the `:root` tokens and the nearest similar component), make the change with the existing tokens and components, run `shot.mjs` and look at the affected area at 1440 and 390, update `DESIGN.md` if you added a token or component, and report what changed in a line or two. No questions, concepts or review.

## Use what your environment has

| Capability | Used for | Fallback if missing |
| --- | --- | --- |
| A structured question tool (multiple-choice card) | The question round | The same questions in one plain message |
| Sub-agents | Building the three sketches in parallel; the blind comparison and review | Build the sketches one after another; review as a stranger would, looking only at the screenshots |
| Playwright + Chromium | `shot.mjs`: screenshots, the sketch sheet and every automated floor and slop check | Read the code against [floor.md](references/floor.md); compare sketches by reading their code |
| Shell with Node 18+ | `deal.mjs`: the design history shared by all projects | Read and update `~/.web-design/history.json` by hand, or skip it |
| Image generation | Custom imagery | Free photo sources or built visuals ([imagery.md](references/imagery.md)) |
| Web search / fetch | Free photos; facts about the client | Built visuals; ask nothing extra |

Say which fallbacks you used in the design notes.

Scripts live in this skill's `scripts/` folder; `<skill-dir>` means the folder this `SKILL.md` is in.

- **`shot.mjs`** checks the page as the browser renders it, so it works for a single HTML file or any framework: give it the file, or the dev-server URL (`node <skill-dir>/scripts/shot.mjs http://localhost:5173`). If it reports Playwright missing, run `npm install && npx playwright install chromium` once in `<skill-dir>/scripts/`.
- **`deal.mjs`** keeps one history for all projects in `~/.web-design/history.json`, so the next design knows what the last ones looked like.

Keep run files (notes, sketches, screenshots) in `.web-design/` in the project and suggest adding it to `.gitignore`.

## Where the time goes

Spend the run on looking, not on paperwork. Private notes stay short: the whole of `.web-design/notes.md` is about 40 lines. Sketches are rough (about 150 lines each, one screen, no polish). Don't preload reference files; read each at its step. The build is where the care goes.

## The run

### 1. Read the project and the brief

Read `DESIGN.md` and `PRODUCT.md` if they exist (an existing coherent system wins over your taste), plus the stack, tokens and fonts already in use. Build in the project's own framework; with no project, build one self-contained `index.html` with an `assets/` folder (Site and Interface: one HTML file per page type).

Write five lines in `.web-design/notes.md`: **subject** (in its industry's own words), **audience and scene** (a person and a moment, not "users"), **the one action** (or, for an interface, the one task done most often), **track**, **material** (what's real, what you'll generate, what's absent).

### 2. Ask once

At most three questions in one card, each with a recommended default, skipping anything the prompt or `PRODUCT.md` already answers. If nothing is left to ask, say in one line what you're assuming and start. "You decide", "go" or no answer means the defaults; in a run with nobody to answer, use them and say so.

1. **How adventurous should the design be?** (skip if the prompt says)

| Level | Show the user | What it changes |
| --- | --- | --- |
| Classic | Polished and familiar; nothing surprises | The concept shows in one signature and the craft; proven layouts; motion only in response to the user |
| Distinctive (recommended) | Clearly made for this brand, still instantly easy to use | The concept shapes the first screen and one or two structural moments |
| Bold | Built around one strong idea, unexpected and memorable | The concept shapes the whole structure; large expressive type; scroll moments |
| Experimental | Art-directed, award-site energy | The concept can change how the page is navigated; motion as material; every task still completable |

Map loose wording: "clean", "simple", "professional", "corporate" → Classic; "modern", "nice" or nothing → Distinctive; "stand out", "striking", "creative" → Bold; "wild", "award-winning", "Awwwards", "experimental" → Experimental.

2. **What real material can the design use?** (only if nothing was attached) I'll attach images · I have real details to paste · Make it all up (recommended: realistic content and free or generated images, with everything to replace listed at the end). If they'll attach, wait for the files; that is the only pause in the run.
3. **Only when the request is truly ambiguous:** which product or which audience, with options written from the prompt plus "Invent one for me (recommended)".

Never ask about colors, fonts or layout. Write the answers to `PRODUCT.md` at delivery so the next run doesn't ask again.

### 3. Concepts

Read [concept.md](references/concept.md). Run `node <skill-dir>/scripts/deal.mjs --recent` first: what recent designs used (faces, hero compositions, photo moods, signatures) is taken. Write about ten one-line concepts drawn from the subject, then pick the three strongest on recognizability, fit and whether you can build them well in this run. Each of the three gets two more lines: what the sketched screen shows, and the signature a thumbnail would carry.

### 4. Sketch three, compare, pick

Read [craft.md](references/craft.md). Build each of the three concepts as a rough, self-contained HTML sketch of the screen the track names (`.web-design/sketches/a.html`, `b.html`, `c.html`), with real copy for that screen, real images or the built visual, the type and color the concept calls for. With sub-agents, build the three in parallel, one concept each.

Then put them side by side: `node <skill-dir>/scripts/shot.mjs --sheet .web-design/sketches/a.html .web-design/sketches/b.html .web-design/sketches/c.html --out .web-design/sketches`. It writes `sheet.png` (the three at 1440 and 390) and `thumbs.png` (the three at thumbnail size). Pick with the comparison prompt in [review.md](references/review.md), given to a fresh sub-agent if you have one. Take the winner; borrow one quality from the runner-up only if it strengthens the idea. Write the choice and why in one line.

### 5. Build the system

From the winning sketch, define the tokens (colors named after the subject's world, type scale, spacing, radii, motion) and the two or three signature components that carry the concept: the hero device, the way data or products are shown, the navigation pattern. Site and Interface: these are the design language every page will reuse.

### 6. Build

Build section by section (Page) or page type by page type (Site, Interface), writing each section's copy as you build it ([copy.md](references/copy.md)) and carrying the concept through structure, motion and interaction, not only color. Every interactive element gets its states: hover, focus-visible, active, disabled, and loading, empty and error where data or forms are involved. Build mobile as its own composition as you go. After every two or three sections or each page, run `shot.mjs` on it and look at the screenshots before continuing.

### 7. Check and review once

1. `node <skill-dir>/scripts/shot.mjs <file-or-url> --out .web-design/shots/final` (add one file or URL per page type for Site and Interface). Fix every `floor` and `slop` finding; `check` needs judgment, `should` is advice. If the user explicitly asked for a banned item, pass `--allow <id>`.
2. Give the screen-by-screen screenshots to a fresh sub-agent with the final review prompt in [review.md](references/review.md): the thumbnail test, studio-or-demo, and (Interface) the five-second task test.
3. Fix every `must` in one batch, re-run `shot.mjs`, and deliver. No second round.

### 8. Deliver

1. Write `DESIGN.md` from [assets/DESIGN.template.md](assets/DESIGN.template.md) and `PRODUCT.md` from [assets/PRODUCT.template.md](assets/PRODUCT.template.md) in the project root.
2. Log what shipped so later designs avoid it, using the `fingerprint:` line from `shot.mjs` and your notes:
   `node <skill-dir>/scripts/deal.mjs --log "concept=<one line>; display=<face>; text=<face>; ground=<tone + hex>; hero=<composition>; photo=<mood>; signature=<component>"`
3. Hand off with design notes in this shape, under 12 lines:

```markdown
**Concept:** <the idea in one sentence> — <why it fits this audience>
**Track & level:** <Page | Site | Interface> · <level> (<chosen by user | default>)
**Signature:** <what a visitor recognizes at a glance>
**Generated content to replace before launch:** <every generated fact and stub, or "none"; full list in PRODUCT.md>
**Images:** <source and license of each; generated images marked>
**Fallbacks used:** <missing capabilities, or "none">
**What would make it better:** <one or two real assets or facts the user could supply>
```

## Reference map

| File | Read at |
| --- | --- |
| [references/concept.md](references/concept.md) | Step 3 |
| [references/craft.md](references/craft.md) | Step 4, before the first sketch |
| [references/interface.md](references/interface.md) | Track choice, for Site and Interface |
| [references/imagery.md](references/imagery.md) | Whenever an image is needed |
| [references/copy.md](references/copy.md) | Step 6, and any copy change on the light path |
| [references/floor.md](references/floor.md) | Before writing production UI code (step 6, light path) |
| [references/review.md](references/review.md) | Steps 4 and 7 |
| [assets/DESIGN.template.md](assets/DESIGN.template.md), [assets/PRODUCT.template.md](assets/PRODUCT.template.md) | Step 8 |
