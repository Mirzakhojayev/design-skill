# The slop list

These are the marks of an AI-generated page: choices so common in model output that visitors now read them as "made by AI". Each was named independently by several of the most-used design skills. They are **enforced**: none ships unless the user's own words ask for it.

**How a ban is unlocked:** only by the user's explicit words in the prompt or a later message ("use Inter", "I want a purple gradient"). Your own judgment, the direction, or the level never unlocks one. When the user unlocks a ban, use it well and note it in the design notes.

**Why a list isn't enough:** remove one default and the model drifts to the next most likely one. That's why the direction process ([directions.md](directions.md)) and visual vibe ([questions.md](questions.md)) come first. This list catches what slips through; it doesn't create a design.

The ID after each item is what `shot.mjs` reports from the rendered page. Items without an ID are checked in the plan review (step 7) and by the reviewers.

## Color

| Tell | Why it reads as AI | Instead | ID |
| --- | --- | --- | --- |
| Purple-to-blue or violet gradients, violet glows, lavender accents | The single most recognized AI-page color; it came from early AI product branding and every model learned it | A palette from the direction's world | `slop/violet` |
| **Dark-navy (`#090F19`–`#0F172A`) + glowing sky-blue/cyan (`#38BDF8`/`#3B82F6`) buttons + faint background grid** | The #1 LLM-generated B2B/enterprise SaaS template look | A light flagship canvas (Apple/Stripe/Ramp discipline) or a neutral near-black with hairline borders and light CTAs (Vercel/shadcn discipline), with zero navy tint and zero button glow; exact values come from the subject's world | `slop/dark-navy-saas` |
| Cream ground (near `#F4F1EA`) + high-contrast serif + terracotta accent (near `#D97757`) | Became the "tasteful" model default once purple was banned | Only if the direction's world is genuinely that, and then with a distinct type voice | — |
| Near-black ground (`#0A0A0A`–`#111`) with a single acid-green, lime or vermilion accent | The "dev tool" default | Either **Stark Monochrome Carbon** (pure white CTAs, neutral zinc hairlines, zero neon) or a dark palette carrying a genuine muted hue from the world | — |
| **Skill house-style rut:** cool stone-gray ground (`#D8D5CC`–`#E8ECE7`) + charcoal-slate band + rust/amber/cobalt accent + `1px` sharp hairline boxes + `IBM Plex Mono` corner spec codes | Became this skill's own accidental mono-aesthetic once purple and cream-terracotta were banned; makes a bakery, a luxury watch and a tech startup all look like an industrial blueprint | Match palette, surface and metadata density to the chosen **vibe** ([questions.md](questions.md)). Use industrial blueprint styling *only* when the subject and vibe explicitly call for technical/architectural craft | — |
| **Skill house-style rut #2 (v0.9):** full-bleed misty or dusk photo graded cool and desaturated + thin serif headline bottom-left + Plus Jakarta Sans body + cream rectangle button top-right + small tracked caps spec labels | Five of seven v0.9 example sites shipped this same first screen for a bike maker, an architect, an aircraft, a perfumer and a spa | Take light, time of day and grade from the brand ([imagery.md](imagery.md)); vary the first-screen composition between directions ([directions.md](directions.md)); check the shared history (`deal.mjs --recent`) | — |
| Gradient text (`background-clip: text`) | Decoration standing in for hierarchy | Weight, size or a solid color | `slop/gradient-text` |
| Gray text on colored backgrounds | Looks washed out and often fails contrast | Tint secondary text from the background hue | — |

## Type

| Tell | Why it reads as AI | Instead | ID |
| --- | --- | --- | --- |
| Inter, Roboto, Arial, Helvetica, Open Sans or the system font stack as the display or only face | The defaults every model reaches for | Faces chosen for the subject and vibe ([craft-type-color.md](craft-type-color.md)) | `slop/default-font` |
| The faces models reach for first: Plus Jakarta Sans, Cormorant, Fraunces, Syne, Space Grotesk, IBM Plex, Playfair Display, DM Sans, Manrope, Outfit, Sora, Geist | Each became a house font of AI-made sites (Plus Jakarta Sans appeared in every example this skill produced in v0.9) | Choose by character ([craft-type-color.md](craft-type-color.md)); one of these only with a reason specific to the subject, written in the notes | `slop/overused-font` (check) |
| One word in the headline set in italic, serif or a different color | The model's favourite way to fake emphasis | Let the whole headline carry the weight, or restructure it | — |
| A small tracked ALL-CAPS label (eyebrow) above every heading | Fills space and signals "template" | Delete it; the heading carries itself. One eyebrow in a whole page, with real information, at most | `slop/eyebrow` |
| Middle-dot meta strings ("Design · Build · Ship") and arrows glued to link text ("Learn more →") | Filler rhythm | Real words; links styled as links | — |

## Layout

