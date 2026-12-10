# Craft: typography and color

Read before writing the plan in step 7. This is the material the direction gets built from.

## Typography

Type is most of a website's personality. Two pages with the same layout and different type feel like different brands; two pages with the same type feel related whatever else changes. That's why the default fonts are banned in [slop.md](slop.md): sharing a typeface with every AI page is sharing their identity.

### Choosing faces

- **Start from the chosen vibe and direction's world.** Ask: what type would this world have printed or shipped?
- **One display face with character, one text face that disappears.** The display face carries the voice; the text face must be comfortable at 16–18 px for long reading.
- **Contrast between them, not similarity.** Pair across categories (serif display with sans text, condensed with wide, geometric with humanist), *or* use one razor-clean neo-grotesque family with deliberate weight and tracking contrast on Flagship Product and Stark Monochrome sites.
- **A utility face (monospace) is optional—not automatic.** Use monospace only when the subject genuinely has codes, specs, timestamps, API payloads or tabular prices. For editorial, luxury, hospitality or playful sites, skip monospace so the page doesn't read like a spec sheet.
- **Free sources only** unless the user supplies fonts: Google Fonts, Fontshare, or fonts the project already licenses. Check a face has the weights you plan to use.

### Pairing by character, not by name

A list of font names becomes the font every page uses: when this file suggested one sans in five places, every site shipped it. So this section describes what each vibe needs; finding a face that has it is your job. Browse the catalogue (Google Fonts, Fontshare) for this subject, compare at least three candidates for each role, and write in the notes why the one you chose fits this world better than the others.

| Vibe | Display face: look for | Text face: look for | Utility |
| --- | --- | --- | --- |
| Flagship Product & Enterprise (Light) | A precise grotesk or neo-grotesk with tight default spacing and a confident heavy weight | A neutral sans with open apertures that stays clear at 15–17 px in UI | A mono only for IDs, API payloads and tables |
| Stark Monochrome Tech (Dark) | A narrow-ish engineered sans, or a squarer techno grotesk; must hold up white-on-black | A sans with tall x-height and even color on dark grounds | A mono for code and specs |
| Editorial & Warm | A text serif with real italics and some calligraphic warmth, or a soft old-style display | A humanist sans or a sturdy book serif for long reading | Usually none |
| Sleek & Minimal Luxury | A high-contrast didone or a very light wide sans, used large and sparse | A quiet, slightly wide sans with generous spacing | None |
| Playful & Tactile | A characterful display face: rounded, chunky, or quirky grotesk with personality in the curves | A friendly, open sans that doesn't compete | None |
| Bold Poster & Avant-Garde | A condensed or ultra-wide display face, or a grotesk heavy enough to work as image | A plain grotesk that stays out of the way | A mono if the concept is technical |

**Faces models reach for first.** These became the house fonts of AI-made sites, including this skill's own: Plus Jakarta Sans, Cormorant / Cormorant Garamond, Fraunces, Syne, Space Grotesk, IBM Plex Sans and Mono, Playfair Display, DM Sans, Manrope, Outfit, Sora, Geist. They are good typefaces, not banned, but using one needs a reason specific to this subject, written in the notes. `shot.mjs` reports them as `slop/overused-font` so the choice gets a second look. Also check the shared history (`deal.mjs --recent`): don't reuse a display face from the last five runs.

### Scale and weight

- Use a ratio from the level settings in [questions.md](questions.md). Set sizes with `clamp()` so they scale between 390 and 1440 px.
- Hierarchy comes from **weight and size together**. A display at 700 next to body at 400 reads clearly; four sizes at the same weight don't.
- Large display type needs tighter tracking: about `-0.015em` to `-0.035em` above 48 px, never tighter than `-0.04em`. Small caps and labels need looser tracking.
- Line-height: 1.0–1.15 for display, 1.4–1.7 for body. Line length 45–75 characters (`max-width: 65ch` is a good start).

### Details that show care

