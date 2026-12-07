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

## Subhead

One or two sentences with at least one concrete fact: a number, a place, a material, a time, a name. It answers the question the headline raises.

## Actions

- Verb + object: "Book a table", "Start free trial", "Download the guide". Never "Learn more", "Get started" or "Submit" alone.
- One primary action per screen. A secondary action must lead somewhere different.
- Keep verbs consistent through a flow: a button that says "Reserve" leads to a "Reservation confirmed" state, not "Booking complete".

## Section headings

Each heading carries a noun and a claim. "Features" and "Why us" are labels, not headings. Write "Every invoice tracked from draft to paid" instead.

## Body

- Short paragraphs, 1–3 sentences. Concrete over abstract.
- Respect the level's words-per-screen budget in [questions.md](questions.md).
- Specific numbers beat adjectives: "Delivers in 48 hours" beats "Fast delivery".

## Banned phrasing

These words and patterns mark copy as machine-written. Don't use them unless they're the user's own words.

- **Buzzwords:** elevate, unlock, unleash, supercharge, seamless, effortless, revolutionize, game-changer, cutting-edge, next-level, empower, leverage, robust, harness, transform your, take X to the next level, in today's fast-paced world
- **Structures:** "It's not just X, it's Y"; three adjectives in a row ("fast, simple, powerful"); a rhetorical question as the headline; every sentence ending in an exclamation mark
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

## Microcopy

- **Form labels**: visible, short, above the field. Placeholder text is an example, never the label.
- **Errors**: say what happened and how to fix it, without apology: "Enter an email like name@example.com".
- **Empty states**: say what will appear here and offer the action that fills it.
- **Success states**: confirm what happened and what comes next.
- **Footer**: real, useful links (contact, address, hours, legal). Not a sitemap of invented pages.

## On the light path

For a copy-only edit, keep the existing voice. Read the page's current headline and two or three body paragraphs, match their sentence length and register, then apply the rules above.
