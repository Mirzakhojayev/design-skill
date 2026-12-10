# Copy

Read at step 6 (each section's copy is written as you build it; the sketched screen's copy is written at step 4). Words are design material: a headline's length and rhythm decide the composition around it. Copy that fills a finished layout reads as filler, and filler is one of the loudest AI tells.

## Voice

Correct, specific copy is the floor; great sites also sound like someone. Before writing, decide the voice in one line, from the subject and the concept: who is talking, to whom, and how ("a master tailor, unhurried, slightly amused by fast fashion"; "a ship's log: clipped, factual, timestamped"). Then:

- **Take a position.** Say what this business believes or refuses. A page that could not offend anyone also can't be remembered.
- **Let the concept speak.** If the page is a timetable, the copy speaks in departures and platforms; if it's a field guide, in observations.
- **Vary the rhythm.** One sentence of three words, the next of twenty. Parallel blocks with identical sentence counts read as generated.
- **Earn every line.** If a sentence repeats what the image or the heading already says, cut it.

## The headline

- Says something only this business could say. Swap in a competitor's name: if it still works, rewrite it.
- Uses the subject's vernacular, not marketing vernacular. Usually 3–9 words; one idea.
- Has some tension, surprise or specificity; accurate and flat isn't enough.

| Weak | Why | Stronger |
| --- | --- | --- |
| Elevate your workflow | Fits any product | Ship invoices before the client hangs up |
| Handcrafted furniture for modern living | Accurate, flat, fits every maker | Chairs we'd still repair in 2070 |
| Welcome to Studio Arc | A greeting, not a message | Stoneware for kitchens that get used |

## Subhead, sections, body

- **Subhead:** one or two sentences with at least one concrete fact (a number, place, material, time or name) that answers the question the headline raises.
- **Section headings** carry a noun and a claim. "Features" and "Why us" are labels; "Every invoice tracked from draft to paid" is a heading.
- **Body:** short paragraphs of 1–3 sentences. Specific numbers beat adjectives ("Delivers in 48 hours", not "Fast delivery"). Prove things with one grounded story or a real comparison, not a strip of dramatic percentages.

## Actions

- Verb + object: "Book a table", "Start a free trial", "Download the price list". Never "Learn more", "Get started" or "Submit" alone.
- One primary action per screen; a secondary one must go somewhere different.
- Keep verbs consistent through a flow: "Reserve" leads to "Reservation confirmed".

## Banned phrasing

Machine-written tells; `shot.mjs` flags them. Use them only if they're the user's own words.

- **Buzzwords:** elevate, unlock, unleash, supercharge, seamless, effortless, revolutionize, game-changer, cutting-edge, next-level, empower, leverage, robust, harness, transform your, in today's fast-paced world
- **B2B jargon:** single source of truth, mission-critical, end-to-end, frictionless, next-generation, purpose-built, at scale, streamline, reimagine, future-proof, holistic
- **Structures:** "It's not just X, it's Y"; three adjectives in a row; a rhetorical question as the headline; exclamation marks everywhere; emoji in headings or buttons

## Generated content: real first, generated when missing

Use the user's real content whenever it exists. When it doesn't, generate what the design needs so it looks finished, and make every generated fact easy to find and replace.

**What counts as generated:** any fact the user didn't give you: proof (testimonials, ratings, customer logos, usage numbers), identity (the business name, people and roles), contact and place (address, phone, email, hours), the offer (prices, plans, dates, availability, guarantees), product facts (features, specs, materials).

- **Specific and plausible.** Invent the kind of detail a real business would have: odd numbers ("312 orders in March"), named places, particular materials, quotes where one person talks about one thing. Specific invented detail makes a design feel real; vague, safe filler makes it feel generated.
- **Invented names only.** Never attribute a quote to a real person or show a real company's logo as a customer. Use reserved placeholders for contact details: `example.com` addresses; phone numbers from ranges reserved for fiction (UK 07700 900xxx, US 555-01xx).
- **Mark proof in the code** with `data-generated` (e.g. `<blockquote data-generated>`), so it can be found with a search.
- **List every generated fact** in `PRODUCT.md` under "Generated content still to replace", with where it appears, and summarise it in the design notes. That list is the user's launch checklist.
- **Disclose in the handoff, not on the page.** No "demo form" or "sample address" notes in the visible design; stubs get a code comment and a `data-stub` attribute, plus a line in the list.

Why it matters: invented proof, prices or addresses left on a live site mislead customers and can break consumer-protection rules on fake reviews. The list keeps the design convincing and the handoff honest.

## Interface and microcopy

- **Controls say the outcome:** "Send reminder", "Archive 3 invoices", "Copied". Never marketing language inside a product.
- **Form labels** are visible, short and above the field; placeholder text is an example, never the label.
- **Errors** say what happened and how to fix it, without apology: "Enter an email like name@example.com".
- **Empty states** say what will appear and offer the action that fills it.
- **Success states** confirm what happened with a concrete reference (a number, a time, an address) and say what comes next.
- **Footers** carry real, useful links: contact, address, hours, legal. Not a sitemap of invented pages.

## On the light path

For a copy-only edit, match the existing voice: read the current headline and two or three paragraphs, keep their sentence length and register, then apply the rules above.
