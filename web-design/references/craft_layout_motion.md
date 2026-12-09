# Craft: layout and motion

Read before drawing the wireframe in step 7, and before writing any animation.

## Layout

### One focal point per screen

At every scroll position, one thing is clearly most important. A screen with three equally loud elements has none. This holds at Experimental too: an unconventional layout still has a hierarchy.

### Break the 7-band skeleton (choose a page architecture)

Do **not** default to the same standard landing-page stack (`sticky 72px nav → 50/50 split hero with box on right → uniform card grid → dark inverted 4-step band → 2-column form → 4-column footer`). At `Distinctive`, `Bold`, and `Experimental`, commit to one of these distinct page architectures in step 4 and carry it through the wireframe:

| Architecture | Structure & feel | Best for |
| --- | --- | --- |
| **Full-Bleed Photographic / Cinematic Cover** | Edge-to-edge full-viewport imagery (`100svh`), floating minimal or transparent nav over calm image area, large-format editorial bands with generous whitespace | Luxury, hospitality, architecture, venues, physical products, `Editorial & Warm` |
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
| Image-led: full-bleed photograph, text over a calm area | Places, products, food, luxury, anything visual |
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

## Motion & Surface Depth

Restraint does not mean lifelessness. A site that feels flat, rigid, and motionless reads like a wireframe, not a studio build. Match kinetic energy and surface depth to the chosen **level**, **vibe**, and any explicit user request for motion:

| Level / Request | Motion & depth budget |
| --- | --- |
| **Classic** | Crisp hover, focus, and press states (`120–200 ms`); calm surface hierarchy |
| **Distinctive** | Choreographed hero entrance + smooth tab/drawer/modal state transitions + tactile hover physics on interactive items |
| **Bold** (or user asks for motion) | Multi-section scroll choreography (`IntersectionObserver` or CSS `animation-timeline: view()`), smooth interactive view/mode switches, subtle parallax or sticky-stage transitions, and layered surface lighting/elevation where it fits the vibe |
| **Experimental** | Motion as a core material: scroll-driven scenes, cursor-reactive typography or canvases, horizontal gallery rails, and fluid state morphs—paired with a clear visual focal point |

### Frequency decides

| How often | What to do |
| --- | --- |
| Constantly (menus, tabs, every hover in a list) | Snappy: 80–160 ms |
| Often (buttons, toggles, form feedback) | Responsive with tactile feel: 140–220 ms |
| Occasionally (modals, drawers, showcase reveals) | Smooth & deliberate: 260–450 ms |
| Once (first load, signature stage) | Choreographed delight: 500–1100 ms with staggered delays (`60–120 ms`) |

Never make someone wait for an animation to finish before they can click or read. Never hide content permanently at `opacity: 0` if JS or scroll observers fail.

### Technique

- Easing: strong ease-out for entrances (`cubic-bezier(0.16, 1, 0.3, 1)`), gentle spring (`cubic-bezier(0.34, 1.56, 0.64, 1)`) only for playful/tactile micro-interactions, ease-in-out for continuous position shifts.
- Animate `transform`, `opacity`, `filter`, and `clip-path`. Never animate layout properties (`width`, `height`, `top`, `left`).
- Enter from `scale(0.95)` and `opacity: 0`, not `scale(0)`.
- Popovers and menus scale from where they were triggered (`transform-origin` at the trigger).
- Buttons respond to press (`:active { transform: scale(0.97); }`).
- **Deliberate depth:** Instead of flat `1px` boxes everywhere or identical Tailwind shadows, use layered tonal surfaces, subtle directional lighting/highlights, or soft large-radius ambient shadows on key floating elements when the vibe calls for warmth, luxury, or tactility.

### Reduced motion

Wrap every non-essential animation cleanly and ensure interactive canvases/demos still update on click when loops are paused:

```css
@media (prefers-reduced-motion: no-preference) {
  .hero-title { animation: rise 700ms cubic-bezier(0.16, 1, 0.3, 1) both; }
}
```