- `text-wrap: balance` on headings, `pretty` on paragraphs
- Real typographic characters: curly quotes, true apostrophes, en dashes for ranges, `×` for dimensions
- `font-variant-numeric: tabular-nums` for numbers that align; `oldstyle-nums` in running text if the face has them
- Hanging punctuation on large pull quotes
- Avoid widows in headlines (a single word on the last line)

## Color

### Build the palette from the vibe and world

Take the palette from the direction's world, not from a color wheel—and never recycle the same cool-gray + dark-slate + rust palette or the dark-navy + glowing-cyan SaaS palette across sites. Assign clear roles:

| Role | Purpose | Typical share of the page |
| --- | --- | --- |
| Ground | The main background | ~60% |
| Ink | Body text and primary marks | — |
| Muted ink | Secondary text, captions, hairline rules | — |
| Surface | Panels, alternate sections, inputs | ~30% |
| Accent | The one color that means "act here" or "this matters" (or monochrome inversion on Flagship/Stark sites) | ~5–10% |
| Support (optional) | A second hue for sections or illustration, at Distinctive and above | varies |

### Rules

- **Name tokens after the world**: `--linen`, `--espresso`, `--carbon`, `--alabaster`. Names like `--gray-700` or `--primary-500` invite generic decisions; evocative names keep the direction in mind while building.
- **Tint neutrals where warmth/craft fits; go pure neutral on Stark Monochrome.** Warm editorial and luxury pages look lifeless with raw mid-gray; tint neutrals a few degrees toward the ground hue. Stark Monochrome gets its authority from true neutral grays with no blue tint.
- **Monochrome CTA discipline (Flagship Light & Stark Dark):** On flagship software and enterprise pages, prefer high-contrast monochrome primary buttons (near-black on light, near-white on dark) over glowing colored pills. Reserve chromatic accents for tiny semantic signals (status, active indicator, chart highlight) or one restrained brand accent.
- **Accent means something.** Use it for the primary action and the signature, not for decoration. If everything is accented, nothing is.
- **Secondary text on a colored ground** is tinted from that ground or the ink, never a washed-out gray.
- **Check contrast as you pick**, not at the end. Ink on ground ≥ 4.5:1; accent text on ground ≥ 4.5:1 or use the accent as a fill with high-contrast ink on top.
- **Dark grounds**: never ship dark navy with glowing cyan or blue buttons, or near-black with one neon acid accent ([slop.md](slop.md)). Choose either a neutral near-black with crisp hairlines and light CTAs (zero glow), or a rich dark hue that belongs to the world (warm obsidian, forest ink, oxblood).
- **Not the last site's palette.** Check `deal.mjs --recent`: if the last runs were mostly dark, or mostly warm off-white, and this brief doesn't demand the same, go elsewhere.
- **Dark mode**: only if the project needs it or the direction calls for it. Then define both palettes in `:root` and `@media (prefers-color-scheme: dark)`, and test both.

### Defining tokens

Put the whole system in `:root` before building components. Only the shape is shown here, with no values: any example palette in a skill file becomes the palette every site ships. Every value comes from this site's world and is checked for contrast as you pick it.

```css
:root {
  /* the world in one line, e.g. "a lighthouse keeper's logbook: whitewash, tarred rope, signal red" */
  --<ground-name>: <hex>;    /* ground, ~60% of the page */
  --<surface-name>: <hex>;   /* panels, alternate bands, inputs */
  --<ink-name>: <hex>;       /* body text, ≥ 4.5:1 on ground and surface */
  --<muted-name>: <hex>;     /* secondary text and hairlines, ≥ 4.5:1 for text */
  --<accent-name>: <hex>;    /* "act here": the primary action and the signature only */
  --font-display: "<display face chosen in the plan>", <generic fallback>;
  --font-text: "<text face chosen in the plan>", <generic fallback>;
  --step-0: clamp(1rem, 0.96rem + 0.2vw, 1.125rem);   /* body */
  --step-5: clamp(3rem, 2.2rem + 4vw, 5.5rem);        /* display; ratio from the level */
  --space-s: 1rem;
  --space-l: 3rem;
  --radius-s: 4px;
}
```
