# The light path: small edits

For changes to an existing design: new copy, a color tweak, a spacing fix, a new section in the existing style, a bug in a layout. The goal is a change that looks like it was always there, done quickly.

## When it's not small

Switch to a full run for the affected section when the request needs a new visual decision: a new layout pattern, a new palette, a new type voice, a new signature, or words like "redesign", "make it bolder", "rethink". In that case, run steps 2–10 of the full run for that section only, inside the existing system, and skip the question round unless the change is to the whole page's direction.

## Steps

1. **Read the system.** `DESIGN.md` and `PRODUCT.md` if they exist; otherwise the `:root` tokens and the nearest similar component on the page. Note the type scale, spacing scale, colors, radii, shadows and motion already in use.
2. **Make the change within the system.** Reuse existing tokens and components. Add a new token only if nothing existing fits, and give it a name in the same style as the others.
3. **Respect the slop list and the floor.** A small edit is the easiest place for a cliché to slip in (an eyebrow label on a new section, a default shadow, a fade-in). Read [slop.md](slop.md) if the change adds a new element.
4. **Check it.** Run `node <skill-dir>/scripts/shot.mjs <file-or-url>` (the dev-server URL in a framework project) and fix `floor` and `slop` findings in what you touched. Look at the affected area in the 1440 and 390 screenshots.
5. **Update `DESIGN.md`** if you added or changed a token or a component.
6. **Report in one or two lines**: what changed, and anything generated that should be replaced.

No question round, no directions, no reviewer. If the user's request is ambiguous in a way that matters (which of two sections?), ask one short question; that's the only exception.
