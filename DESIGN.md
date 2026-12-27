# Happy Little Trees: design

What stage 1 implements, where it lives, and how it was checked. Paths are relative to the repository root.
Installing, running and rebuilding are covered in `README.md`.

## Overview

A calm first-person place for one five-minute day. The player paints at an easel in a log cabin, and
whatever is painted grows in the valley outside the window. The look is honey-coloured wood, soft daylight,
and one warm accent. On screen there is only what helps the next dab: the kit's own read-outs, one prompt
under the crosshair, and one card saying which brush is in hand and what is on it.

| File in `src/game` | Holds |
| --- | --- |
| `index.ts` | The day: rules, input, score, hanging the picture, end screen |
| `land.ts` | The shape of the ground, and the fixed view tying a point on the canvas to a place in the valley |
| `painting.ts` | The strokes, in four layers so a late mountain still stands behind early trees |
| `scenery.ts` | Painted things in the valley: growing, swaying, drifting, smoking |
| `valley.ts` | Ground, lake, grass, sky, sun and reflections through the day |
| `studio.ts`, `characters.ts` | The cabin, deck, hearth, easel and table; Bob and the squirrel |
| `painter.ts` | Walking, looking, the brush in hand, what the eye rests on |
| `pigments.ts` | Six pigments, how they mix, what a mixture is called |
| `ideas.ts`, `memory.ts` | Bob's lines and ideas; earlier pictures on the back wall |
| `overlay.ts`, `audio.ts`, `particles.ts`, `textures.ts`, `build.ts`, `util.ts` | Overlay, sound, sparks, surfaces, helpers |

## Colors

Screen colours. The first three are the kit's theme, set in `gameDefinition.theme` in `src/game/index.ts`;
the overlay repeats them as constants at the top of `src/game/overlay.ts`.

| Role | Value | Used for |
| --- | --- | --- |
| Accent | `#f4b860` | Kit meters, objective rule, touch Paint border; key cap in the prompt |
| Ink | `#fbf3e2` | Text and outlines over the view |
| Surface | `#26190f` | Behind text; text on the accent |
| Overlay panel | `rgba(38, 25, 15, 0.86)` | Prompt and brush card |
| Overlay edge | `rgba(251, 243, 226, 0.22)` | Their one-pixel outline |

The title, pause, settings and end panels use the kit's own light palette (`--t-bg`, `--t-card`, `--t-ink`,
`--t-mute` in `src/platform/shell.css`), which a game does not set.

Pigments (`PIGMENTS` in `pigments.ts`): white `#f6f2e8`, yellow `#f2b91d`, crimson `#b3213c`, blue `#2458b0`,
green `#4a7a2c`, brown `#5a3520`. They mix by absorption, so blue and yellow make green. A colour is never the
only cue: the brush card names it.

The day's light is the `HOURS` table in `valley.ts`: seven rows of sky, sun colour, sun strength and fill.

## Typography

- Kit panels: Rubik, embedded by the kit. Kit read-outs: the system sans stack.
- Overlay: the same system sans stack, set in `FONT` in `overlay.ts`. One size, 15px in a wide view and 13px on
  a phone. Weight 700 for the brush name and key caps, 500 for the rest.
- Labels are sentence case and start with a verb ("Dip in blue", "Wash the brush"). A prompt with nothing to press
  has no key cap ("The brush is clean").

## Layout

`drawOverlay` places everything from `kit.hud.layout()`, read every frame. No size of the kit's is copied.

| Shape | Margin | Prompt | Brush card |
| --- | --- | --- | --- |
| wide | 20px | 34px high, 44px below centre | 48px high |
| upright phone | 12px | 30px high, 30px below centre | 42px high |
| short (phone on its side) | 14px | as upright | as upright |

The card sits at the bottom left of `free`. The prompt is held inside `free`, and moves beside or above the card if
they would meet. Either is left out when there is no room for it. The camera's vertical field of view opens from 60
to 78 degrees as the view narrows (`fitView` in `index.ts`), so the canvas still fits across a phone.

## Elevation & Depth

The overlay is flat: one translucent panel, one thin edge, no shadow. Depth belongs to the 3D scene: one
shadow-casting sun, a fill light, warm lamps that rise at dusk, fog, a dark patch under everything planted in the
valley, reflections from a generated sky, and a light bloom that is skipped at low quality.

## Shapes

Prompts and key caps are pills; the brush card has a 12px radius; the paint swatch is a circle. In the scene, edges
are hand-made: `roughen` in `build.ts` pushes round shapes slightly out of true.

## Components

- **Prompt** (`overlay.ts`): key cap plus action, for whatever is under the crosshair. Fills from the left during a
  hold. The key cap follows the device: Click or E, RT or X, Paint or Use. The "Paint a tree" prompt stops after three
  dabs with a brush, to leave the canvas clear.
