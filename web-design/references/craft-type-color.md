# Craft: typography and color

Read before writing the plan in step 7. This is the material the direction gets built from.

## Typography

Type is most of a website's personality. Two pages with the same layout and different type feel like different brands; two pages with the same type feel related whatever else changes. That's why the default fonts are banned in [slop.md](slop.md): sharing a typeface with every AI page is sharing their identity.

### Choosing faces

- **Start from the chosen vibe and direction's world.** Ask: what type would this world have printed or shipped?
- **One display face with character, one text face that disappears.** The display face carries the voice; the text face must be comfortable at 16–18 px for long reading.
- **Contrast between them, not similarity.** Pair across categories (serif display with sans text, condensed with wide, geometric with humanist). Two similar sans faces look like a mistake.
- **A utility face (monospace) is optional—not automatic.** Use monospace only when the subject genuinely has codes, specs, timestamps or tabular prices. For editorial, luxury, hospitality or playful sites, skip monospace so the page doesn't read like a spec sheet.
- **Free sources only** unless the user supplies fonts: Google Fonts, Fontshare, or fonts the project already licenses. Check a face has the weights you plan to use.

### Pairing starting points by vibe

Do not default to the same trio (`Syne` / `Fraunces` + `IBM Plex`) across unrelated brands. Draw across the full spectrum:

| Vibe | Display face ideas | Text face ideas | Optional utility |
| --- | --- | --- | --- |
| Editorial & Warm | `Instrument Serif`, `Newsreader`, `Fraunces`, `Cormorant Garamond` | `Plus Jakarta Sans`, `Source Sans 3`, `Instrument Sans`, `Public Sans` | None (or `IBM Plex Mono` only for dates/editions) |
| Sleek & Minimal Luxury | `Cormorant`, `Bodoni Moda`, `Italiana`, `Geist` (tight weight contrast) | `Satoshi` (Fontshare), `Switzer` (Fontshare), `Geist`, `Plus Jakarta Sans` | None |
| Kinetic & Futuristic Tech | `Unbounded`, `Space Grotesk`, `Chakra Petch`, `Syne` | `Geist`, `General Sans` (Fontshare), `IBM Plex Sans`, `Outfit` | `JetBrains Mono` or `Space Mono` |
| Playful & Tactile | `Bricolage Grotesque`, `Cabinet Grotesk` (Fontshare), `Young Serif`, `Fredoka` | `Nunito Sans`, `Plus Jakarta Sans`, `DM Sans` | None |
| Bold Poster & Avant-Garde | `Big Shoulders Display`, `Anton`, `Syne`, `Archivo Black` | `Archivo`, `IBM Plex Sans`, `Work Sans` | `IBM Plex Mono` or `Space Mono` |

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

### Build the palette from the vibe and world

Take the palette from the direction's world, not from a color wheel—and never recycle the same cool-gray + dark-slate + rust palette across different vibes. Assign clear roles:

| Role | Purpose | Typical share of the page |
| --- | --- | --- |
| Ground | The main background | ~60% |
| Ink | Body text and primary marks | — |
| Muted ink | Secondary text, captions, borders | — |
| Surface | Panels, alternate sections, inputs | ~30% |
| Accent | The one color that means "act here" or "this matters" | ~5–10% |
| Support (optional) | A second hue for sections or illustration, at Distinctive and above | varies |

### Rules

- **Name tokens after the world**: `--linen`, `--espresso`, `--cobalt`. Names like `--gray-700` or `--primary-500` invite generic decisions; evocative names keep the direction in mind while building.
- **Tint the neutrals.** Pure gray (`#888`, `#f5f5f5`) looks lifeless. Shift neutrals a few degrees toward the palette's hue.
- **Accent means something.** Use it for the primary action and the signature, not for decoration. If everything is accented, nothing is.
- **Secondary text on a colored ground** is tinted from that ground or the ink, never a neutral gray.
- **Check contrast as you pick**, not at the end. Ink on ground ≥ 4.5:1; accent text on ground ≥ 4.5:1 or use the accent as a fill with ink on top.
- **Dark grounds**: avoid the near-black-plus-neon cliché ([slop.md](slop.md)). Give dark pages a real hue (deep navy, forest ink, warm obsidian, oxblood) and lift text slightly off pure white.
- **Dark mode**: only if the project needs it or the direction calls for it. Then define both palettes in `:root` and `@media (prefers-color-scheme: dark)`, and test both.

### Defining tokens across different vibes

Put the whole system in `:root` before building components. These four contrasting examples illustrate how different vibes produce completely different surfaces—derive a fresh palette for every site:

```css
/* 1. Editorial & Warm (sunlit linen + botanical ink + deep burgundy) */
:root {
  --linen: #FAF6F0;        /* ground */
  --parchment: #EFE7DB;    /* surface */
  --espresso: #1E1916;     /* ink */
  --walnut: #5B5148;       /* muted ink */
  --claret: #7A2332;       /* accent */
}

/* 2. Sleek & Minimal Luxury (crisp alabaster + obsidian + champagne bronze) */
:root {
  --alabaster: #F7F7F5;    /* ground */
  --silk: #ECECE7;         /* surface */
  --obsidian: #111214;     /* ink */
  --pewter: #53565C;       /* muted ink */
  --bronze: #8A6A3F;       /* accent (large/fill) */
}

/* 3. Kinetic & Futuristic Tech (deep midnight navy + ice white + electric cerulean) */
:root {
  --abyss: #0B1320;        /* ground */
  --hull: #131F33;         /* surface */
  --ice: #EEF4FA;          /* ink */
  --mist: #95A9C2;         /* muted ink */
  --cerulean: #38BDF8;     /* accent (use dark ink on fills) */
}

/* 4. Playful & Tactile (buttercream + cobalt + tangerine + forest) */
:root {
  --butter: #FFF9EB;       /* ground */
  --oat: #F6EAD2;          /* surface */
  --ink-blue: #14223D;     /* ink */
  --slate-blue: #465675;   /* muted ink */
  --tangerine: #D94E1F;    /* accent */
  --leaf: #1E6B45;         /* support */
}
```
