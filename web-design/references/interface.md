# Sites and interfaces

Read at track choice for the **Site** track (multi-page marketing sites, stores, catalogs, docs) and the **Interface** track (dashboards, app screens, admin tools, any UI without a hero). On these, a hero gimmick doesn't carry the design: most screens are dense and functional, and a concept that only works on the first screen fails everywhere else.

## The concept is a design language

On a site or an interface, the concept is a small set of decisions that every page or screen carries, so even a dense inner page is recognizable at a glance. The sites people know by sight work this way: Stripe by its diagrams and code, Linear by its precision and keyboard-first calm, Apple by how it stages the product. Define four parts, all drawn from the subject:

| Part | What it is | Examples of the decision |
| --- | --- | --- |
| **Structural motif** | One way space is organized everywhere | Everything sits on a ledger grid with hairline rules; every section is a "sheet" with a printed edge; content reads along one horizontal timeline |
| **Signature component** | One invented component that shows this business's main thing | How a product, a record, a status or a chart looks here and nowhere else |
| **Type and color that work small** | A voice that survives at 13 px in a table, not only at 120 px in a headline | A distinctive text or UI face; a color used for one meaning only |
| **Interaction grammar** | How things respond, the same everywhere | How selection, filtering, expanding and transitions behave; their timing; the keyboard model |

Write the four in a few lines in `.web-design/notes.md` for each of the three concepts.

## Site track

1. **Map the site.** A short sitemap and the 3–4 page types that matter (home, one dense page such as pricing, a category or a comparison, one detail page; docs: an article page and the index).
2. **Sketch on the densest page.** The three concept sketches are each a version of the densest page, not the home page. A language that works there will work on the home page; the reverse is rarely true.
3. **Build the system first:** tokens, navigation, footer and the signature component, then each page type from them.
4. **Navigation is part of the concept.** Consistent across pages, with the current page clear and the primary action always reachable.
5. **Run the thumbnail test on an inner page too:** could someone tell which site this pricing page belongs to?

With no project, build one HTML file per page type with shared CSS in `assets/`, linked to each other.

## Interface track

**Taste anchors** (study one per run for discipline, never copy): Linear, the Vercel and Stripe dashboards, Raycast, Things, Figma, Notion, Arc.

**The first screen is the product.** No hero, no marketing copy. Show the app shell (navigation, the current view) with the hardest view open: a dense table, a detail with related records, a board. Use **realistic data**: real-looking names, uneven numbers, long strings that test truncation, a few items in unusual states.

**Hierarchy without boxes.** Dense UI gets its order from alignment, type weight and spacing, not from wrapping everything in cards. Separate regions with hairlines and tonal steps; give elevation only to things that float (menus, popovers, dialogs, the command palette).

**Tables and lists** carry most interfaces, so give them the craft:

- Numbers right-aligned with `tabular-nums`; text left-aligned; units in the header, not in every cell
- A sticky header; a quiet row hover; selection that's visible without color alone
- Truncate with a tooltip or expansion, never wrap a row into three lines
- On phones, turn rows into stacked key–value blocks or keep a local horizontal scroll; never let a table widen the page

**Status and data.**

- Show status with plain text, a shape or a small icon in a restrained color; not pastel pills with colored dots on every row
- Charts: direct labels instead of legends where possible, honest axes starting at zero for bars, one highlight color; no donut charts for more than three parts, no 3D
- KPI rows of four big numbers with green and red deltas are the default admin template; show the two numbers that matter for this task, in context

**Every state is designed:** empty (says what will appear and offers the action that fills it), loading (skeletons shaped like the content), error (what happened and how to fix it), partial data, no permission, and very long content.

**Speed and keyboard.** Interactions respond in 80–200 ms; no entrance choreography when switching views. Visible focus everywhere, logical tab order, `Esc` closes overlays, and a command palette (`⌘K`) when there are more than a handful of actions.

**Navigation:** a sidebar for many sections, top tabs for few, breadcrumbs for depth. The current location is always clear.

## What reads as average

- The generic admin template: dark sidebar, a row of four KPI cards, a line chart, a table
- Every region in its own rounded card with a shadow, cards inside cards
- Pastel status pills with colored dots down every table
- Fake app chrome: macOS window dots, "LIVE" pulsing pills, glowing borders
- Lorem-ipsum-grade data: "John Doe", round numbers, every row the same length
- Only the happy path designed; empty, loading and error states left as plain text

## The task test (Interface)

Pick the task from the brief ("find the overdue invoice from Halden Ltd and send a reminder"). Looking only at the screenshots, can a stranger see where to start and finish it within five seconds? The final review asks this; check it yourself while building.
