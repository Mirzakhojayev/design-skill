# web-design skill

An Agent Skill that turns one prompt, plus one short round of questions, into a finished, distinctive website: designed, built, checked and reviewed before you see it.

**Version 0.1.0** · first version, for testing. See [CHANGELOG.md](CHANGELOG.md).

## What it does

Language models pick the most probable choice on every design axis, so AI-made sites all look alike: Inter, purple gradients, centered heroes, rows of identical cards, fade-ins everywhere. This skill replaces each probable choice with a decided one:

1. **Asks once.** One card, up to three questions. The main one: how adventurous should the design be (Classic, Distinctive, Bold, Experimental)? Each level changes concrete settings.
2. **Explores privately.** Seven candidate visual worlds from the audience's culture, three full directions, a weighted random pick so runs don't converge, then the pick is improved with one discipline from the runner-up.
3. **Writes the copy first**, then plans the system (palette, type, wireframe) and reviews the plan before writing code.
4. **Builds the hero first** and has it reviewed blind by a sub-agent that sees only screenshots.
5. **Builds the page**, lints it, screenshots it, and runs one fresh-eyes review with a rubric.
6. **Delivers** the page with short design notes, plus `DESIGN.md` and `PRODUCT.md` so later edits stay consistent.

Small edits ("change the button color", "add an FAQ section") take a light path: no questions, the existing system kept, quality checks run.

**Scope:** websites, landing pages and website UI sections. Not dashboards, app screens or docs.

## Install

The skill is the [`web-design/`](web-design) folder. It follows the open Agent Skills format, so it works with any agent that reads `SKILL.md` skills.

**Claude Code**: copy the folder into your skills directory:

```bash
cp -r web-design ~/.claude/skills/          # available in every project
# or
cp -r web-design .claude/skills/            # this project only
```

**Other agents** (OpenAI Codex, Gemini CLI, Cursor, GitHub Copilot and others): copy `web-design/` into the agent's skills folder. Locations differ by agent and version, so check its docs.

**Scripts (optional, recommended):** the screenshot script needs Playwright once:

```bash
cd ~/.claude/skills/web-design/scripts     # wherever you installed it
npm install
npx playwright install chromium
```

`lint.mjs` and `deal.mjs` need only Node 18+. Without Node or Playwright the skill still runs, using fallbacks it reports in the design notes.

## Use

Just ask for a site or page:

> Landing page for a pottery studio that runs beginner wheel classes in Edinburgh

The skill triggers on requests to create, design, redesign, restyle or adjust a site, page or section, and when you say a design looks generic. In Claude Code you can also call it by name: `/web-design`.

Run files (screenshots, deal history) go in `.web-design/` in your project. Add it to `.gitignore`.

## Repo layout

```
web-design/                    the skill (install this folder)
├── SKILL.md                   the contract, the 11-step run, the light path
├── references/                read on demand, one level deep
│   ├── brief.md               reading the prompt; page and business types
│   ├── questions.md           the question round and the four level settings
│   ├── directions.md          seven worlds, three directions, deal, raise
│   ├── copy.md                headlines, actions, banned phrasing, generated proof
│   ├── floor.md               measurable rules that hold at every level
│   ├── slop.md                enforced bans on the AI look
│   ├── craft-type-color.md    choosing faces, scale, palettes, tokens
│   ├── craft-layout-motion.md grids, pacing, compositions, motion by frequency
│   ├── imagery.md             free sources only, art direction, generation
│   ├── review.md              prompts for the blind hero and page reviewers
│   └── edits.md               the light path for small changes
├── assets/                    DESIGN.md and PRODUCT.md templates
└── scripts/
    ├── lint.mjs               static floor and slop checks
    ├── shot.mjs               screenshots and render audit (Playwright)
    └── deal.mjs               weighted direction pick with history
tests/                         fixture pages and a script that checks the scripts
TESTING.md                     how to test the skill in Claude Code, with test prompts
```

## Development

Run the script tests after changing `lint.mjs`, `shot.mjs` or `deal.mjs`:

```bash
bash tests/run.sh
```

Bump the version in `web-design/SKILL.md` (`metadata.version`), `web-design/scripts/package.json` and `CHANGELOG.md` together, and put the version in the commit message.
