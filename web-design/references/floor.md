# The floor

Rules that hold at every level, for every page. They are measurable on purpose: each one can be checked by a script, a screenshot or a quick read of the code, not by taste. Read this before writing any UI code.

The ID after each rule is what `lint.mjs` (static checks) or `shot.mjs` (render audit) reports. Rules without an ID are checked by you and the reviewers.

## Accessibility

| Rule | Why | Check |
| --- | --- | --- |
| Text contrast ≥ 4.5:1; large text (≥ 24 px, or ≥ 18.66 px bold) ≥ 3:1 | Low contrast is the most common accessibility failure and makes pages hard to read in daylight | `audit/contrast` |
| Every interactive element shows a visible `:focus-visible` style; `outline: none` only with a replacement | Keyboard users must see where they are | `floor/focus-removed`, `floor/no-focus-style` |
| Animations and transitions respect `prefers-reduced-motion` | Motion can cause nausea; the OS setting is the user's request | `floor/no-reduced-motion` |
| Every `<img>` has `alt` (empty `alt=""` for decorative) | Screen readers, and images that fail to load | `floor/img-alt` |
| `<html lang>` set; one `<h1>`; headings in order; landmarks (`header`, `nav`, `main`, `footer`) | Navigation by assistive tech | `floor/html-lang`, `floor/h1-count` |
| Form fields have visible labels tied with `for`/`id` | Placeholders vanish when typing | `floor/input-label` |
| Tap targets ≥ 44×44 px on mobile (24 px absolute minimum) | Fingers, not cursors | `audit/tap-target` |
| Everything works by keyboard; no hover-only content | Not everyone uses a mouse; touch has no hover | — |

## Responsive

| Rule | Why | Check |
| --- | --- | --- |
| No horizontal scroll at 390 px | The most visible mobile bug | `audit/overflow-x` |
| Hero headline and primary action visible without scrolling at 1440×900 and 390×844 | The first screen's job | `audit/fold` |
| `<meta name="viewport" content="width=device-width, initial-scale=1">` | Without it, mobile renders a shrunk desktop page | `floor/viewport` |
| Layout holds from 320 to 1920 px; content max-width set so lines don't stretch | Real screens vary | screenshots |
| Body text ≥ 16 px; line length 45–75 characters; line-height 1.4–1.7 for body | Readability | `audit/body-size` |

## Performance

| Rule | Why | Check |
| --- | --- | --- |
| At most two font families (three if one is a monospace utility); `font-display: swap` | Every family is a download that delays text | `floor/font-families` |
| Images have `width` and `height` (or `aspect-ratio`); below-the-fold images `loading="lazy"` | Prevents layout shift; speeds first paint | `floor/img-dimensions` |
| Animate `transform`, `opacity`, `filter`, `clip-path`; not `width`, `height`, `top`, `left` | Layout-triggering animation stutters | `floor/animate-layout` |
| No `transition: all` | Animates properties you didn't mean to, and costs performance | `floor/transition-all` |
| WebGL, shaders and heavy libraries only at Bold/Experimental, lazy-loaded, with a static fallback | Weight and battery; old devices | — |
| No broken images or missing assets | A broken image destroys trust instantly | `audit/broken-image` |

## System

| Rule | Why | Check |
| --- | --- | --- |
| Colors, fonts, radii and spacing come from CSS custom properties in `:root` | One place to change the system; keeps the page coherent | `floor/raw-color` (counts raw colors outside `:root`) |
| No lorem ipsum, "Image here", gray placeholder boxes or "TODO" text | Unfinished pages look unfinished | `floor/placeholder` |
| Primary actions go somewhere: a real section, a real form, or a clearly marked stub | A dead button is a broken promise | — |

## Finish (reported, never blocking)

The parts browsers draw by default carry the design too. These are the cheapest signals that a page was built, not assembled. Do them when time allows; the reviewers will mention them.

- `::selection` colored from the palette
- Focus ring styled from the palette (not the browser's default blue)
- `font-variant-numeric: tabular-nums` wherever numbers align (prices, tables, stats)
- `text-wrap: balance` on headings; `text-wrap: pretty` on body
- `scroll-behavior: smooth` for in-page links (inside a reduced-motion query)
- Underline offset and thickness set for links
- Favicon and `<title>` that name the business
- Custom scrollbar only if it fits the direction
