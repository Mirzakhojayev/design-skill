# Reading the brief

Before the question round, turn the prompt into a private brief block. Everything later (questions, directions, copy, images) is derived from it, so a vague brief produces a vague page.

## The brief block

Write this in `.web-design/notes.md`, filled in from the prompt, attached files, the project and `PRODUCT.md` if present. Mark each line `(stated)` if the user said it or `(inferred)` if you decided it.

```markdown
Subject:        what this is, in the words its own industry would use
Audience:       who visits, and the scene they're in when they arrive
The one action: the single thing a visitor should do (book, buy, sign up, visit, hire, download, subscribe)
Page type:      see the table below
Business type:  see the table below
Tone:           two or three words that mean something (not "clean and modern")
Material:
  real:         everything the user supplied (name, claims, numbers, images, places, dates)
  to generate:  what you'll create so the page looks finished (images, quotes, figures)
  absent:       what the page won't have and won't fake (e.g. no product photos exist)
Constraints:    stack, existing brand, accessibility needs, anything the user ruled out
```

## Ground it in the subject

Distinctive choices come from the subject's own world: its industry, its materials, its vernacular, the objects and places its audience knows by heart. A ceramics studio has clay bodies, glaze test tiles, kiln logs and firing temperatures. A logistics startup has manifests, route maps, container codes and timestamps. Those are where a palette, a type voice and a signature come from. Generic web design is what fills the space when you skip this step.

For the subject, note down:

- **Materials and objects** the audience handles (physical and on screen)
- **Vernacular**: words, units, notations and documents specific to the field
- **Places and rituals**: where and how the thing is made, bought or used
- **What the category always ships**: the page every competitor has (you'll avoid it in step 4)

If the prompt names no product at all, Q3 in [questions.md](questions.md) asks for one or lets you invent one. Never design for "a product" in the abstract.

## Audience and scene

"Users" is not an audience. Describe a person and a moment: a facilities manager comparing three vendors on a Tuesday afternoon; a couple planning a weekend away on their phone at night; a developer who landed from a link in a changelog. The scene decides density, tone, and what must be on the first screen.

## The one action

One primary action per page. Name it as a verb and an object ("Book a table", "Start a free trial"). Everything on the page either leads to it or proves it's worth doing. A secondary action is allowed only if it goes somewhere different (e.g. "See the menu").

## Page types

| Page type | What the first screen must do | Typical anatomy |
| --- | --- | --- |
| Landing page (product or service) | Say what it is, for whom, and offer the action | Hero, proof, how it works or what you get, details, pricing or offer, closing action |
| Launch or waitlist | Create desire for something not yet available | Hero with the promise, one demonstration, signup |
| Product page (physical) | Show the product beautifully, with price and buy | Gallery, buy box, details, materials, care, reviews |
| Company or studio site (multi-page) | Establish who they are and route visitors | Home, work or services, about, contact; consistent nav and footer |
| Portfolio | Show the best work immediately | Work first, minimal chrome, case studies |
| Place or venue (restaurant, hotel, shop, gym) | Show the place, how to get there, when it's open | Photos, hours, location, menu or offer, booking |
| Event | When, where, what, and how to attend | Date and place up front, lineup or program, tickets |
| Editorial home (blog, magazine, newsletter) | Make reading the obvious next step | Lead story or latest, index, subscribe |

These are the conventions, not a template: at Bold and Experimental you may break the anatomy, but the first screen's job never changes.

## Business type sets the default material

Business type decides what the page is made of. These are defaults, not laws: break one when the direction gives a reason, and write the reason in `.web-design/notes.md`.

| Business type | Default material | Default restraint |
| --- | --- | --- |
| Software, SaaS, developer tools | The product itself, built live in HTML (real UI, not screenshots of fake UI), code, diagrams | Photos of people at laptops |
| Tech and hardware | The object, large and precise; renders; shader or 3D moments where the level allows | Busy layouts that compete with the object |
| Consumer product (physical) | Photography of the product in use and in detail | Abstract shapes standing in for the product |
| Service (agency, consultancy, trades, health) | People, process and outcomes; real work samples | Stock handshakes and meeting rooms |
| Place (restaurant, hotel, shop, venue) | Photographs of the place, food, rooms, light | Shaders and abstract effects; the place is the content |
| Creative, portfolio | The work, at the largest size the layout allows | Decoration that competes with the work |
| Gaming, entertainment | Key art, characters, worlds, motion | Corporate restraint |
| Nonprofit, community, event | People, place, cause; dates and facts up front | Over-designed polish that feels like marketing |

## When `PRODUCT.md` exists

Read it first. It holds the audience, the one action, tone and earlier question-round answers. Treat its contents as `(stated)` unless the current prompt contradicts them; the current prompt wins.
