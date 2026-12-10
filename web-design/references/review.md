# Reviews

Two reviews: the sketch comparison (step 4) and the final review (step 7). Both are done by someone who didn't build the design and sees only what a visitor sees.

## Why a separate reviewer, and why comparison

The model that built a design shares the blind spots that produced it, and asked to grade its own work on a 1–5 scale it mostly approves. Two things make a review sharper: a fresh context that never saw your reasoning or code, and **comparison** instead of absolute scores. "Which of these three is most recognizable?" gets an honest answer; "rate this from 1 to 5" gets a 4.

- **With sub-agents:** start a fresh sub-agent, give it the prompt below with the placeholders filled, and point it to the image files. Add nothing else.
- **Without sub-agents:** do it yourself as a separate step. Look only at the images and the inputs in the prompt, answer its questions literally, and write the result before you look at code again. Note "self-review" in the design notes.

Fill the placeholders from `.web-design/notes.md`: subject, audience and scene, the one action or task, track and level.

---

## A. Sketch comparison (step 4)

```text
You are choosing between three design sketches for the same brief. You did not make them and you won't be told what they were meant to be.

Inputs (and nothing else):
- sheet.png: sketches A, B and C side by side, at 1440 and 390 wide: <path>
- thumbs.png: the same three at thumbnail size: <path>
- What it is: <subject, one line>
- Who it's for: <audience and scene, one line>
- What they should do: <the one action, or for an interface the main task>
- Track and level: <Page | Site | Interface> · <Classic | Distinctive | Bold | Experimental>

Answer in this order:
1. Thumbnail test. Looking only at thumbs.png, finish the sentence "It's the one with …" for each of A, B and C. Then say which answers name something only this business would have, and which are generic.
2. Which sketch would a visitor still remember tomorrow, and why, in one line each.
3. Which one makes the offer (or the task) clearest in five seconds?
4. Your pick, in one line: A, B or C, and the one reason.
5. The single biggest weakness of your pick, and one quality from another sketch that would fix it, if any.

Be blunt. Don't suggest code. Don't ask questions.
```

Take the pick unless it fails the floor or the user's own words. Write the pick and the reason in one line in the notes.

---

## B. Final review (step 7)

```text
You are reviewing a finished design before it goes to the client. You did not build it and you will not be told why anything is the way it is. The bar is an Awwwards Site of the Day.

Inputs (and nothing else):
- Screenshots, one screen at a time in scroll order: <fold-1440.png and screen-1440-NN.png, then fold-390.png and screen-390-NN.png; for Site and Interface, the same for each page type>
- Automated findings: <the findings list from shot.mjs>
- What it is: <subject, one line>
- Who it's for: <audience and scene, one line>
- What they should do: <the one action, or for an interface the main task>
- Track and level: <Page | Site | Interface> · <level>

Answer in this order, one or two lines each:
1. Thumbnail test: imagine the first screen (and, for Site or Interface, one inner screen) at 300 px wide. Finish "It's the one with …". Is that something only this business would have?
2. Studio or demo: does this look like a studio designed it, or like something assembled from defaults? Name the exact parts that look assembled.
3. The idea: is one idea still visible below the first screen and on inner pages, or does the page turn into a standard template after the top?
4. Clarity: within five seconds, what is it, who is it for, what do you do? (Interface: can you see where to start and finish the main task within five seconds?)
5. Craft: alignment, spacing rhythm, type details, image treatment, states. Name anything sloppy.
6. Phone: is 390 px its own composition, or a squashed desktop? Anything cut off, overlapping or too small to tap?
7. Average tells: any of these? A centered stack or boxed 50/50 hero; identical card rows; caps labels above every heading; a row of big numbers; same radius and shadow everywhere; fade-up on every section; purple or gradient text; stock situations; emoji icons; (Interface) the dark-sidebar + four-KPI-cards + line-chart template, pastel status pills, fake window chrome.

Then list at most 10 fixes, worst first, one line each naming where and what, tagged:
- `must`: broken, unreadable, inaccessible, an average tell, fails the thumbnail test, or the idea is lost below the top
- `should`: clearly improves the design
- `could`: polish

Don't suggest code. Don't ask questions.
```

## After the final review

Fix every `must` and the quick `should` items in one batch, re-run `shot.mjs`, and deliver. There is no second round. If a `must` couldn't be fixed (often: real photos or facts are needed), say so plainly under "What would make it better" in the design notes.
