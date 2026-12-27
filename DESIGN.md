# Happy Little Trees: design

What stages 1 and 2 implement, where it lives, and how it was checked. Paths are relative to the repository root.
`README.md` covers installing (`npm install`), running (`npm run dev`) and rebuilding (`npm run build`). To preview the
built export, run `npx vite preview`.

## Overview

A calm first-person place for one day of about six and a half minutes. The player paints at an easel in a log cabin,
and whatever is painted grows in the valley outside the window. The look is honey-coloured wood, soft daylight, and one
warm accent. On screen there is only what helps the next dab.

| File in `src/game` | Holds |
| --- | --- |
| `index.ts` | The day: rules, input, score, hanging the picture, end screen |
| `weather.ts`, `valley.ts` | The hours: mist, shower, rainbow, fireflies; ground, lake, grass, sky, sun, stars |
| `garden.ts` | The window box and the watering can |
| `visitors.ts`, `sketches.ts` | Who comes to the valley, meeting them, the board by the door; how each is drawn |
| `aims.ts`, `ideas.ts` | The five aims; Bob's lines and the ideas he offers |
| `land.ts` | The shape of the ground, and the fixed view tying a point on the canvas to a place in the valley |
| `painting.ts`, `scenery.ts` | The strokes, in layers; the painted things as they stand in the valley |
| `studio.ts`, `characters.ts` | The cabin, deck, hearth, easel, palette; Bob and the squirrel |
| `painter.ts` | Walking, looking, the brush in hand, what the eye rests on |
| `pigments.ts`, `memory.ts` | Pigments and mixing; earlier pictures on the back wall |
| `overlay.ts`, `audio.ts`, `particles.ts`, `textures.ts`, `build.ts`, `util.ts` | Overlay, sound, sparks, surfaces, helpers |

## How the day works

Everything feeds the painting:

1. **Paint.** A dab on the canvas grows in the valley. Mixing makes new colours; washing the brush keeps the rinse water.
2. **Acorns and the squirrel.** The more trees are painted, the more acorns fall on the deck, and the sooner each comes
   back (`ACORN_TREES` in `studio.ts`). The squirrel gives one seed for each acorn.
3. **The window box.** A seed watered with rinse water flowers in that colour 32 seconds later. Rain waters seeds left
   dry. Picking a flower puts a new, ready-mixed paint on the palette, which has room for four.
4. **Visitors.** Three trees bring deer, six bring birds, three clouds bring swans, a mountain an eagle, a cabin a
   neighbour in a boat, an open flower butterflies. Resting the eye on one for a second pins a sketch to the board by the
   door and paints it into the picture.

| Aim (all optional) | Needs |
| --- | --- |
| Grow a wood | 12 trees |
| Mix new colours | 4 colours |
| Feed the squirrel | 3 acorns |
| Make paint from petals | 2 flowers picked |
| Meet the visitors | 3 of 6 |

The day is 384 seconds plus 7.5 to hang the picture. Mist lifts by 15% of the day, a shower passes between about 45% and
60%, a rainbow follows until about 78%, then golden light, fireflies, stars and sunset. From 80% (307 seconds) the player
may hold at the hook over the hearth to hang the picture early, and the last light then runs five times faster. Before
that the hook only says what it is for, so no day is shorter than five minutes.

An idea of Bob's shows for 38 seconds, then makes way for another and may return. When none is left, the objective is the
nearest unmet aim.

## Colors

The first three are the kit's theme, set in `gameDefinition.theme` in `src/game/index.ts`; the overlay repeats them as
constants at the top of `src/game/overlay.ts`.

| Role | Value | Used for |
| --- | --- | --- |
| Accent | `#f4b860` | Kit meters, objective rule, touch Paint border; key cap, aim ticks, visitor ring |
| Ink | `#fbf3e2` | Text and outlines over the view |
| Surface | `#26190f` | Behind text; text on the accent |
| Overlay panel | `rgba(38, 25, 15, 0.86)` | Prompt, brush card, aims |
| Overlay edge | `rgba(251, 243, 226, 0.22)` | Their one-pixel outline |

