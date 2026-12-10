# Imagery

Read whenever an image is needed. Images carry much of a design's first impression: a strong photograph or a striking built visual does more than any amount of layout polish, and an empty box, a generic stock photo or a crude drawing of a physical object undoes everything else. The concept decides what the images must show; this file is about getting them.

## Photography for physical subjects

When the subject is physical or place-based (products, food, interiors, architecture, venues, clothing, people), **real or art-directed generated photography is required** if your environment can generate or find images.

- **Never draw physical things in SVG.** Flat shapes standing in for a vase, a dish, a synthesizer or a hall read as an AI demo at once. Keep inline SVG for brand marks, icons, diagrams, maps and real charts.
- **Interact through the images,** not through drawn widgets: hover-to-reveal photo lists, photos that swap with a selection, sticky full-bleed sequences, horizontal galleries. Programmer-drawn dials and gauges beside photography break the art direction.
- **Let the images do the work.** Photo-led pages need fewer words: a line or two per image, not a paragraph explaining what the photo shows. Plan 4–6 images that share one treatment for a photo-led page; for software, the real product UI first, plus 2–3 photographs of the world it runs in when that helps.
- **Video loops** the user supplies or you can generate: `<video autoplay muted loop playsinline poster="…">`, paused under `prefers-reduced-motion: reduce`.
- **Files, not inline data.** Save images in `assets/`, resized and compressed (below). Embed them as `data:` URIs only when the user explicitly wants a single file, and then keep each under about 250 KB: multi-megabyte HTML files load slowly and break tools.

## Brand Mark & Logo (when none is supplied)

If the user provides a logo file, use it cleanly with proper padding and contrast. **If no logo is provided, design a bespoke SVG brand mark yourself** rather than settling for plain text or a lazy geometric placeholder:

- **Craft a real emblem, monogram, or symbol** drawn from the concept and the subject's world—for example: an interlocked calligraphic monogram inside a fine crest (luxury/hospitality), an iconic architectural or kiln silhouette (craft/studio), a crisp negative-space geometric glyph (tech/hardware), or a custom stylized wordmark lockup.
- **Never ship a lazy placeholder mark:** no single rotated square/rhombus, plain circle/dot, generic rounded box, or emoji sitting next to the brand name.
- **Keep it cohesive and reusable:** match the SVG's stroke weight and geometry to the display typeface, size it crisply (`28–40 px` mark height in the nav), and reuse that exact mark in the header, footer, and inline `<link rel="icon">` favicon. Mark it as generated in `PRODUCT.md` so the client can swap in a final trademarked logo later.

## The order of sources

Go down this list and stop at the first that gives you images worthy of the page:

1. **The user's own assets**: attached files, images/videos already in the project, the product itself.
2. **Image or video generation**, if your environment has generation tools. Best when the subject is specific (this gym, this city, this product) and no real photo would match it. Generate a cohesive set of **4–6 art-directed shots** for brand/consumer/product sites (or **2–3** for software/enterprise) sharing one lighting, camera lens, and color-grade prompt.
3. **Open-license image APIs**, which are built for programs to query: Openverse (`api.openverse.org/v1/images/?q=...&license_type=commercial`) and the Wikimedia Commons API. Each result carries its license and creator; credit when the license asks (CC BY, CC BY-SA).
4. **Free photo sites** (Unsplash, Pexels): good photos, but they often block scripted downloads. Use them when you can fetch the actual image file.
5. **Built visuals** (HTML, CSS, Canvas, WebGL, or SVG): appropriate for **software UI**, **interactive calculators**, **data diagrams/maps**, or **deliberately type-led poster heroes**—not as a shortcut to avoid sourcing photography for physical products or spaces.

**Paid or licensed stock (Getty, Adobe Stock, Shutterstock and similar) only when the user explicitly asks.** Don't suggest it, and don't use watermarked previews.

## Getting the files

Finding a photo page is not the same as having the image. Before you plan around a photo:

- **Download it into `assets/` and check it's an image.** If the file turns out to be an HTML page ("checking your browser", a login, an error), the site blocked the download. Don't try to get around the block; move to the next source.
- **Go easy on any one site.** Download a few candidates, not dozens in a burst. Open-license APIs rate-limit fast and start returning error pages.
- **Look at every candidate** before accepting it (view it, or make a contact sheet of several). A title or search snippet tells you nothing about crop, light or what's in the background.
- **Resize to the slot.** Save roughly twice the largest display width (about 1600–2400 px for a full-width image, 1000–1200 px for a half-width one), as JPEG or WebP at about 75–82% quality. A first-screen image over about 400 KB is too heavy.

## Reject off-brief photos

A free photo that shows a different place, era, practice or kind of customer than the brief is worse than no photo. An outdoor village wheel standing in for an Edinburgh evening class tells visitors the page is fake, and a tight crop doesn't fix it: the light, the hands and the background still give it away. Reject a photo when:

- it shows a different setting than the business (country, indoors vs outdoors, home vs studio, rural vs city)
- it shows a different practice or product (the wrong kind of wheel, a different dish, another model of device)
- the people in it would be mistaken for this business's staff or customers when they aren't
- its brand marks, signs or text are visible and belong to someone else

When no free photo fits, **generate an on-brief art-directed image** before falling back to built visuals.

## Rules for every image

- **Never guess an image URL.** A made-up Unsplash or Pexels URL will 404 and the page will show a broken image. Use only URLs you found through search or fetched, or files you downloaded or generated.
- **Prefer local files in `assets/`.** Avoid depending on other people's servers.
- **Verify they load.** `shot.mjs` reports `audit/broken-image`; fix every one.
- **Size them properly**: set `width` and `height` (or `aspect-ratio`), use `loading="lazy"` below the fold, and don't ship a 6000 px original for a 600 px slot.
- **Record the source** of every image in the design notes: where it came from and its license, with generated images marked as generated.
- **Never** leave an empty box, a gray placeholder, "Image here", or a drawn imitation of UI.

## Art direction

A set of images that belong together is worth more than a set of individually good images.

- **One treatment**: consistent color grade, contrast and light. If sources differ, unify them with CSS (`filter`, a duotone with `mix-blend-mode`, a shared overlay).
- **Crop with intent.** Tight crops on detail, wide crops on place. Let one image run full-bleed; don't put everything in the same rounded rectangle.
- **Subject over situation.** Show this business's actual things: the product, the place, the material, the work. Avoid generic situations (handshakes, people pointing at laptops, glowing brains) listed in [craft.md](craft.md).
- **Scale contrast.** One very large image next to small ones creates hierarchy; a grid of equal thumbnails doesn't.

## Generating images

When you generate:

- Write prompts from the concept: the world, the materials, the light, the palette, the lens ("overhead shot of glazed stoneware bowls on a raw plywood bench, soft north-window light, muted cobalt and ash palette, 50 mm").
- **Take the light from the brand, not from "cinematic".** Left alone, generated photos drift to the same mood: misty, dusk, cool and desaturated, which made five v0.9 sites (a bike maker, an architect, an aircraft, a perfumer, a spa) look like one. Decide time of day, weather and grade from the subject and write them into the concept's notes: a gravel-bike maker can be hard midday sun on white limestone; a bakery is warm 6 am tungsten; a children's brand is flat bright overcast; a fintech can be crisp office daylight. Check the shared history (`deal.mjs --recent`) and don't repeat the photo mood of the last runs unless the brief demands it.
- Keep one style across all images on a page; reuse the core of the prompt so every photo feels shot in the same session.
- No real identifiable people, no celebrities, no real brands' logos or products. No text inside images; set text in HTML.
- Check every result before using it: hands, faces, text artefacts and odd geometry give generated images away.

## Built visuals

When the subject is software, data, or a deliberately typographic/interactive concept:

- **Software**: build the real interface in HTML/CSS with realistic data, shown in context (a cropped panel, a live interaction), not a screenshot inside a fake browser frame.
- **Data and systems**: a diagram, chart or map drawn in SVG from the subject's world.
- **Type as image**: very large typography, cut or masked, can be the whole hero at Bold and Experimental.
- **Pattern and texture**: SVG or CSS patterns from the subject's materials (grid paper, woven texture, contour lines), used sparingly.

## Icons

Use one icon set throughout (Lucide, Phosphor, Tabler, Heroicons, or icons drawn for the concept). Match stroke weight to the type. Never use emoji as icons.
