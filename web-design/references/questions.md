# The question round

One round, at the start of a full run, before any design work. Never on the light path, never mid-run.

## Why ask at all

A full run is long and expensive. The two things you can't reliably infer from a short prompt are **how far** the user wants the design to go and **what visual feel** will satisfy them. Guessing wrong—giving a stark brutalist grid to someone who wanted warm luxury, or a glowing dark SaaS dashboard to someone who wanted Apple-grade light precision—wastes the whole run. A single short round removes that risk without turning the job into an interview.

## Rules

- **At most three questions**, in one card or one message. Each has a recommended default, marked as such.
- **Skip what's already answered.** Check the prompt, attached files, `PRODUCT.md` and `DESIGN.md` first. "Make it wild" answers Q1. "Clean like Apple" or "dark like Vercel" answers Q2. Attached photos answer Q3.
- **If nothing is left to ask, don't ask.** Say in one line which level, vibe and assumptions you're using, then start.
- **Use a structured question tool if you have one** (a multiple-choice card). Otherwise ask in one plain message with numbered options, and say that replying "go" accepts the defaults.
- **"You decide", "go", or no answer** means the defaults apply. In a run with nobody to answer (scheduled, headless, batch), don't wait: use the defaults and say so in the design notes.
- **Never ask about hex codes, font names or CSS layouts.** Ask for *feel* and *ambition*; translating that into type, color and structure is your job.
- **Write the answers to `PRODUCT.md`** at delivery, so the next run doesn't ask again.

## Q1: How adventurous should the design be?

Ask this unless the prompt already says. Phrase the options for a non-designer:

| Option | Description to show the user |
| --- | --- |
| Classic | Polished and familiar. Easy for anyone to use, nothing that surprises. |
| Distinctive (recommended) | Clearly made for your brand, still instantly easy to use. |
| Bold | Unexpected and memorable, built around one strong idea. |
| Experimental | Art-directed, award-site energy. Breaks conventions on purpose. |

Map loose wording in prompts: "clean", "simple", "professional", "corporate" → Classic. "Modern", "nice", "good-looking" or nothing → Distinctive. "Stand out", "striking", "creative", "unique" → Bold. "Wild", "crazy", "award-winning", "Awwwards", "experimental", "art" → Experimental.

### Level settings

Each level changes concrete settings, so the answer changes the build, not just the tone of the notes. Read the row for the chosen level and apply it in steps 4–9.

| Setting | Classic | Distinctive | Bold | Experimental |
| --- | --- | --- | --- | --- |
| Boldness budget | None; quality lives in craft | One signature in one place | Two or three places | The concept runs through the whole page |
| Layout | Proven patterns, clear grid, symmetric sections allowed | Breaks the category template in one or two places | Concept-led; sections differ in structure | Unusual grids, overlaps, non-standard navigation allowed if still findable |
| Type scale ratio | 1.2–1.25 | 1.25–1.333 | 1.333–1.5 | 1.5+ or deliberately extreme contrasts |
| Display size (desktop hero) | 48–64 px | 56–88 px | 72–140 px | Whatever the concept needs, up to full-bleed type |
| Palette | Tinted neutrals + one accent | Neutrals + one accent + one supporting color | Wider palette; color can carry whole sections | Color as a primary material; full-bleed fields, inversions |
| Default Motion Tier | **Subtle** | **Refined** *(default)* | **Kinetic** | **Cinematic** *(Awwwards-grade)* |
| Shaders, WebGL, 3D | No | Only if it is the signature and the subject earns it | Allowed where the subject supports it | Allowed; always with a static fallback |
| Imagery | Clean, well-lit, conventional crops | Art-directed: consistent grade and crop | Large, cropped with intent, image-led sections | Images as composition: masks, collage, scale contrasts |
| Words per screen | ~60–80 (visual: ~40) | ~45–65 (visual: ~25–45) | ~35–55 (visual: ~15–30) | Visual-first (~10–25); let imagery carry the screen |
| Risk you may take with convention | None | Small | Real | Large, but every task still completable |

### Motion tier overrides (no extra question needed)

Motion auto-maps from Q1 (defaulting to **Refined** at `Distinctive`) so the kickoff stays capped at 3 questions. If the user's prompt mentions motion explicitly, override the default tier immediately and apply the matching rules in [craft-layout-motion.md](craft-layout-motion.md):

