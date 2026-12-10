# Choosing a direction

The step that does the most against the AI look. A direction is a visual world plus a concrete page architecture and first-screen idea. You explore privately, commit to one, and never show the user the losers.

## Why this exists

Ask a model for a landing page and it produces the average of all landing pages it has seen. Ban one cliché and it moves to the next most likely one. The only reliable escape is to start from somewhere specific (this audience's world, filtered through the user's chosen vibe) and to compare several options before committing, so the first idea doesn't win by default.

## Craft benchmarks by vibe (study craft, never clone)

Use these real-world references strictly as **taste and craft anchors**—borrow their *discipline* (pacing, lighting, typographic tension, proportion, tactile motion), **never** copy their layouts, code, copy, photography, or brand marks 1-for-1. Study **one** benchmark per run, and not the one the last run studied (see the history in step 0 below): the same reference every time produces the same page every time.

Derive exact colors and fonts from this subject's world in step 7, not from the benchmark. The benchmark teaches discipline; the subject supplies the material.

| Vibe | Real-world craft benchmarks | What to study (not copy) |
| --- | --- | --- |
| **Flagship Product & Enterprise (Light)** | Apple, Google Antigravity, Stripe, Ramp, Notion | Luminous light canvases, monumental display clarity, real tactile/physics-led product motion, crisp frameless light-mode UI sheets, single restrained accent or monochrome CTAs, zero nested-card clutter |
| **Stark Monochrome Tech (Dark)** | Next.js / Vercel, shadcn/ui, Palantir, Raycast, Linear | Neutral near-black grounds with no blue tint, razor-sharp `1px` hairlines, inverted light primary buttons, zero neon glows, color strictly for tiny semantic signals |
| **Editorial & Warm** | Aesop, Kinfolk, Cereal Magazine, Flamingo Estate | Photography-first rhythm, generous breathing room, quiet editorial serif + sans pairing, warm natural light |
| **Sleek & Minimal Luxury** | Bottega Veneta, Rimowa, Dieter Rams / Braun, Bang & Olufsen | Extreme restraint, crisp architectural proportions, material lighting, zero visual clutter |
| **Maximalist / Opulent Luxury** | Gucci editorial campaigns, Buly 1803, Caffè Marchesi, La Mamounia | Rich jewel/velvet palettes, chiaroscuro photography, ornate framing, dramatic high-contrast serif typography |
| **Playful & Tactile** | Oatly, Figma Config, Poolsuite, Vacation Inc. | Fearless saturated color, expressive display typography, physical charm, joyful interactive details |
| **Bold Poster & Avant-Garde** | Studio Dumbar, Swiss International Style, Teenage Engineering, Awwwards SOTD studios | Extreme scale contrast, unconventional navigation, horizontal rails, tactile hardware precision, type-as-image |

## 0. Check what recent sites looked like

Models converge across runs, not just within one: every page can pass the slop list and still look like the last five pages this skill made. Before generating anything, read the shared history:

```bash
node <skill-dir>/scripts/deal.mjs --recent
```

It lists the last runs across all projects: display and text faces, ground tone, hero composition, photo mood and the benchmark studied. Treat everything in it as **taken**: don't repeat a display face, a hero composition or a photo mood from the last five runs unless this brief clearly demands it (and say why in the notes). Without a shell, read `~/.web-design/history.json` directly if you can; otherwise skip this step and say so.

## 1. Name the rut

Write down two things before generating anything:

- **The category default**: the page every competitor ships. For a SaaS/ERP tool: dark navy hero, glowing cyan button, pulsing green SLA dot, macOS 3-dot product mockup, logo strip, three feature cards. For a restaurant: full-bleed food photo, script logo, centered "Reserve" button.
- **Its predictable opposite**: what a model reaches for when told to avoid the default. For SaaS: warm cream editorial with a serif, or cool stone-gray architectural blueprint with `IBM Plex Mono` corner codes. For a restaurant: brutalist black-and-white type.

Both are off-limits as directions. If the brief's own words describe a vivid picture (a product name, a metaphor), its most literal reading joins the rut too: you may use it for at most one candidate.

## 2. Seven worlds

List seven concrete things from the audience's culture that they know by heart and that could carry this subject, filtered through the **vibe** chosen in step 3 ([questions.md](questions.md)). Draw from:

- Objects and materials of the field (a kiln log, a ship's manifest, a seed packet)
- Printed and graphic traditions the audience reads (transit maps, field guides, scientific journals, record sleeves, race programs, menus)
- Places and rituals (a market at dawn, a workshop bench, a trading floor)
- Interfaces the audience uses daily, for Persuade pages at most one candidate

For each, write one line on **why it resonates** with this audience and this subject, and one line on **how it looks**: its ground and main colors, its type voices, and the one signature that makes it recognizable.

Check the spread: if more than three of the seven share one material family (all paper, all screens, all industrial), you stopped at the obvious. Dig until the list spans at least three families.

## 3. Three directions

Pick the three strongest worlds, from different families, and develop each into a full direction—committing each to a distinct **page architecture** from [craft-layout-motion.md](craft-layout-motion.md):

```markdown
### <Direction name>
World:          <the world and why it fits>
Architecture:   <Full-Bleed Cover | Sticky Split-Screen | Magazine/Bento Spread | Interactive Stage/Poster Index | Classic>
First screen:   <what a visitor sees at 1440×900: composition, nav style, headline position and treatment, hero image/stage>
Photo mood:     <time of day, weather, light and grade, taken from the brand (or "no photos")>
Signature:      <the one thing they'll remember>
Motion moment:  <the one orchestrated movement, or "none" at Classic>
Type:           <display + text faces and how they behave>
Palette:        <4–6 named colors with hex values>
Risk:           <what could go wrong with this direction>
```

The three directions must differ in **first-screen composition**, not only in palette: for example a full-bleed photo with the headline top-right, a type-led screen with a small image inset, and a split with the product live on the left. A headline bottom-left over a full-bleed dusk photo is this skill's own most-repeated hero; use it only when the brief demands it.

Respect the level and vibe from the question round. At Classic, a direction is a clear, confident version of a familiar layout with a distinct palette and type voice; at Bold and Experimental it should break the default 7-band page skeleton. See the level settings in [questions.md](questions.md).

## 4. Deal, then judge

Rank the three by **audience fit** (would this audience feel it was made for them?) and **clarity** (would a first-time visitor understand the offer in five seconds?). Then let chance break the ranking habit:

```bash
node <skill-dir>/scripts/deal.mjs --options "Direction A|Direction B|Direction C" --key "<business type>"
```

The script favours the top-ranked option but not always, and avoids repeating a recent pick for the same key. Its history lives in `~/.web-design/history.json`, shared by every project. That's how the same prompt run twice gets two different pages.

Take the dealt direction unless it clearly loses to another on **both** axes. If you override it, write one line in the notes saying why. Without a shell, pick the top-ranked direction yourself and note that no deal was run.

## 5. Raise the pick

Before moving on, name the one *discipline* the runner-up had that the pick lacks, and add it to the pick. A discipline is a quality of system, not a costume: a palette's total commitment, a grid's density, a typographic hierarchy's severity, an image treatment's consistency. Borrowing a component (its button style, its display font) is a costume and doesn't count.

Write it as a line: `Raised with: <discipline> from <runner-up>`.

## 6. Mirror test

Last check before copy: would a neighbouring prompt in the same category get this exact direction? If yes, change one major decision (world, architecture, signature or first-screen composition) and say which.

## Output

In `.web-design/notes.md`: the chosen direction block, the raise line, and one line naming the rut you avoided. The user sees the direction only in the design notes at delivery.
