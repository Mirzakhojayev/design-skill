# Changelog

## 0.1.0: first version (2026-12-07)

First testable version, built from the research on the most popular design skills (Anthropic frontend-design, UI/UX Pro Max, Impeccable, Taste Skill, Hallmark, Vercel Web Design Guidelines, Emil Kowalski's skills, Interface Design, Web Design Engineer).

### Added

- `SKILL.md`: the contract, an 11-step full run, a light path for small edits, a capability table with fallbacks so the skill works with any frontier model and agent.
- **Question round** (`questions.md`): at most three questions, defaults marked; four levels (Classic, Distinctive, Bold, Experimental) with concrete settings for layout, type scale, palette, motion, WebGL, imagery and word budget.
- **Directions** (`directions.md`): name the rut, seven worlds, three directions, weighted deal, raise with one discipline from the runner-up, mirror test.
- **Brief** (`brief.md`): grounding in the subject; page types; business types as waivable defaults for material.
- **Copy** (`copy.md`): copy before layout, banned phrasing, generated proof allowed but marked with `data-generated` and listed for replacement.
- **Floor** (`floor.md`): measurable accessibility, responsive, performance and system rules; finish details.
- **Slop list** (`slop.md`): enforced bans on the AI look, unlocked only by the user's own words.
- **Craft** (`craft-type-color.md`, `craft-layout-motion.md`): type selection and scale, palettes from the world, tokens, grid and pacing, first-screen compositions, motion by frequency of use.
- **Imagery** (`imagery.md`): user assets, then free sources or image generation, then built visuals; paid stock only on request.
- **Reviews** (`review.md`): blind hero review (max two rounds) and one page review with a 10-area rubric.
- **Light path** (`edits.md`).
- **Scripts**: `lint.mjs` (static checks for 14 floor rules and 19 slop rules, in HTML, CSS and JSX/Tailwind), `shot.mjs` (screenshots at chosen widths plus a render audit for overflow, contrast, tap targets, first screen, body size, fonts and broken images), `deal.mjs` (weighted pick with history).
- **Templates**: `DESIGN.md` in the open DESIGN.md format, `PRODUCT.md` for audience and question-round answers.
- **Tests**: fixture pages and `tests/run.sh`; `TESTING.md` with test prompts for Claude Code.

### Decisions in this version

- Scope is websites only (landing pages, marketing and product sites, portfolios, places, events, and their UI sections). Dashboards, app screens and docs are out.
- Small edits trigger the skill and take the light path.
- One page-review round (not three) to keep time and cost reasonable.
- Screenshots default to 1440 and 390 px; more widths on request.
- No style database and no always-on hooks.
