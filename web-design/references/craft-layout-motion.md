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
| **Sticky Split-Screen Narrative** | One side (`45–55%`) stays `position: sticky` showing the primary photo, product, or interactive stage while the opposite column scrolls through story, details, specs and booking | Hardware, flagship product launches, studios, case studies |
| **Asymmetrical Magazine / Bento Spread** | Mixed aspect-ratio photo + type spreads with strong scale contrast (one massive hero feature beside tight captions, full-bleed photo breaks, offset editorial columns—no uniform card rows) | Fashion, culture, design studios, `Playful & Tactile`, `Editorial & Warm` |
| **Interactive Full-Viewport Stage / Poster Index** | Oversized display type or live interactive canvas owns the viewport, paired with floating corner/rail navigation, horizontal-scroll gallery rail, or layered spatial overlays | Events, creative tech, music/audio, `Bold` and `Experimental` |
| **Classic Structured Landing** | Proven top-to-bottom rhythm with clean 12-column grids and predictable navigation | Strictly for `Classic` level or when the brief explicitly asks for conventional SaaS structure |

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

## Motion

### Frequency decides

How often someone sees an animation decides whether it should exist:

| How often | What to do |
| --- | --- |
| Constantly (menus, tabs, every hover in a list) | Instant or nearly: 0–120 ms, or no animation |
| Often (buttons, form feedback) | Short and responsive: 120–200 ms |
| Occasionally (modals, drawers, a section reveal) | Standard: 200–400 ms |
| Once (the first load, the signature moment) | This is where delight goes: 400–1200 ms, orchestrated |

Never animate what the user triggered from the keyboard repeatedly. Never make someone wait for an animation to finish before they can act.

### The orchestrated moment

At Distinctive, the page has one: usually the first load of the hero, or the signature section as it enters. Choreograph it: elements arrive in a deliberate order with staggered delays (60–120 ms apart), one easing curve, one direction of travel. One well-made moment reads as craft; motion on everything reads as a template. Bold and Experimental may add more moments (see the level settings in [questions.md](questions.md)), each still deliberate.

### Technique

- Easing: ease-out for things entering (`cubic-bezier(0.16, 1, 0.3, 1)` is a good strong ease-out), ease-in-out for things moving on screen. Avoid linear except for continuous loops, and avoid ease-in for entrances (it feels sluggish).
- Animate `transform`, `opacity`, `filter` and `clip-path`. Don't animate layout properties.
- Enter from `scale(0.95)` and `opacity: 0`, not from `scale(0)`.
- Popovers and menus scale from where they were triggered (`transform-origin` at the trigger).
- Buttons respond to press: `:active { transform: scale(0.97); }`.
- Prefer CSS transitions for interactive states (they can be interrupted); keyframes for one-off sequences.
- Scroll-linked effects: use CSS scroll-driven animations (`animation-timeline: view()`) where supported, with the content fully visible when unsupported.

### Reduced motion

Wrap every non-essential animation:

```css
@media (prefers-reduced-motion: no-preference) {
  .hero-title { animation: rise 700ms cubic-bezier(0.16, 1, 0.3, 1) both; }
}
```

Content must be fully visible and usable with motion off. Never hide content at `opacity: 0` waiting for an animation that may not run.