| Tell | Why it reads as AI | Instead | ID |
| --- | --- | --- | --- |
| **Default 7-band skeleton** (sticky 72px nav + 50/50 split hero + uniform card grid + dark inverted 4-step band + 2-col form + 4-col footer) at `Distinctive` or above | Feels like an AI assembly line even with custom colors and fonts | Pick one of the distinct page architectures in [craft-layout-motion.md](craft-layout-motion.md) | — |
| Rows of identical rounded cards (icon + heading + text) as the page structure | The universal "features" block | Vary structure: a collapsed `1px` hairline grid, a clean table, a sequence, a diagram, or one large feature beside tight captions | — |
| Cards inside cards | Nesting with no meaning; classic enterprise AI clutter | Flat-first layout: one container level, hairline dividers, or tonal bands ([craft-layout-motion.md](craft-layout-motion.md)) | `slop/nested-cards` |
| Hero-metric block: huge number, small label, three stats, gradient accent | Fake dashboard energy | Numbers in sentences, or one real figure set large because it's the offer | — |
| Section numbers (01 / 02 / 03) when the content isn't a sequence | Decoration pretending to be structure | Number only real steps | — |
| Everything centered, every section the same width and rhythm | No hierarchy, no pacing | Vary alignment, width and density between sections | — |
| Logo strip of invented "trusted by" companies | Fake proof is obvious | Real customer logos, or no strip | — |

## Surface & Imagery

| Tell | Why it reads as AI | Instead | ID |
| --- | --- | --- | --- |
| **Pastel-tinted status pills with colored dots** (`● Pending`, `● Signed`, `● Active` in pale amber/green/red rounded pill backgrounds stacked down tables or lists) | Classic Tailwind / LLM dashboard badge cliché that instantly screams AI-generated | Plain typographic status text (medium weight, restrained text color), a crisp 12px monochrome vector icon (check/clock/dash) with no pill fill, or a clean `1px` neutral hairline tag without a colored dot | `slop/status-dot-pills` |
| **Fake app chrome & SaaS theater** (macOS 3-dot window traffic lights, pulsing green `"99.99% SLA"` / `"LIVE SANDBOX"` navbar pills, glowing CTA box-shadows, cursor spotlight gradients on dark panels) | Instant tell of an LLM-generated SaaS demo rather than a real flagship software site | Frameless or crisp `1px`-bordered authentic UI surfaces (shadcn/ui, Stripe, Apple, Google Antigravity discipline), calm static metadata, and monochrome or solid non-glowing CTAs | `slop/fake-app-chrome` |
| **Lazy placeholder logo mark** (a single rotated diamond/square, plain dot, or generic box next to plain text) | Looks unfinished and instantly signals a template when no client logo was supplied | Craft a bespoke SVG monogram, crest, or brand symbol tailored to the subject and reuse it in header, footer, and favicon ([imagery.md](imagery.md)) | — |
| **Toy SVG interactive widgets** (hand-coded SVG rotary knobs, dials, gauges, or 2D sine-wave widgets placed beside real studio photography) | Looks like a low-quality developer widget next to real photography and breaks art direction | Interact through the photography/media itself: hover-to-reveal photo lists, sticky full-bleed photo crossfades, real-photo finish/lighting swaps, or looping video/GIF ([imagery.md](imagery.md)) | `slop/toy-svg-widget` |
| **Crude hand-coded geometric SVGs standing in for real photography** of physical products, food, rooms, architecture, or sculptures | Instant "AI HTML demo" tell; flat vector shapes cannot replace material light and texture | Generate art-directed imagery or fetch verified photos ([imagery.md](imagery.md)); reserve SVG for logos, icons, and diagrams | — |
| The same default gray drop shadow (`0 4px 6px rgba(0,0,0,.1)` and friends) slapped on every box | Default Tailwind look | Intentional depth strategy for the vibe: tonal layering, crisp hairline dividers, or soft atmospheric shadows only on true elevated/floating elements | — |
| One border-radius on everything, regardless of size | No system | Radius scaled to element size, or a deliberate sharp system | — |
| Glassmorphism (blur + translucency) as decoration | Trend residue | Only where something actually sits over rich photography or motion | — |
| A colored bar down one side of a rounded card | Generated "callout" look | Full border, tint or a leading label | — |
| Blurry gradient blobs or orbs in the background | Filler for an empty hero | A real photograph, interactive canvas, or deliberate composition | — |

## Motion

| Tell | Why it reads as AI | Instead | ID |
| --- | --- | --- | --- |
| Identical generic fade-and-slide-up wallpaper on every single paragraph and card | Repetitive template motion | Purposeful, varied choreography calibrated to the level and user's motion preference ([craft-layout-motion.md](craft-layout-motion.md)) | — |
| Hover lift or glow on non-clickable elements | Noise; hover should mean "interactive" | Tactile hover physics only on interactive elements | — |
| Elements animating in from `scale(0)` | Nothing in the real world appears from nothing | Start at `scale(0.95)` with opacity | `slop/scale-zero` |

## Content

| Tell | Why it reads as AI | Instead | ID |
| --- | --- | --- | --- |
| Emoji used as icons or in headings | Instant tell | An icon set, or no icon | `slop/emoji` |
| Generic stock situations (handshakes, people pointing at laptops, glowing brains, circuit boards) | Says nothing about this business | Images of this subject ([imagery.md](imagery.md)) | — |
| Buzzword copy (see [copy.md](copy.md), Banned phrasing) | Reads as machine-written | Specific claims in the subject's vernacular | `slop/buzzword` |
| Sparkle ✨ icons and "AI-powered" badges | The visual cliché of AI products | Say what it does | `slop/sparkle` |
