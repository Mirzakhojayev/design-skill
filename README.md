# web-design

An Agent Skill that turns a single prompt and one short round of questions into a finished, distinctive website: designed, built, checked, and reviewed before you see it.

**Version 0.7.0** · Introduced enterprise-grade aesthetic standards (Flagship Product Light & Stark Monochrome Dark), flat-first surface discipline, and strict bans on generic AI UI tropes.

## How it Works

Because language models pick the most probable choice on every design axis, AI-generated sites tend to look identical: Inter font, purple gradients, centered heroes, rows of identical cards, and fade-ins everywhere. This skill shifts away from template-heavy defaults toward art-directed, accessible, and distinct website designs by replacing probable choices with decided ones:

1. **Asks once.** Presents one card with up to three questions to establish the visual vibe. The main one determines how adventurous the design should be (Classic, Distinctive, Bold, Experimental), with each level altering concrete structural settings.
2. **Explores privately.** Generates seven candidate visual worlds from the audience's culture and three full directions. It utilizes vibe-based craft reference benchmarks with an explicit anti-cloning rule and enforces non-standard page architectures. V0.7.0 prioritizes two high-end aesthetic vibes: **Flagship Product Light** (luminous canvases) and **Stark Monochrome Dark** (true neutral carbon dark modes).
3. **Plans & Writes.** It writes the copy first, then plans the system (palette, typography, wireframe) and mandates bespoke SVG brand marks if none are provided. 
4. **Builds the hero first.** This includes applying upgraded kinetic motion guidelines and enforcing real art-directed photography for physical subjects. It dictates a strict **flat-first surface discipline**, utilizing full-bleed tonal bands, monochrome buttons, and collapsed 1px zinc hairline grids instead of generic nested cards. It is then reviewed blind by a sub-agent that only sees screenshots.
5. **Builds the page & reviews.** Lints the code, captures screenshots, and runs a fresh-eyes review against a strict rubric. A human gut-check review gate ensures clean, high-contrast visual design—explicitly permanently banning the dark-navy SaaS aesthetic rut, fake macOS window chrome, glowing neon status pills, and low-contrast text pairings.
6. **Delivers the result.** Outputs the page alongside short design notes, plus `DESIGN.md` and `PRODUCT.md` files to ensure future edits stay consistent.

*Note for small edits:* Requests like "change the button color" or "add an FAQ section" take a light path: no questions are asked, the existing system is kept, and quality checks are run immediately.

**Scope:** Websites, landing pages, and website UI sections. *Not for dashboards, app screens, or documentation.*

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

The skill triggers on requests to create, design, redesign, restyle, or adjust a site, page, or section—or when you mention that a design looks generic. In Claude Code, you can also invoke it directly by typing `/web-design`.

**Note:** Run files (screenshots, notes) are saved in a `.web-design/` folder in your project; add it to your `.gitignore`. The design history that keeps sites from looking alike is shared across projects in `~/.web-design/history.json`.

## Repository Layout

```text
web-design/                    # The skill (install this folder)
├── SKILL.md                   # The contract, the 11-step run, and the light path
├── references/                # Read on demand, one level deep
│   ├── brief.md               # Reading the prompt; page and business types
│   ├── questions.md           # The question round and the four level settings
│   ├── directions.md          # Seven worlds, three directions, deal, raise
│   ├── copy.md                # Headlines, actions, banned phrasing, generated proof
│   ├── floor.md               # Measurable rules that hold at every design level
│   ├── slop.md                # Enforced bans on the generic AI look
│   ├── craft-type-color.md    # Choosing faces, scale, palettes, tokens
│   ├── craft-layout-motion.md # Grids, pacing, compositions, motion by frequency
│   ├── imagery.md             # Free sources only, art direction, generation
│   ├── review.md              # Prompts for the blind hero and page reviewers
│   └── edits.md               # The light path for small changes
├── assets/                    # DESIGN.md and PRODUCT.md templates
└── scripts/
    ├── shot.mjs               # Screenshots + floor and slop checks on the rendered page (Playwright)
    └── deal.mjs               # Weighted direction pick + cross-project design history
```