The title, pause, settings and end panels use the kit's own light palette (`src/platform/shell.css`), which a game does
not set.

Pigments (`PIGMENTS` in `pigments.ts`): white `#f6f2e8`, yellow `#f2b91d`, crimson `#b3213c`, blue `#2458b0`,
green `#4a7a2c`, brown `#5a3520`. They mix by absorption, so blue and yellow make green. A colour is never the only cue:
the brush card names it, and a met aim has a tick as well as a colour.

The day's light is the `HOURS` table in `valley.ts`; `weatherAt` in `weather.ts` lays mist and rain cloud over it.

## Typography

- Kit panels: Rubik, embedded by the kit. Kit read-outs: the system sans stack.
- Overlay: the same system sans stack (`FONT` in `overlay.ts`). One size, 15px in a wide view and 13px on a phone.
  Weight 700 for names, counts and key caps, 500 for the rest.
- Labels are sentence case and start with a verb ("Plant a seed"). A prompt with nothing to press has no key cap.

## Layout

`drawOverlay` places everything from `kit.hud.layout()`, read every frame. No size of the kit's is copied.

| Shape | Margin | Aims | Prompt | Brush card |
| --- | --- | --- | --- | --- |
| wide | 20px | List under the objective, 25px rows, under a heading | 34px high, 44px below centre | 48px high |
| upright phone | 12px | Wrapping tags, 26px high, short names | 30px high, 30px below centre | 42px high |
| short (phone on its side) | 14px | One row of tags | as upright | as upright |

The card sits at the bottom left of `free`. The prompt moves beside or above it if they would meet. Any of the three is
left out when there is no room. The camera's vertical field of view opens from 60 to 78 degrees as the view narrows, and
closes to 40% of that while the player holds Closer.

The kit's own read-outs show the objective, a Day meter, a Paint meter, and counters for Time, Aims, Acorns and Seeds.

## Elevation & Depth

The overlay is flat: one translucent panel, one thin edge, no shadow. Depth belongs to the 3D scene: one shadow-casting
sun, a fill light, warm lamps that rise at dusk and under rain cloud, fog, a dark patch under everything standing in the
valley, reflections from a generated sky, and a light bloom that is skipped at low quality.

## Shapes

Prompts, tags and key caps are pills; the card and the aims list have a 12px radius; the paint swatch is a circle. In the
scene, `roughen` in `build.ts` pushes round shapes slightly out of true.

## Components

- **Prompt**: key cap plus action. Fills from the left during a hold. The key cap follows the device.
- **Brush card**: swatch, brush name, colour name, swap key. A gold edge flashes when a new colour is mixed.
- **Aims**: open circle or tick, name, count. A row lights up when it moves on.
- **Visitor ring**: closes round the crosshair while the eye rests on somebody not yet met.
- **Solid material** (`matte`), **Batch**, **tinted** (`build.ts`): lit surfaces, merging still shapes, and merging
  shapes of several colours under one material.
- **Stand** (`scenery.ts`): instanced things that grow when added.
- **Voice** and **Muse** (`ideas.ts`): Bob's captions, queued so that lines never crowd; which idea is on offer.

## Do's and Don'ts

- Do give every painted thing one entry point: `Scenery.locate`, `strokeOn`, `Scenery.add`.
- Do answer every action at once with movement, sparks and a sound.
- Do honour `kit.reducedMotion`: no head bob, pulsing hints or title sway, and a cut instead of a glide at sunset.
- Do keep visitors where they can be seen: ground more than about 25 metres out is hidden by the brow of the hill until
  the lake (`inOpen` in `visitors.ts`).
