# Imagery

Images carry most of a website's first impression. A strong photograph or a striking built visual does more for "wow" than any amount of layout polish, and an empty box, a generic stock photo, or a crude hand-drawn SVG pretending to be a physical object undoes everything else. Give this step real effort.

## Mandatory rule for physical & visual subjects

Whenever the subject is physical or place-based (products, hardware, ceramics, clothing, food, architecture, interiors, art installations, venues, people), **real photography or art-directed generated imagery is mandatory** if your environment has image generation or image search.

- **Never substitute crude hand-coded SVGs for physical objects or scenes.** Flat vector rectangles or gradients standing in for a ceramic vase, a synthesizer chassis, a dish, or a concrete hall instantly read as an "AI HTML demo."
- **Reserve inline SVG strictly for:** bespoke brand marks/logos, UI icons, technical schematics/diagrams, maps, and interactive data visualizations.
- **Standalone single-file HTML rule:** When delivering a single self-contained HTML file with no `assets/` folder, do **not** drop photography just to keep the file text-only. Either embed compressed generated/fetched images cleanly (resize to display width, export as JPEG/WebP, inline as `data:image/...;base64,...`) or use verified direct open-license image URLs you fetched in this session.

## Brand Mark & Logo (when none is supplied)

If the user provides a logo file, use it cleanly with proper padding and contrast. **If no logo is provided, design a bespoke SVG brand mark yourself** rather than settling for plain text or a lazy geometric placeholder:

- **Craft a real emblem, monogram, or symbol** drawn from the direction's world and vibe—for example: an interlocked calligraphic monogram inside a fine crest (luxury/hospitality), an iconic architectural or kiln silhouette (craft/studio), a crisp negative-space geometric glyph (tech/hardware), or a custom stylized wordmark lockup.
- **Never ship a lazy placeholder mark:** no single rotated square/rhombus, plain circle/dot, generic rounded box, or emoji sitting next to the brand name.
- **Keep it cohesive and reusable:** match the SVG's stroke weight and geometry to the display typeface, size it crisply (`28–40 px` mark height in the nav), and reuse that exact mark in the header, footer, and inline `<link rel="icon">` favicon. Mark it as generated in `PRODUCT.md` so the client can swap in a final trademarked logo later.

## The order of sources

Go down this list and stop at the first that gives you images worthy of the page:

1. **The user's own assets**: attached files, images already in the project, the product itself.
2. **Image generation**, if your environment has an image-generation tool. Best when the subject is specific (this studio, this city, this product) and no real photo would match it. Generate a cohesive set of 2–4 art-directed shots sharing one lighting, camera lens, and color-grade prompt.
3. **Open-license image APIs**, which are built for programs to query: Openverse (`api.openverse.org/v1/images/?q=...&license_type=commercial`) and the Wikimedia Commons API. Each result carries its license and creator; credit when the license asks (CC BY, CC BY-SA).
4. **Free photo sites** (Unsplash, Pexels): good photos, but they often block scripted downloads. Use them when you can fetch the actual image file.
5. **Built visuals** (HTML, CSS, Canvas, WebGL, or SVG): appropriate for **software UI**, **interactive instruments/calculators**, **data diagrams/maps**, or **deliberately type-led poster heroes**—not as a shortcut to avoid sourcing photography for physical products or spaces.

**Paid or licensed stock (Getty, Adobe Stock, Shutterstock and similar) only when the user explicitly asks.** Don't suggest it, and don't use watermarked previews.

## Getting the files

Finding a photo page is not the same as having the image. Before you plan around a photo:

- **Download it into `assets/` and check it's an image.** If the file turns out to be an HTML page ("checking your browser", a login, an error), the site blocked the download. Don't try to get around the block; move to the next source.
- **Go easy on any one site.** Download a few candidates, not dozens in a burst. Open-license APIs rate-limit fast and start returning error pages.
- **Look at every candidate** before accepting it (view it, or make a contact sheet of several). A title or search snippet tells you nothing about crop, light or what's in the background.
- **Resize to the slot.** Save roughly twice the largest display width (about 1600–2400 px for a full-width image, 1000–1200 px for a half-width one; for base64-embedded standalone HTML, compress cleanly to ~800–1400 px JPEG/WebP so the file stays fast).

## Reject off-brief photos

A free photo that shows a different place, era, practice or kind of customer than the brief is worse than no photo. An outdoor village wheel standing in for an Edinburgh evening class tells visitors the page is fake, and a tight crop doesn't fix it: the light, the hands and the background still give it away. Reject a photo when:

- it shows a different setting than the business (country, indoors vs outdoors, home vs studio, rural vs city)
- it shows a different practice or product (the wrong kind of wheel, a different dish, another model of device)
- the people in it would be mistaken for this business's staff or customers when they aren't
- its brand marks, signs or text are visible and belong to someone else

When no free photo fits, **generate an on-brief art-directed image** before falling back to built visuals.

## Rules for every image

- **Never guess an image URL.** A made-up Unsplash or Pexels URL will 404 and the page will show a broken image. Use only URLs you found through search or fetched, or files you downloaded or generated.
- **Prefer local files or compressed data URIs (for standalone HTML).** Avoid depending on brittle third-party servers.
- **Verify they load.** `shot.mjs` reports `audit/broken-image`; fix every one.
- **Size them properly**: set `width` and `height` (or `aspect-ratio`), use `loading="lazy"` below the fold, and don't ship a 6000 px original for a 600 px slot.
- **Record the source** of every image in the design notes: where it came from and its license, with generated images marked as generated.
- **Never** leave an empty box, a gray placeholder, "Image here", or a drawn imitation of UI.

## Art direction

A set of images that belong together is worth more than a set of individually good images.

- **One treatment**: consistent color grade, contrast and light. If sources differ, unify them with CSS (`filter`, a duotone with `mix-blend-mode`, a shared overlay).
- **Crop with intent.** Tight crops on detail, wide crops on place. Let one image run full-bleed; don't put everything in the same rounded rectangle.
- **Subject over situation.** Show this business's actual things: the product, the place, the material, the work. Avoid generic situations (handshakes, people pointing at laptops, glowing brains) listed in [slop.md](slop.md).
- **Scale contrast.** One very large image next to small ones creates hierarchy; a grid of equal thumbnails doesn't.

## Generating images

When you generate:

- Write prompts from the direction and vibe: the world, the materials, the light, the palette, the lens ("overhead shot of glazed stoneware bowls on a raw plywood bench, soft north-window light, muted cobalt and ash palette, 50 mm").
- Keep one style across all images on a page; reuse the core of the prompt so every photo feels shot in the same session.
- No real identifiable people, no celebrities, no real brands' logos or products. No text inside images; set text in HTML.
- Check every result before using it: hands, faces, text artefacts and odd geometry give generated images away.

## Built visuals

When the subject is software, data, or a deliberately typographic/interactive concept:

- **Software**: build the real interface in HTML/CSS with realistic data, shown in context (a cropped panel, a live interaction), not a screenshot inside a fake browser frame.
- **Data and systems**: a diagram, chart or map drawn in SVG from the direction's world.
- **Type as image**: very large typography, cut or masked, can be the whole hero at Bold and Experimental.
- **Pattern and texture**: SVG or CSS patterns from the subject's materials (grid paper, woven texture, contour lines), used sparingly.

## Icons

Use one icon set throughout (Lucide, Phosphor, Tabler, Heroicons, or icons drawn for the direction). Match stroke weight to the type. Never use emoji as icons.
