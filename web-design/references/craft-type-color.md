# Craft: typography and color

Read before writing the plan in step 6. This is the material the direction gets built from.

## Typography

Type is most of a website's personality. Two pages with the same layout and different type feel like different brands; two pages with the same type feel related whatever else changes. That's why the default fonts are banned in [slop.md](slop.md): sharing a typeface with every AI page is sharing their identity.

### Choosing faces

- **Start from the direction's world.** A field guide suggests a precise humanist sans and a bookish serif; a transit system suggests a rational grotesque; a record sleeve suggests a condensed display face. Ask: what type would this world have printed?
- **One display face with character, one text face that disappears.** The display face carries the voice; the text face must be comfortable at 16–18 px for long reading.
- **Contrast between them, not similarity.** Pair across categories (serif display with sans text, condensed with wide, geometric with humanist). Two similar sans faces look like a mistake.
- **A utility face is optional**: a monospace or tabular face for prices, specs, codes and dates, when the subject has data.
- **Free sources only** unless the user supplies fonts: Google Fonts, Fontshare, or fonts the project already licenses. Check a face has the weights you plan to use.

Faces that are common enough in model output to avoid as a *first* reach, even though they're not banned: Playfair Display, DM Sans, Manrope, Plus Jakarta Sans, Outfit, Sora, Lora. Use one only if the direction specifically calls for it.

### Scale and weight

- Use a ratio from the level settings in [questions.md](questions.md). Set sizes with `clamp()` so they scale between 390 and 1440 px.
- Hierarchy comes from **weight and size together**. A display at 700 next to body at 400 reads clearly; four sizes at the same weight don't.
- Large display type needs tighter tracking: about `-0.01em` to `-0.03em` above 48 px, never tighter than `-0.04em`. Small caps and labels need looser tracking.
- Line-height: 1.0–1.15 for display, 1.4–1.7 for body. Line length 45–75 characters (`max-width: 65ch` is a good start).

### Details that show care

- `text-wrap: balance` on headings, `pretty` on paragraphs
- Real typographic characters: curly quotes, true apostrophes, en dashes for ranges, `×` for dimensions
- `font-variant-numeric: tabular-nums` for numbers that align; `oldstyle-nums` in running text if the face has them
- Hanging punctuation on large pull quotes
- Avoid widows in headlines (a single word on the last line)

## Color

### Build the palette from the world

Take the palette from the direction's world, not from a color wheel. A kiln log is ash white, iron oxide, cobalt and soot; a race program is newsprint, black and one racing color. Then assign roles:

| Role | Purpose | Typical share of the page |
| --- | --- | --- |
| Ground | The main background | ~60% |
| Ink | Body text and primary marks | — |
| Muted ink | Secondary text, captions, borders | — |
| Surface | Panels, alternate sections, inputs | ~30% |
| Accent | The one color that means "act here" or "this matters" | ~5–10% |
| Support (optional) | A second hue for sections or illustration, at Distinctive and above | varies |

### Rules

- **Name tokens after the world**: `--kiln-ash`, `--cobalt`, `--soot`. Names like `--gray-700` or `--primary-500` invite generic decisions; evocative names keep the direction in mind while building.
- **Tint the neutrals.** Pure gray (`#888`, `#f5f5f5`) looks lifeless. Shift neutrals a few degrees toward the palette's hue.
- **Accent means something.** Use it for the primary action and the signature, not for decoration. If everything is accented, nothing is.
- **Secondary text on a colored ground** is tinted from that ground or the ink, never a neutral gray.
- **Check contrast as you pick**, not at the end. Ink on ground ≥ 4.5:1; accent text on ground ≥ 4.5:1 or use the accent as a fill with ink on top.
- **Dark grounds**: avoid the near-black-plus-neon cliché ([slop.md](slop.md)). Give dark pages a hue (deep green, oxblood, ink blue) and lift text slightly off pure white.
- **Dark mode**: only if the project needs it or the direction calls for it. Then define both palettes in `:root` and `@media (prefers-color-scheme: dark)`, and test both.

### Defining tokens

Put the whole system in `:root` before building components:

```css
:root {
  /* a transit-signage world */
  --fog: #DCE3E4;          /* ground */
  --asphalt: #1F2529;      /* ink */
  --asphalt-70: #4B555C;   /* muted ink */
  --platform: #C7D1D3;     /* surface */
  --signal: #F2B705;       /* accent: used as a fill with asphalt text on top */
  --font-display: "Archivo", sans-serif;
  --font-text: "Atkinson Hyperlegible", sans-serif;
  --step-0: clamp(1rem, 0.96rem + 0.2vw, 1.125rem);
  --step-5: clamp(3rem, 2.2rem + 4vw, 5.5rem);
  --space-s: 1rem;
  --space-l: 3rem;
  --radius-s: 4px;
}
```

This is an illustration of the shape, not a palette to reuse: every page derives its own.