- Don't add a losing state, a warning colour or a countdown.
- Don't draw outside `kit.hud.layout().free`.
- Keep touch button names to about six letters.

## Validation record (stage 2)

Checks ran on the built `dist/` in headless Chromium with a stepped clock. Most drawing was skipped between screenshots;
the screenshots themselves were really drawn, on a software GPU.

| Command | Result |
| --- | --- |
| `npm ci` | Installed from the lockfile, unchanged |
| `npm run build` | Source check clean over 23 files; Vite build succeeds |
| `npx tsc --noEmit` | No errors |

| Check | Result |
| --- | --- |
| A day with no input | Ended by itself after 391.5 s as a win; progress never fell; health stayed 1 |
| A full day on a simulated controller, 15 checks | All passed: dry brush, trees, mixing, acorns falling, seeds, planting, watering, visitors, petals, petal paint, all five aims, the hook, early end, clean second day |
| Called as early as allowed | Ended after 334 s |
| Keyboard, with reduced motion on, 11 checks | All passed: Enter, W, L, J, Space, F, G, E, P, resume, quit to title, new day |
| Touch, 390 by 844 and 780 by 360 | Play tapped, Closer held; button, caption, meter and counter rectangles do not overlap |
| Saved picture, in a framing page | Saved with its visitor, handed back on reload, seen on the back wall |
| Title screen at 320, 390 and 1440 wide | No sideways overflow; Play on the first screen; buttons 44px high |
| Scene load, high quality, 1280 by 720 | 227,000 triangles and 195 draw calls in the rain; 356,000 and 316 on the title at 1200 by 630 |
| Page errors | None. One console warning, from the protected kit: `PCFSoftShadowMap has been removed` |

### Better Interface review

| Domain | Coverage | Notes |
| --- | --- | --- |
| Accessibility | Checked in part | Kit panels are native buttons. Captions use the kit's status region. The aims, prompt and card are drawn on canvas, which a screen reader cannot read; the kit's Aims and Time counters and the objective are page text |
| Layout | Checked | Seen in wide, upright and short views |
| Writing | Checked | Verb first, sentence case, one word for each thing |
| Typography | Checked | One overlay size per view |
| Colors | Checked | Calculated over white, the worst case: ink on the panel 10.1:1, aims heading 7.4:1, a lit aim row at least 4.5:1, tick on accent 9.7:1 |
| UI | Checked | Panel, card, prompt, aims and ring states seen |

Findings, all fixed:

1. High, `src/game/index.ts:49` (`REST_FROM`): the hook could end a day in under a minute. It now waits until 307 s.
2. Medium, `src/game/visitors.ts:263` (`findHome`): the deer stood behind the brow of the hill. They now come to the near
   meadow.
3. Medium, `src/game/index.ts:882` (`actions`): the new action was called Look, the name of the kit's own Look row in the
   controls table. Now Closer.
4. Medium, `src/game/overlay.ts` (`drawAims`): a lit aim row fell to 4.0:1 over a white sky. The light is softer now.
5. Low, `src/game/ideas.ts:131` (`unsaid`): Bob repeated lines. Each set is now heard through before any returns.
6. Low, `src/game/weather.ts:65`: the rainbow ended in a hard edge.

### Page head

`index.html` is a protected file, so its source still has no description, favicon or share tags. They were added to the
built `dist/index.html` after the build, with `dist/favicon.svg` and `dist/og.jpg` (a picture of the title scene). Running
the build again removes them, and the publisher's own rebuild will not have them. `og:image` is a relative address, which
some sites will not follow; it needs the final address once that is known.

### Not checked

- The design probe, `taste.mjs`, did not run: it could not start its browser on this machine. The title-screen row above
  covers overflow, button size and first screen only.
- Frame rate on a real graphics card. Only a software GPU was available.
- Sound by ear. The audio code ran without errors.
- A physical phone or controller, a screen reader, native zoom, and looking with a captured mouse.