- **Static** (*"no animation"*, *"no motion"*, *"static"*): Zero decorative motion, no Hero Living Moment, instant state swaps.
- **Subtle** (*"minimal motion"*, *"calm"*, *"subtle"*): Crisp hover/press/focus, gliding active indicators, icon morphs, calm hero entrance.
- **Refined** *(default at `Distinctive`)*: Choreographed hero entrance, Hero Living Moment, gliding tab/pill indicators, continuous number & state transitions, calm scroll craft (photo scale/sticky sync), and tactile micro-feedback.
- **Kinetic** (*"interactive"*, *"kinetic"*, *"animated"*): Everything in Refined plus scroll-triggered `clip-path` photo reveals, sticky chapter/media syncing, subtle parallax, and horizontal lookbook rails.
- **Cinematic** *(default at `Experimental`, or *"Awwwards"*, *"cinematic"*, *"motion-heavy"*)*: Full Awwwards-grade choreography—masked line-by-line headline reveals, full-bleed `clip-path` photo curtain wipes (`1.12 → 1.0`), sticky full-bleed media crossfades, scroll-linked parallax depth, and hover-photo reveal indexes.

The floor ([floor.md](floor.md)) is identical at every level: Experimental changes the look, never whether the page works.

## Q2: What visual vibe fits best?

Ask this unless the prompt already states a clear aesthetic mood. This keeps the skill from forcing one house style (like austere brutalism or dark-navy AI SaaS) onto a user who wanted warmth, luxury, Apple-grade light clarity, or stark monochrome developer precision.

| Option | Description to show the user |
| --- | --- |
| Flagship Product & Enterprise (Light) | Luminous white/soft-neutral surfaces, monumental type, crisp product showcases, purposeful kinetic motion (Apple, Google Antigravity, Stripe, Ramp). |
| Stark Monochrome Tech (Dark) | True carbon-black ground, razor-sharp 1px hairlines, pure-white primary actions, zero neon glow (Next.js / Vercel, shadcn/ui, Palantir, Raycast). |
| Editorial & Warm | Magazine typography, natural light, generous space, human storytelling. |
| Sleek & Minimal Luxury | Quiet confidence, restrained palette, crisp proportions, refined surfaces. |
| Playful & Tactile | Saturated color, expressive type, physical charm, lively micro-interactions. |
| Bold Poster & Avant-Garde | Oversized graphic type, high-contrast color fields, architectural grids. |
| Match the subject (recommended) | Let the subject and audience dictate the visual world. |

Map loose wording in prompts: "Apple-like", "Google", "enterprise", "clean SaaS", "ERP", "modern product", "bright tech" → Flagship Product & Enterprise (Light). "Dark mode", "black", "Next.js", "Vercel", "shadcn", "developer", "monochrome dark", "Palantir" → Stark Monochrome Tech (Dark). "Classy", "elegant", "luxury", "refined" → Sleek & Minimal Luxury. "Warm", "magazine", "organic", "cozy", "artisan" → Editorial & Warm. "Fun", "colorful", "friendly", "playful", "vibrant" → Playful & Tactile. "Brutalist", "edgy", "poster", "gallery", "Swiss" → Bold Poster & Avant-Garde.

Use the chosen vibe to filter your seven candidate worlds in step 4 ([directions.md](directions.md)) and your palette and typography choices in step 7 ([craft-type-color.md](craft-type-color.md)).

## Q3: Real material (or ambiguous subject)

Ask at most one final question so the card never exceeds three questions total:

- **If the prompt names no product or has two genuinely different audiences**, ask to clarify the subject/audience using concrete options derived from the prompt (plus "Invent one for me (recommended)").
- **Otherwise, if the user attached nothing and the project has no assets**, ask what real material the page can use:

| Option | Description to show the user |
| --- | --- |
| I'll attach images | Logo, photos or product screenshots. The page will lead with them. |
| I have real details | Real numbers, quotes, prices or names to include. Paste them in your reply. |
| Make it all up (recommended) | I'll write realistic content and use generated or free images where good ones exist, and list everything to replace before launch. |

If they choose to attach, wait for the files before step 4. That is the only time the run pauses after the question round.

## Example card

For the prompt "landing page for my pottery studio", with nothing attached:

1. **How adventurous should the design be?** Classic · Distinctive (recommended) · Bold · Experimental
2. **What visual vibe fits best?** Flagship Product & Enterprise (Light) · Stark Monochrome Tech (Dark) · Editorial & Warm · Sleek & Minimal Luxury · Playful & Tactile · Bold Poster & Avant-Garde · Match the subject (recommended)
3. **What real material can the page use?** I'll attach images · I have real details · Make it all up (recommended)
