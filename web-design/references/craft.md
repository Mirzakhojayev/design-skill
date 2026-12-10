# Craft

Read before the first sketch (step 4). It covers how award-level work is executed: type, color, composition and motion. The concept decides *what*; this file is about doing it with care.

## What separates award work from competent work

Competent pages stack well-made rectangles: heading, paragraph, image, repeat, with even spacing. Award-level pages make a few bold decisions and execute them precisely. The moves that make the difference:

1. **Extreme scale contrast.** One element is very large, the rest small and quiet. A display headline at 8–15× the body size reads as a decision; a gentle 1.25 scale where everything is medium reads as a template.
2. **Layering.** Things overlap with intent: type crosses an image edge, an image sits behind the headline, a section's top edge overlaps the previous one. Flat stacks with equal gaps read as assembled.
3. **Asymmetry and tension.** Content anchored to an edge or a corner, with a large deliberate empty area. Everything centered, or every section a 50/50 split, has no tension.
4. **Continuity.** Something carries through the scroll: an element that stays and changes state, a line or motif that runs between sections, a color that shifts as you move. Sections feel like one piece, not a stack.
5. **One idea, everywhere.** The concept shows up in the details too: the cursor, the buttons, the 404, the footer, the loading state. Consistency of one idea beats variety of many.
6. **Fewer things, each finished.** Five sections with real care beat ten adequate ones. Cut a section before you make it generic.
7. **Detail at small sizes.** Labels, captions, numbers and footers set with the same care as the headline: real typographic characters, tabular numbers, considered line lengths, designed focus states.

## Taste anchors

Study one of these per run for *discipline* (pacing, proportion, light, restraint), never for layouts, assets or copy. Pick one you didn't study last time (`deal.mjs --recent`).

- **Product and brand:** Apple product pages, Teenage Engineering, Rimowa, Aesop, Bang & Olufsen, Nothing
- **Studios and culture:** Pentagram, Studio Dumbar, Locomotive-built sites, museum and festival sites with strong identities
- **Software marketing:** Stripe, Linear, Vercel, Ramp
- **Interfaces:** see [interface.md](interface.md)

Exact colors and fonts come from the subject's world, never from the anchor.

## Type

Type is most of a design's personality: the same layout in two typefaces reads as two brands.

**Choosing faces.** Start from the concept: what would this world have printed, engraved, stamped or shipped? Describe the character you need first ("a condensed grotesk with sharp terminals", "a text serif with a warm italic"), then browse Google Fonts or Fontshare and compare at least three candidates per role at the size you'll use them. One display face with character and one text face that disappears is the default; a single family used with strong weight and size contrast is often stronger. A monospace only when the subject has codes, specs, timestamps or tabular data.

**Faces models reach for first.** Plus Jakarta Sans, Cormorant / Cormorant Garamond, Fraunces, Syne, Space Grotesk, IBM Plex Sans and Mono, Playfair Display, DM Sans, Manrope, Outfit, Sora, Geist; and as display or only face, never Inter, Roboto, Arial, Helvetica, Open Sans or the system stack. Good typefaces, but each became a house font of AI-made sites. Use one only with a reason specific to this subject, written in the notes. `shot.mjs` flags them.

**Setting display type.**

- Size: Classic 48–64 px, Distinctive 64–110 px, Bold 96–180 px, Experimental as large as the concept needs (type can be cropped by the viewport). Set with `clamp()` between 390 and 1440 px.
- Line height 0.85–1.0 for display (tight, so lines lock together); 1.4–1.6 for body.
- Tracking: −0.02 to −0.04em above 64 px; never tighter than −0.05em. Small caps and labels need +0.04 to +0.08em.
- Break lines by meaning, not by width: set display headlines with manual breaks or `text-wrap: balance`, and avoid a single word on the last line.
- Weight and size together make hierarchy. Four sizes at one weight don't.

**Text.** Body 16–18 px, 45–75 characters per line (`max-width: 65ch`), `text-wrap: pretty`. Curly quotes, true apostrophes, en dashes for ranges, `×` for dimensions, `tabular-nums` where numbers align.

## Color

Take the palette from the concept's world, not from a color wheel. Assign roles and stick to them:

| Role | Purpose | Share of the page |
| --- | --- | --- |
| Ground | Main background | ~60% |
| Surface | Panels, alternate bands, inputs | ~30% |
| Ink, muted ink | Text and hairlines | — |
| Accent | "Act here" and the signature, nothing else | ~5–10% |
| Field (optional) | A full-bleed color section at Bold and above | a few screens |

