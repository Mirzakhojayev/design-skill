# Craft: layout and motion

Read before drawing the wireframe in step 7, and before writing any animation.

## Layout

### One focal point per screen

At every scroll position, one thing is clearly most important. A screen with three equally loud elements has none. This holds at Experimental too: an unconventional layout still has a hierarchy.

### Break the 7-band skeleton (choose a page architecture)

Do **not** default to the same standard landing-page stack (`sticky 72px nav → 50/50 split hero with box on right → uniform card grid → dark inverted 4-step band → 2-column form → 4-column footer`). At `Distinctive`, `Bold`, and `Experimental`, commit to one of these distinct page architectures in step 4 and carry it through the wireframe:

| Architecture | Structure & feel | Best for |
| --- | --- | --- |
| **Full-Bleed Photographic / Cinematic Cover** | Edge-to-edge full-viewport imagery (`100svh`), floating minimal or transparent nav over calm image area, large-format editorial bands with generous whitespace | Luxury, hospitality, gyms, architecture, venues, physical products, `Editorial & Warm` |
| **Sticky Split-Screen Narrative** | One side (`45–55%`) stays `position: sticky` showing the primary photo, product, or interactive stage while the opposite column scrolls through story, details, specs and booking | Hardware, flagship product launches, enterprise modules, studios, case studies |
| **Asymmetrical Magazine / Bento Spread** | Mixed aspect-ratio photo + type spreads with strong scale contrast (one massive hero feature beside tight captions, full-bleed photo breaks, offset editorial columns—no uniform card rows) | Fashion, culture, design studios, `Playful & Tactile`, `Editorial & Warm` |
| **Interactive Full-Viewport Stage / Poster Index** | Oversized display type or live interactive canvas owns the viewport, paired with floating corner/rail navigation, horizontal-scroll gallery rail, or layered spatial overlays | Software flagships, creative tech, developer tools, events, `Bold` and `Experimental` |
| **Classic Structured Landing** | Proven top-to-bottom rhythm with clean 12-column grids and predictable navigation | Strictly for `Classic` level or when the brief explicitly asks for conventional SaaS structure |

### Enterprise & Software Surface Discipline (Flat-First, Border-Over-Box)

Heavy enterprise, developer, and flagship product pages (Apple, Google Antigravity, Next.js / Vercel, shadcn/ui, Stripe, Ramp, Palantir) feel authoritative because they **refuse to wrap every thought in a floating rounded card**:

- **Flat-first structure:** Separate sections and dense capabilities with full-bleed tonal bands (`#FFFFFF` alternating with `#F5F5F7` on light, or `#09090B` with `#111113` on dark) and **collapsed `1px` hairline grid rules** (shared borders between cells, zero gaps, zero drop shadows)—not grids of rounded boxes inside boxes.
- **Reserve elevation for the real product:** Only the live interactive product stage, floating command palette (`⌘K`), or modal/drawer gets elevation. Marketing copy, capability lists, and metrics sit directly on the canvas or inside clean hairline tables.
- **Real interactive artifacts over toy chrome:** For complex software (ERP, EDO, DevTools, AI platforms), put a genuine interactive artifact on the page—a `⌘K` command bar, live schema/API switcher, stateful workflow step, or real TCO calculator—styled with the **exact same typographic restraint** as the rest of the site. Never wrap it in fake macOS 3-dot window headers, pulsing green SLA pills, or glowing borders.
- **Ground software in the real world when applicable:** If the software runs factories, ports, logistics, finance, or physical teams, pair the crisp product UI with **real art-directed photography** of that physical environment so the page never collapses into a wall of CSS rectangles.

### The grid

- Pick a grid that serves the chosen architecture: 12 columns for editorial/bento spreads, 6 or 8 for magazine layouts, asymmetric splits (5/7, 4/8) for split narratives, or full-bleed sections that break out of any container.
- Set a content max-width (usually 1200–1440 px for layout, ~65ch for text). Full-bleed sections break out deliberately.
- Alignment is a decision: a left-aligned page with one centered moment reads stronger than a page where everything is centered.

