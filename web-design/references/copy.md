# Copy

Write every word before any layout. Words are design material: the headline's length decides the hero's composition, the number of proof points decides a section's structure. Copy written to fill a finished layout reads as filler, and filler is one of the loudest AI tells.

## The headline

- Says something only this business could say. Test: swap in a competitor's name. If the headline still works, rewrite it.
- Names the thing, the outcome, or the audience. Usually 3–9 words.
- Uses the subject's vernacular, not marketing vernacular.
- One idea. No colon-joined double headlines.

Weak → strong:

| Weak | Why | Strong |
| --- | --- | --- |
| Elevate your workflow | Fits any product | Ship invoices before the client hangs up |
| The future of coffee | Says nothing | Single-origin beans, roasted on Tuesdays, at your door by Friday |
| Welcome to Studio Arc | A greeting, not a message | Stoneware for kitchens that get used |
| One deterministic core for enterprise | Stiff B2B jargon | ERP and electronic document flow, built as one ledger |

## Subhead

One or two sentences with at least one concrete fact: a number, a place, a material, a time, a name. It answers the question the headline raises.

## Actions

- Verb + object: "Book a table", "Start free trial", "Download the guide", "Schedule architecture review". Never "Learn more", "Get started" or "Submit" alone.
- One primary action per screen. A secondary action must lead somewhere different.
- Keep verbs consistent through a flow: a button that says "Reserve" leads to a "Reservation confirmed" state, not "Booking complete".

## Section headings

Each heading carries a noun and a claim. "Features" and "Why us" are labels, not headings. Write "Every invoice tracked from draft to paid" instead.

## Body & Natural Rhythm

- Short paragraphs, 1–3 sentences. Concrete over abstract.
- **Break AI symmetry:** Never write 3 or 4 parallel feature blocks that all have the exact same sentence count and word length. Vary cadence naturally—one point may be a sharp 12-word sentence, another a 2-sentence explanation with a concrete constraint.
- Respect the level's words-per-screen budget in [questions.md](questions.md).
- Specific numbers beat adjectives: "Delivers in 48 hours" beats "Fast delivery".
- **Skip generic 3-stat proof strips:** Avoid three identical giant-number cards (`-81%`, `$2.4M`, `11 wks`) with invented dramatic percentages. Prefer one grounded operational story, a concrete before/after comparison, or real figures woven directly into plain prose.

## Banned phrasing

These words and patterns mark copy as machine-written. Don't use them unless they're the user's own words.

- **Marketing buzzwords:** elevate, unlock, unleash, supercharge, seamless, effortless, revolutionize, game-changer, cutting-edge, next-level, empower, leverage, robust, harness, transform your, take X to the next level, in today's fast-paced world
- **Enterprise / B2B AI jargon:** single source of truth, mission-critical, end-to-end, frictionless, next-generation, purpose-built, at scale, streamline, reimagine, deterministic core, future-proof, holistic
- **Structures:** "It's not just X, it's Y"; three adjectives in a row ("fast, simple, powerful"); a rhetorical question as the headline; every sentence ending in an exclamation mark; parallel 3-card blocks with identical rhythm
- **Decoration:** emoji in headings or buttons; a dash-separated punchline in every sentence

## Generated content: real first, generated when missing

Use the user's real content whenever it exists. When it doesn't, generate what the page needs so it looks finished, and make every generated fact easy to find and replace.

**What counts as generated:** any fact the user didn't give you. That is more than testimonials:

| Kind | Examples |
| --- | --- |
| Proof | Testimonials, ratings, customer logos, press quotes, usage numbers ("312 orders shipped in March") |
| Identity | The business name if none was given, people's names and roles, bios |
| Contact and place | Address, phone, email, opening hours, directions |
| Offer | Prices, plans, schedules, dates, availability, delivery times, guarantees |
| Product facts | Features, specs, materials, integrations the user didn't state |

Rules:

- **Plausible and modest.** Write facts that could be true of this business: specific, small numbers; quotes that sound like one person talking about one thing; prices in the local currency and range.
- **Invented names only.** Never attribute a quote to a real, identifiable person, and never show a real company's logo as a customer. Use reserved placeholders for contact details that must not reach a real person: `example.com` addresses, phone numbers from a range reserved for drama (e.g. UK 07700 900xxx, US 555-01xx).
- **Mark proof in the code** with `data-generated` (e.g. `<blockquote data-generated>`), so it can be found with a search. Proof matters most because fake reviews mislead visitors and can break consumer-protection rules.
- **List every generated fact**, of every kind above, in `PRODUCT.md` under "Generated content still to replace" with where it appears, and summarise it in the design notes. That list is the user's launch checklist.
- **Disclose in the handoff, not on the page.** Don't print notes like "demo form" or "sample address" in the visible page: visitors and reviewers read them as broken. Stubs get a code comment and a `data-stub` attribute, plus a line in the list.

Why this matters: generated content is fine in a design, but a made-up price, date or address left on a live site misleads customers as surely as a fake review. The list keeps the page beautiful and the handoff honest.

## Microcopy & Product UI Text

- **Operational clarity over cleverness:** Inside interactive tools, tables, and workflows, label controls with the exact outcome ("Sign & post to GL", "Issue PO (+50)", "Copied JSON")—never marketing fluff.
- **Form labels**: visible, short, above the field. Placeholder text is an example, never the label.
- **Errors**: say what happened and how to fix it, without apology: "Enter an email like name@example.com".
- **Empty states**: say what will appear here and offer the action that fills it.
- **Success states**: confirm what happened, include a concrete reference (ticket ID, timestamp, or email), and state what comes next—without exclamation-mark hype.
- **Footer**: real, useful links (contact, address, hours, legal). Not a sitemap of invented pages.

## On the light path

For a copy-only edit, keep the existing voice. Read the page's current headline and two or three body paragraphs, match their sentence length and register, then apply the rules above.