- **Commit.** Two or three colors used with conviction (a whole section in the accent, a full-bleed field) look designed; six colors in small doses look like a theme.
- **Name tokens after the world:** `--whitewash`, `--tar`, `--signal`, not `--gray-700`.
- **Tint neutrals** a few degrees toward the ground hue, unless the concept calls for true neutrals.
- **Check contrast as you pick:** text ≥ 4.5:1, large text ≥ 3:1. Use the accent as a fill under ink when it's too light for text.
- **Dark grounds** carry a hue from the world (forest, oxblood, ink blue) or are true neutral; never navy with glowing cyan, never near-black with one neon accent.

Put every color, font, size, space, radius and easing in `:root` custom properties before building.

## Composition

- **Grid:** pick one that serves the concept (12 columns; or an asymmetric 5/7 or 4/8 split; or a full-bleed system that ignores containers) and break it deliberately once or twice, not everywhere.
- **Space:** a spacing scale (4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192) and nothing off it. Sections 120–200 px apart at desktop when the page is image-led; tighter (64–96 px) on dense pages. More space above a heading than below it.
- **One focal point per screen.** At every scroll position one thing is clearly the most important.
- **Pacing:** alternate dense and open; vary section structure so no three sections in a row share a shape.
- **First screen:** choose the composition the concept needs (full-bleed image, type as image, product live, an index or list of the content, a collage) and decide where the headline sits on purpose. The headline bottom-left over a full-bleed photo is the most repeated hero this skill has made; use it only when the concept demands it.
- **Navigation:** the business name, 3–6 links and the primary action, styled as part of the concept (an index, a rail, a ticket, a tab strip) at Bold and above. On mobile: a labelled menu button and the primary action one tap away.
- **Footer:** a finale, not a sitemap: the action again, contact and place, and one last appearance of the signature.
- **Mobile is its own composition:** reorder, re-crop and resize for 390 px; don't squash the desktop layout.

## Motion

Motion should reveal the concept (the process advancing, the object assembling, the data drawing itself), never decorate every section.

| How often it's seen | Duration | What to do |
| --- | --- | --- |
| Constantly (hovers in lists, tabs) | 80–160 ms | Snappy or none |
| Often (buttons, toggles, form feedback) | 140–240 ms | Responsive, tactile (`:active { transform: scale(0.98) }`) |
| Occasionally (drawers, modals, section changes) | 260–460 ms | Smooth, from where it was triggered |
| Once (the first load, the signature moment) | 600–1200 ms | Choreographed: a few elements in order, 60–90 ms apart |

- One easing family: a strong ease-out for entrances (`cubic-bezier(0.16, 1, 0.3, 1)`), ease-in-out for things moving on screen.
- Animate `transform`, `opacity`, `clip-path` and `filter` only. Enter from `scale(0.95)` and opacity 0, never `scale(0)`.
- Text reveals by line with a mask (`overflow: hidden` on the line, the text sliding up inside it) look crafted; whole paragraphs fading up on every section look templated.
- Scroll-linked motion (`animation-timeline: view()` or an observer) for the concept's moment, with content fully visible when unsupported.
- Wrap everything non-essential in `@media (prefers-reduced-motion: no-preference)`, and never leave content at opacity 0 waiting for a script.

## Sketches (step 4)

A sketch is a rough, self-contained HTML file of one screen (the first screen for Page; the densest page or hardest screen for Site and Interface), about 150 lines. It must have what the comparison judges: the real copy for that screen, the actual type and colors the concept calls for, the real image or built visual, and the signature. It doesn't need states, responsiveness beyond not breaking at 390 px, or polish. Three rough sketches compared honestly beat one polished guess.

## What reads as average

Check every screen against these before showing it to anyone. Each is a probable choice standing in for a decided one:

- A centered stack (label, headline, subline, two buttons) or a 50/50 split with an image box, as the first screen
- Rows of identical cards with an icon, heading and two lines; cards inside cards
- A small tracked caps label above every heading
- A row of three or four big numbers with small labels
- Every section the same width, padding and structure
- The same radius and soft gray shadow on every box
- Fade-and-slide-up on every section; hover lift on things that aren't clickable
- Gradient text, gradient blobs, glass panels as decoration, purple
- Stock situations (handshakes, laptops, glowing brains), emoji as icons
- A footer that is a four-column sitemap of invented links