### Rhythm and pacing

- Use a spacing scale (e.g. 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px) and nothing off it.
- Group tightly, separate generously: related items 8–16 px apart, sections 96–160 px apart at desktop.
- More space above a heading than below it, so it belongs to what follows.
- **Vary the sections.** If three sections in a row share the same structure (heading, then a row of three items), change one. Pacing (dense, then open, then dense) keeps people scrolling.

### First-screen compositions

Pick the one the architecture and material call for; don't default to a centered stack or a boxed 50/50 split.

| Composition | When |
| --- | --- |
| Image-led: full-bleed photograph, text over a calm area | Places, products, food, gyms, luxury, anything visual |
| Type-led: the headline is the visual, set very large | Strong copy, Bold and Experimental |
| Split: text on one side, image or live stage on the other | Asymmetric split or sticky split-screen narrative |
| Product in place: the real UI built live in the hero | Software, at any level |
| Index: the first screen is a list or table of the content | Portfolios, editorial, catalogs |
| Collage or layered: several images and type overlapping | Creative, events, Experimental |

### Navigation and footer

- **Vary navigation to fit the architecture:** floating transparent bar over full-bleed hero, minimal corner anchors, pill nav, or side rail at `Bold`/`Experimental`—not automatically a solid 72px sticky bar.
- Mobile nav: a clear menu button with an accessible label; the primary action stays visible or one tap away.
- Footer: contact, address or location, hours if relevant, legal links, and a final restatement of the action. Footers are a design opportunity (oversized wordmark, a closing photograph), not an afterthought.

### Responsive

Design mobile as its own composition, not a squashed desktop. Reorder for the small screen: the image may come after the headline, a sticky split stacks cleanly, a table becomes a list. Check widths 390, 768, 1024, 1440 while building.

## Motion & Interactive Craft

Restraint does not mean lifelessness. A page that snaps abruptly or only does tiny `4px` fades feels like a static wireframe, not a flagship studio build. Motion auto-maps from Q1 (defaulting to **Refined** at `Distinctive`, reserving full **Awwwards-grade Cinematic** motion for **`Experimental`**) and can be overridden anytime by the user's prompt ([questions.md](questions.md)).

### Motion Tiers

| Tier | Default For | What Ships |
| --- | --- | --- |
| **Static** | Explicit *"no animation / static"* override only | Zero decorative animation, no Hero Living Moment, instant state switches (only accessible hover/focus states). |
| **Subtle** | `Classic` (or *"minimal motion"*) | Calm staggered hero entrance + crisp hover/press/focus (`scale(0.98)`) + gliding active tab/pill indicators + icon morphs. No scroll parallax or cursor canvases. |
| **Refined** *(default)* | `Distinctive` | **Noticeably alive and tactile out of the box:** masked hero headline entrance + restrained **Hero Living Moment** + gliding tab/segmented-control indicators + continuous number & state transitions (`180–280 ms`) + editorial photo settle (`scale(1.06 → 1.0)` inside `overflow: hidden` frames) + hover-to-reveal photo previews or tactile row states + smooth modal/drawer scale-from-`0.97` reveals. |
| **Kinetic** | `Bold` (or *"kinetic / interactive"*) | Everything in **Refined** plus scroll-triggered `clip-path` photo reveals, sticky split-screen chapter/media syncing, subtle foreground/background scroll parallax, and smooth horizontal lookbook/gallery rails. |
| **Cinematic** *(Awwwards-grade)* | **`Experimental`** (or explicit *"Awwwards / cinematic"* override) | Reserved for the highest level: **masked line-by-line display typography reveals** (`overflow: hidden` line slides on load & scroll), **full-bleed `clip-path` image curtain wipes + `1.12 → 1.0` scale settle**, **sticky full-bleed photo/video crossfades driven by scroll**, **scroll-linked parallax depth between oversized type and photography**, **horizontal drag-scroll visual lookbooks**, and **hover-photo reveal indexes**—all 60fps, zero gimmicks. |

### Hero Living Moment (default on in Refined, Kinetic & Cinematic)

