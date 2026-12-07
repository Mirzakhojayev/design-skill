# Reviews

Two reviews, each done by someone who didn't build the page: the hero review (step 8) and the page review (step 10).

## Why a separate reviewer

The model that built a page shares the blind spots that produced it. Asked to critique its own work, it mostly approves it. A reviewer in a fresh context, seeing only what a visitor sees, catches what the builder can't. That's why the reviewer gets screenshots and the brief, and never the code or your reasoning.

## How to run a review

- **With sub-agents:** start a fresh sub-agent, give it the prompt below with the placeholders filled, and attach or point it to the screenshot files. Don't add anything else.
- **Without sub-agents:** do the review yourself in a separate step. Look only at the screenshots and the inputs listed in the prompt, answer its questions literally, and write the result before reading any code again. Note "self-review" in the design notes.

Fill the placeholders from your brief block and the question round. `<level>` is Classic, Distinctive, Bold or Experimental.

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
- Design level: <level> (Classic = familiar and polished; Distinctive = clearly this brand, one signature; Bold = concept-led; Experimental = art-directed, conventions optional)

First line of your answer: `ship` or `fix`.
Then at most five findings, one line each, worst first.

Ask yourself:
1. In five seconds, can you tell what this is, who it's for and what to do? Is the action visible at both widths?
2. Does the headline say something only this business could say? Swap in a competitor's name: does it still work?
3. Does anything look like a template or like AI output: a centered stack with a pill label above the headline, a gradient blob, purple or violet, identical cards, an empty or gray box, a tiny ALL-CAPS label above the heading, one headline word in a different style, stock-photo clichés?
4. Is there one clear focal point, and is the strongest visual thing on this screen? Is the image (if any) large enough to matter?
5. Does the type feel chosen for this subject, or default?
6. Does the boldness match the level? Too timid for Bold or Experimental, or too loud for Classic, is a finding.
7. At 390 wide: is anything cut off, cramped, overlapping or too small to tap?

Do not suggest code. Do not ask questions. Describe what you see and what is wrong.
```

Act on every finding that's specific. Ignore findings that contradict the user's own words. If the answer was `fix`, fix and run the review once more; after the second round, move on regardless.

---

## B. Page review prompt and rubric

Copy from here:

```text
You are reviewing a finished website before it goes to the client. You did not build it and you will not be told why anything is the way it is.

Inputs (and nothing else):
- Full-page screenshots: <paths, at 1440 and 390 wide>
- Render audit (automated checks): <paste the summary from shot.mjs>
- What the site is: <subject, one line>
- Who it's for: <audience and scene, one line>
- What a visitor should do: <the one action>
- Design level: <level> (Classic = familiar and polished; Distinctive = clearly this brand, one signature; Bold = concept-led; Experimental = art-directed, conventions optional)

Score each area 1–5 (5 = a top studio would ship it), with one line of reason:
1. First impression: would a visitor remember this site tomorrow?
2. Clarity: what it is, who it's for and what to do, within five seconds
3. Hierarchy: one focal point per screen; the eye knows where to go
4. Typography: chosen for the subject, clear scale, comfortable reading
5. Color: coherent, purposeful accent, nothing washed out
6. Layout and pacing: sections vary; spacing is consistent; nothing feels templated
7. Imagery: specific to this business, consistent treatment, no placeholders or broken images
8. Copy: specific, in the subject's language, no buzzwords or filler
9. Mobile: a real composition at 390, not a squashed desktop
10. Fit to level: boldness matches the level

Then list fixes, worst first, each tagged:
- `must`: broken, unreadable, inaccessible, a slop-list item (purple, eyebrow labels, identical cards, blobs, emoji icons, default fonts, fade-in on every section), or anything scored 1–2
- `should`: clearly improves the page
- `could`: polish

At most 12 fixes. One line each, naming the section and what to change. Do not suggest code. Do not ask questions.
```

## After the page review

Fix every `must` and the quick `should` items in one batch. Re-run `lint.mjs` and `shot.mjs` to confirm nothing regressed. There is no second review round: deliver.

If any area scored 1–2 and you couldn't fix it in the batch, say so plainly in the design notes under "What would make it better".
