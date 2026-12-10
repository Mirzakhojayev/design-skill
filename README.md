# web-design

An Agent Skill for designing websites and web interfaces that people recognize at a glance and remember: landing and product pages, multi-page sites and stores, and dashboards and app screens. One prompt, one short round of questions, and the skill explores concepts, compares them in the browser, then builds, checks and reviews before you see the result.

**Version 0.11.0** · Rebuilt around concepts sketched and compared in pixels, with three tracks (Page, Site, Interface).

## How it works

Language models pick the most probable choice on every design axis, so AI-made sites look alike. Banning the clichés only leaves the next most probable choice, which is merely average. This skill spends its time where the difference is made: on a concept that belongs to the subject, chosen by looking at rendered options.

1. **Reads the brief and asks once.** Up to three questions; the main one is how adventurous the design should be (Classic, Distinctive, Bold, Experimental).
2. **Picks a track.** **Page** (landing and product pages), **Site** (multi-page sites, stores, docs) or **Interface** (dashboards, app screens, tools). On sites and interfaces the concept is a design language every screen carries, not a hero effect.
3. **Generates concepts.** About ten one-line ideas from the subject's own world, narrowed to three of different kinds, avoiding what recent designs used (a shared history across projects).
4. **Sketches three and compares them.** Three rough screens rendered side by side and at thumbnail size; a fresh reviewer picks the one that is recognizable at a glance.
5. **Builds the system, then the design,** section by section or page by page, with screenshots along the way.
6. **Checks and reviews once.** `shot.mjs` runs accessibility, layout and AI-tell checks on the rendered page (any stack), and a fresh reviewer applies the thumbnail test.
7. **Delivers** with short design notes, `DESIGN.md` and `PRODUCT.md`, and a list of every generated fact to replace before launch.

*Small edits* ("change the button color", "add an FAQ section") take a light path: no questions, the existing system kept, checks run.

## Installation

The skill is contained in the [`web-design/`](web-design) folder and follows the open Agent Skills format, making it compatible with any agent that reads `SKILL.md` files.

### Claude Code
Copy the folder into your skills directory:

```bash
# Available in every project
cp -r web-design ~/.claude/skills/          

# Available in this project only
cp -r web-design .claude/skills/            
```

### Other Agents
For OpenAI Codex, Gemini CLI, Cursor, GitHub Copilot, and others: copy the `web-design/` directory into your agent's respective skills folder. Check your specific agent's documentation for the exact path.

### Scripts (Optional but Recommended)
`shot.mjs` takes the screenshots and runs every automated check on the rendered page, so it works with any stack (a single HTML file, or your dev server's URL). It needs Playwright, installed once. `deal.mjs` needs only Node 18+.

```bash
cd ~/.claude/skills/web-design/scripts
npm install
npx playwright install chromium
```
*If Node or Playwright are not installed, the skill will still run using fallbacks and will report them in the design notes.*

## Usage

Simply ask your agent for a site or page:

> *"Landing page for a pottery studio that runs beginner wheel classes in Edinburgh"*

The skill triggers on requests to create, design, redesign or restyle a page, site or interface (including dashboards and app screens), or when you say a design looks generic. In Claude Code, you can also invoke it directly by typing `/web-design`.

**Note:** Run files (screenshots, notes) are saved in a `.web-design/` folder in your project; add it to your `.gitignore`. The design history that keeps sites from looking alike is shared across projects in `~/.web-design/history.json`.

## Repository Layout

```text
web-design/                    # The skill (install this folder)
├── SKILL.md                   # Contract, tracks, the 8-step run, the light path
├── references/                # Read at the step that needs them
│   ├── concept.md             # Generating and choosing concepts; the thumbnail test
│   ├── craft.md               # Type, color, composition and motion at award level; sketches
│   ├── interface.md           # Site and Interface tracks: design language, dashboards, states
│   ├── copy.md                # Voice, headlines, actions, generated content
│   ├── imagery.md             # Sources, generation, art direction, brand mark
│   ├── floor.md               # Accessibility, responsive and performance rules
│   └── review.md              # Sketch comparison and final review prompts
├── assets/                    # DESIGN.md and PRODUCT.md templates
└── scripts/
    ├── shot.mjs               # Screenshots, sketch sheets and every automated check (Playwright)
    └── deal.mjs               # Shared design history across projects
```