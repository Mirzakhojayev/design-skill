# Reviews

Two reviews, each done by someone who didn't build the page: the hero review (step 8) and the page review (step 10).

## Why a separate reviewer

The model that built a page shares the blind spots that produced it. Asked to critique its own work, it mostly approves it. A reviewer in a fresh context, seeing only what a visitor sees, catches what the builder can't. That's why the reviewer gets screenshots and the brief, and never the code or your reasoning.

**Critically:** a page can pass every WCAG, lint, and no-slop checkbox and still feel like a sterile coding-agent wireframe. Both reviews below include a mandatory **Human Gut-Check**—any failure there is a `must` fix.

## How to run a review

- **With sub-agents:** start a fresh sub-agent, give it the prompt below with the placeholders filled, and attach or point it to the screenshot files. Don't add anything else.
- **Without sub-agents:** do the review yourself in a separate step. Look only at the screenshots and the inputs listed in the prompt, answer its questions literally, and write the result before reading any code again. Note "self-review" in the design notes.

Fill the placeholders from your brief block and the question round. `<level>` is Classic, Distinctive, Bold or Experimental; `<vibe>` is the chosen visual vibe; `<motion>` is Static, Subtle, Refined, Kinetic or Cinematic.

---

## A. Hero review prompt

Copy from here:

```text
You are reviewing the first screen of a website that is still being built. You did not build it and you will not be told why anything is the way it is.

Inputs (and nothing else):
- Screenshots: <paths to the hero screenshots at 1440 and 390 wide>
- What the site is: <subject, one line>
- Who it's for: <audience and scene, one line>
- What a visitor should do: <the one action>
- Design level, vibe & motion: <level> · <vibe> · <motion>

First line of your answer: `ship` or `fix`.
Then at most five findings, one line each, worst first.

Ask yourself:
1. Human Gut-Check: Does this first screen look like a real $50k design studio built it, or like an AI coding-agent demo? Would a real visitor pause and want to explore?
2. Visual-first craft & authenticity: On physical/consumer/product/hospitality/brand sites, does real art-directed photography or motion media carry the hero (rather than walls of text, crude hand-coded geometric SVGs, or toy SVG dials/gauges)?
3. In five seconds, can you tell what this is, who it's for and what to do? Is the action visible at both widths?
4. Does anything look like a template or AI house-style rut (purple-neon, dark-navy + cyan SaaS, pastel status-dot pills, fake macOS window chrome, tiny ALL-CAPS eyebrows, gradient blobs, identical cards)?
5. Is there one clear focal point, does the type/color/architecture match the chosen level, vibe & motion tier, and is 390px mobile clean with nothing cut off or cramped?

Do not suggest code. Do not ask questions. Describe what you see and what is wrong.
```

Act on every finding that's specific. Ignore findings that contradict the user's own words. If the answer was `fix`, fix and run the review once more; after the second round, move on regardless.

---

## B. Page review prompt and rubric

Copy from here:

```text
You are reviewing a finished website before it goes to the client. You did not build it and you will not be told why anything is the way it is.

Inputs (and nothing else):
- Screenshots, one screen at a time in scroll order: <paths to fold-1440.png and screen-1440-NN.png, then fold-390.png and screen-390-NN.png>
- Automated findings: <paste the findings list from shot.mjs>
- What the site is: <subject, one line>
- Who it's for: <audience and scene, one line>
- What a visitor should do: <the one action>
- Design level, vibe & motion: <level> · <vibe> · <motion>

First, answer the mandatory Human Gut-Check bluntly (one line each):
- Studio vs. AI demo: Does this feel like a real studio-shipped site or a coding-agent prototype?
- Visual authenticity & density: Do cohesive art-directed photographs/media carry the visual weight (65–75% viewport on consumer/product/brand sites) with zero crude SVGs or toy SVG widgets?
- Emotional satisfaction & motion fidelity: Would a real human visitor genuinely enjoy exploring this page, and does the choreography live up to its motion tier (e.g., masked reveals, full-bleed clip-path curtain wipes, sticky media crossfades, hover-photo indexes, and tonal rhythm at Experimental × Cinematic)?

Then score each area 1–5 (5 = a top studio would ship it), with one line of reason:
1. First impression & delight: would a visitor remember and enjoy this site tomorrow?
2. Clarity: what it is, who it's for and what to do, within five seconds
3. Hierarchy: one focal point per screen; the eye knows where to go
4. Typography: chosen for the subject and vibe, clear scale, comfortable reading
5. Color & depth: coherent palette, purposeful accent, intentional surface depth
6. Layout & architecture: breaks the default 7-band skeleton where appropriate; sections vary
7. Imagery & visual-to-text density: cohesive art-directed photography or motion media carries the story; tight copy; zero fake SVGs or toy widgets
8. Copy: specific, in the subject's language, no AI clichés or filler
9. Mobile: a real composition at 390, not a squashed desktop
10. Fit to level, vibe & motion: boldness, mood and kinetic/cinematic energy match what was asked for

Then list fixes, worst first, each tagged:
- `must`: broken, unreadable, inaccessible, fails the Human Gut-Check (feels like an AI demo, sterile wireframe, text-heavy when imagery should lead, or uses crude/toy SVGs beside photography), a slop-list item, or anything scored 1–2
- `should`: clearly improves the page
- `could`: polish

At most 12 fixes. One line each, naming the section and what to change. Do not suggest code. Do not ask questions.
```

## After the page review

Fix every `must` and the quick `should` items in one batch. Re-run `shot.mjs` (if available) to confirm nothing regressed. There is no second review round: deliver.

If any area scored 1–2 and you couldn't fix it in the batch, say so plainly in the design notes under "What would make it better".