- **Brush card** (`overlay.ts`): swatch, brush name, colour name, and the key that swaps brushes (left out on touch,
  where the kit's Brush button does it).
- **Solid material** (`matte` in `build.ts`): every lit surface, with a generated colour map and matching relief.
- **Batch** (`build.ts`): merges still shapes by material. Use it for anything that does not move.
- **Stand** (`scenery.ts`): instanced things that grow from nothing when added. Use it for new kinds of planting.
- **Voice** (`ideas.ts`): all of Bob's captions go through it, so lines never crowd each other.

## Do's and Don'ts

- Do give every painted thing one entry point: `Scenery.locate` for where it lands, `strokeOn` for the canvas,
  `Scenery.add` for the valley. That keeps the two pictures the same.
- Do let every dab land somewhere sensible. There is no refused stroke.
- Do honour `kit.reducedMotion`: no head bob, no pulsing hint, no title sway, and a cut instead of a glide at sunset.
- Don't add a losing state, a warning colour or a countdown.
- Don't draw outside `kit.hud.layout().free`.
- Keep touch button names to about six letters. A longer one widens the kit's button block into the caption on a
  390px phone.

## Validation record (stage 1)

### Commands

| Command | Result |
| --- | --- |
| `npm ci` | Installed from the lockfile, unchanged |
| `npm run build` | Source check clean over 18 files; Vite build succeeds |
| `npx tsc --noEmit` | No errors |

### Interaction checks

Run against the built `dist/` in headless Chromium. The play tests used a stepped clock with WebGL drawing
switched off; the screenshots used real drawing on a software GPU.

| Check | Result |
| --- | --- |
| A day with no input | Ends by itself after 307.6 s of play (300 s of day, 7.5 s of hanging) as a win; progress never fell; health stayed 1 |
| Full loop on a simulated controller | Dry brush, dip, mix, wash, all four brushes, trees, cloud, mist, mountain, cabin, autumn tree, sweep, deck, acorns, squirrel, Bob, fire, early end, end screen, Play again: all worked |
| Leaning on walls in 40 directions | Never outside the room or deck |
| Keyboard and mouse | W, Left arrow, the L and I look keys, drag to look, click, F, E, G and right click worked |
| Touch, 390 by 844 | Move stick, look drag, Brush button and pause button present and working |
| Pause, resume, quit to title, new run | Worked; the clock stood still while paused |
| Saved picture, in a framing page | Saved at the day's end, handed back on reload, and hung on the back wall |
| Page errors | None. One console warning, from the protected kit: `PCFSoftShadowMap has been removed` |
| Scene load, high quality, 1280 by 720, 20 things painted | About 234,000 triangles and 236 draw calls per frame, all passes |

### Better Interface review

| Domain | Coverage | Notes |
| --- | --- | --- |
| Accessibility | Checked in part | Kit panels are native buttons with a focus ring (seen on Play). Captions use the kit's status region. Prompts and the brush card are drawn on canvas, so a screen reader cannot read them; the kit offers no other place for them |
| Layout | Checked | Seen at 1280 by 720, 1120 by 630, 390 by 844 and 780 by 360 |
| Writing | Checked | Verb first, sentence case, one word for each thing |
| Typography | Checked | One overlay size per view |
| Colors | Checked | Calculated: ink on the overlay panel 10.1:1 over white and 16.1:1 over black; key cap text 9.7:1 |
| UI | Checked | Panel, card and prompt states seen; reduced motion read in source, not watched |

Findings, all fixed and seen again unless noted:

1. Medium, `src/game/index.ts` (`actions`): "Next brush" widened the kit's buttons into the caption at 390 wide. Now
   "Brush", with the swap key on the card for other devices.
2. Medium, `src/game/ideas.ts` and `index.ts` (`listen`): several ideas finishing at once talked over each other. Only
   the first speaks now.
3. Medium, `src/game/index.ts` (`update`): the paint prompt covered the picture being painted. It now stops after
   three dabs per brush.
4. Low, `src/game/studio.ts`: light showed between logs, and an easel leg came through the canvas.
5. Low, `src/game/painting.ts`, `scenery.ts`: mist was invisible on canvas and hard-edged outside.

### Design probe

`taste.mjs` passed 14 of 16 checks at 320, 390 and 1440 wide. It ran with 3D drawing switched off, because software
drawing ran past its screenshot limit; it measures page elements only. It was run on the build before the last
geometry and grass changes, which touch no page element. The two failures are in protected files:

- `share`: `index.html` has no favicon, description, `og:title` or `og:image`, and its title is "Game" until the kit
  sets the real one at start-up. The brief forbids editing that file, so this is **not met**.
- `chrome`: the kit's title panel has both a border and a shadow (`src/platform/shell.css`).

### Not checked

- Frame rate on a real graphics card. Only a software GPU was available, which says nothing about the 30 frames a
  second target.
- Sound by ear. The audio code ran without errors.
- A physical phone or controller, a screen reader, native zoom, and look movement while the mouse is captured:
  headless Chromium reports false jumps there. Drag to look was checked instead.