Unless the user explicitly asks for **no animation or motion** (`Static`) or `prefers-reduced-motion: reduce` is active, give every hero **one tasteful, restrained interactive or kinetic detail** so the first screen feels alive:

- **For visual/brand/product sites:** subtle slow Ken Burns photographic drift or video loop, real-photo state/mood switcher, hover-photo reveal index, or pointer-responsive spatial parallax—never a programmer-drawn SVG rotary knob or sine-wave widget (`slop/toy-svg-widget`).
- **For software/enterprise sites:** a subtle pointer-responsive architectural vector field behind the hero headline or a frameless live interactive workbench stage.
- **Keep it disciplined:** low contrast so text stays effortlessly readable, smooth 60fps `transform`/`opacity`/`clip-path` physics, zero neon glow, zero jarring bounce.

### Four Tactile Interaction Patterns (Default Craft Standard)

Build these into `Refined`, `Kinetic`, and `Cinematic` pages so every interaction feels physical rather than snapped:

1. **Gliding Active Indicators:** On tabs, segmented controls, and nav filters, glide a single indicator underline or pill smoothly via `transform` (`180–240 ms` ease-out) instead of abruptly toggling borders on and off.
2. **Continuous State & Number Transitions:** When a user drags a calculator slider, switches billing/currency/editions, or triggers a live action, smoothly interpolate updated numbers (`180–280 ms`) and crossfade view swaps cleanly.
3. **Photographic & Scroll Craft (Never Repetitive Fade-Up Wallpaper):** Skip putting identical fade-up animations on every paragraph. Use calm editorial photo settles (`scale(1.06 → 1.0)` at `Refined`), `clip-path` reveals and sticky chapter syncing at `Kinetic`, and full-bleed curtain wipes / sticky media crossfades / scroll parallax at `Cinematic` (`Experimental`).
4. **Honest Micro-Feedback & Anti-Gimmick Guardrails:** Give real actions crisp physical receipts—button press compression (`:active { transform: scale(0.98); }`), icon morphs (copy → checkmark, menu → close), smooth modal/drawer scale-from-`0.97` reveals—while **banning** perpetual peripheral loops (bouncing scroll arrows, pulsing status pills, infinite floating cards) and slow intro curtains that delay reading or clicking.

### Frequency decides

| How often | What to do |
| --- | --- |
| Constantly (menus, tabs, every hover in a list) | Snappy: 80–160 ms |
| Often (buttons, toggles, sliding pills, form feedback) | Responsive with tactile feel: 140–240 ms |
| Occasionally (modals, drawers, photo crossfades, number counts) | Smooth & deliberate: 260–460 ms |
| Once (first load, masked hero reveal, curtain wipe) | Choreographed delight: 550–1000 ms with tight staggered delays (`60–90 ms`) |

Never make someone wait for an animation to finish before they can click or read. Never hide content permanently at `opacity: 0` if JS or scroll observers fail.

### Technique

- Easing: strong ease-out for entrances, curtain wipes, and gliding indicators (`cubic-bezier(0.16, 1, 0.3, 1)`), gentle spring (`cubic-bezier(0.34, 1.56, 0.64, 1)`) only for playful/tactile micro-interactions, ease-in-out for continuous position shifts.
- Animate `transform`, `opacity`, `filter`, and `clip-path`. Never animate layout properties (`width`, `height`, `top`, `left`).
- Enter from `scale(0.95)`–`scale(0.97)` and `opacity: 0`, never `scale(0)`.
- Popovers and menus scale from where they were triggered (`transform-origin` at the trigger).
- **Deliberate depth:** Instead of flat `1px` boxes everywhere or identical Tailwind shadows, use tonal bands, collapsed `1px` hairline grids, or soft large-radius ambient shadows strictly on true elevated/floating elements.

### Reduced motion

Wrap every non-essential animation cleanly and ensure interactive canvases/demos still update on click when loops are paused:

```css
@media (prefers-reduced-motion: no-preference) {
  .hero-title { animation: rise 700ms cubic-bezier(0.16, 1, 0.3, 1) both; }
}
```
