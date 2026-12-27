# Happy Little Trees: design

What the finished game implements, where it lives, and how it was checked. Paths are relative to the repository root.
`README.md` covers installing, previewing and rebuilding.

## Overview

A calm first-person place for one day of about six and a half minutes. The player paints at an easel in a log cabin,
and whatever is painted grows in the valley outside the window. The look is honey-coloured wood, soft daylight, and one
warm accent. On screen there is only what helps the next dab.

| File in `src/game` | Holds |
| --- | --- |
| `index.ts` | The day: rules, input, score, hanging the picture, end screen |
| `weather.ts`, `valley.ts` | The hours: mist, shower, rainbow, fireflies; ground, lake, grass, sky, sun, stars |
| `daylight.ts` | What the hours do indoors: sun shafts, rain on the panes, curtains, the wall clock |
| `meadow.ts` | Boulders on the hillside and reeds round the lake |
| `garden.ts` | The window box and the watering can |
| `visitors.ts`, `sketches.ts` | Who comes to the valley, meeting them, the board by the door; how each is drawn |
| `aims.ts`, `ideas.ts` | The five aims; Bob's lines and the ideas he offers |
| `land.ts` | The shape of the ground, and the fixed view tying a point on the canvas to a place in the valley |
| `painting.ts`, `scenery.ts` | The strokes, in layers; the painted things as they stand in the valley |
| `studio.ts`, `characters.ts` | The cabin, deck, hearth, easel, palette; Bob and the squirrel |
| `painter.ts` | Walking, looking, the gloved hand and its brush, what the eye rests on |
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

The day's light is the `HOURS` table in `valley.ts`; `weatherAt` in `weather.ts` lays mist and rain cloud over it. The
title screen is lit as late afternoon (`TITLE_HOUR` in `index.ts`).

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

The overlay is flat: one translucent panel, one thin edge, no shadow. Depth belongs to the 3D scene:

- **Light**: one shadow-casting sun, a fill light, a warm bounce off the floor, a hearth, and lamps and mantel candles
  that rise at dusk and under rain cloud. Reflections come from a generated sky (`scene.environment`).
- **Air**: fog, mist, drifting cloud shadows on the grass, and shafts of sun through the window and door.
- **Contact**: a dark patch under all the furniture and Bob (`contact` in `studio.ts`). Everything standing in the valley
  has a shadow that lies along the slope and stretches as the sun sinks (`shadows` in `scenery.ts`).
- **Room shading**: `roomShade` in `studio.ts` darkens corners, wall feet and the roof through vertex colour.
- **Bloom**: a light glow on bright things.

| Quality | Bloom | Sun shadows and shafts | Grass tufts | Reeds |
| --- | --- | --- | --- | --- |
| High | Yes | Yes, 2048 map | 8,500 | 720 |
| Medium | Yes | Yes, 1024 map | 5,600 | 720 |
| Low | No | No | 2,400 | 260 |

Grass, shafts and bloom follow the setting at once. Map size and reeds are chosen when the game loads.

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
- **Hand** (`buildHand` in `painter.ts`): a leather glove and flannel cuff holding the brush. It is mid-toned so that the
  kit's counters stay readable over it.
- **Sound** (`audio.ts`): everything is synthesised, passes through one compressor and leaves by `kit.audio.out`. The bed
  is wind, birds, hearth, lake and clock. Each event and each kind of visitor has its own sound, placed left or right.
- **Voice** and **Muse** (`ideas.ts`): Bob's captions, queued so that lines never crowd; which idea is on offer.

## Do's and Don'ts

- Do give every painted thing one entry point: `Scenery.locate`, `strokeOn`, `Scenery.add`.
- Do answer every action at once with movement, sparks and a sound.
- Do honour `kit.reducedMotion`: no head bob, easel knock, pulsing hints or title sway, gentler curtains, and a cut
  instead of a glide at sunset.
- Do keep visitors where they can be seen: ground more than about 25 metres out is hidden by the brow of the hill until
  the lake (`inOpen` in `visitors.ts`).
- Don't add a losing state, a warning colour or a countdown.
- Don't draw outside `kit.hud.layout().free`.
- Keep touch button names to about six letters, and end-screen labels to about fourteen, so they fit a phone on its side.

## Validation record (final stage)

Checks ran on the built `dist/` in headless Chromium with a stepped clock and simulated input. Most drawing was skipped
between screenshots; the screenshots were really drawn, on a software GPU. The scripts that drove them are not part of
this repository.

| Command | Result |
| --- | --- |
| `npm ci` | Installed from the lockfile, unchanged |
| `npm run build` | Source check clean over 25 files; Vite build succeeds |
| `npx tsc --noEmit` | No errors |

| Check | Result |
| --- | --- |
| A full day on a simulated controller, 18 checks | All passed: dry brush, 12 trees, mixing, washing, mountain, cabin, clouds, acorns, squirrel, planting, watering, visitors, petals, all five aims, overlay empty on the end screen, day ended early at the hook after 340 s, clean second day, no page errors, no request off the site |
| A day with no input | Ended by itself after 391.5 s as "A quiet day", a win; progress never fell; health stayed 1 |
| Keyboard and mouse, reduced motion on | All passed: Enter, W, L, drag to look, right button, G, Space, P, resume, settings, controls, quit to title, new day |
| Touch, 390 by 844 and 844 by 390 | All passed: stick, drag to look, Brush and Paint buttons, turning the phone mid-day |
| Overlay against every kit piece and the screen edges, at 390 by 844, 844 by 390 and 1280 by 720, from seven spots in the cabin | No overlap, nothing cut off |
| Sound, 20 s recorded from the output | Average level 0.060, peak 0.40 of 1, so no clipping; never silent; stereo. Before this stage: 0.017 and 0.11 |
| Scene load, high quality, 1280 by 720 | 268,000 triangles and 216 draw calls in the rain with 12 trees; 402,000 and 329 on the title |
| Materials | Every lit mesh is textured |
| Cost of a frame, 1280 by 720, software GPU | 802 ms at the start and 908 ms in the afternoon; the previous stage took 697 and 818 ms on the same machine |
| Script time per frame, drawing left out | 0.5 to 0.6 ms |
| Design probe (`taste.mjs`) at 320, 390 and 1440 wide | 15 of 16 passed. `chrome` failed: the title panel has both a border and a shadow. That panel belongs to the protected kit |
| Page errors | None. One console warning, from the protected kit: `PCFSoftShadowMap has been removed` |

### Better Interface review

| Domain | Coverage | Notes |
| --- | --- | --- |
| Accessibility | Checked in part | Kit panels are native buttons and captions use the kit's status region. The aims, prompt and card are drawn on canvas, which a screen reader cannot read; the kit's counters and the objective are page text. `index.html` (protected) turns pinch zoom off |
| Layout | Checked | Title, play, pause, settings, controls and end screens in wide, upright and short views |
| Writing | Checked | Verb first, sentence case, one word for each thing |
| Typography | Checked | One overlay size per view |
| Colors | Checked in part | Overlay colours are unchanged since they were calculated over white, the worst case: ink on the panel 10.1:1, aims heading 7.4:1, a lit aim row at least 4.5:1, tick on accent 9.7:1. Kit read-outs over the scene were judged by eye |
| UI | Checked | Panel, card, prompt, aims and ring states seen |

Findings in this stage, all fixed:

1. High, `src/game/audio.ts:40` (`lift`): the sound was almost too quiet to hear. It is now about 3.5 times louder, and
   the compressor keeps it from clipping.
2. Medium, `src/game/index.ts:611` (`results`): result labels wrapped on a phone on its side. They are shorter now.
3. Medium, `src/game/painter.ts:37` (`leather`): a pale glove hid the kit's counters. It is a mid-tone now.
4. Medium, `src/game/studio.ts:242` (`hookPose`): the hook's peg showed through the hung picture.
5. Medium, `src/game/characters.ts:130` (`wave`): Bob's wave covered his face. His arm now swings outward.
6. Low, `src/game/daylight.ts:202`: the sun shafts washed out the title scene. They are fainter now.
7. Low, `src/game/textures.ts:65`: plank seams drew dashed lines across the table. Their relief is softer.

Findings from the previous stage, still fixed:

1. High, `src/game/index.ts:50` (`REST_FROM`): the hook could end a day in under a minute. It waits until 307 s.
2. Medium, `src/game/visitors.ts:263` (`findHome`): the deer stood behind the brow of the hill. They come to the near
   meadow.
3. Medium, `src/game/index.ts` (`actions`): a new action shared the name Look with the kit. It is called Closer.
4. Medium, `src/game/overlay.ts:58` (`drawAims`): a lit aim row fell to 4.0:1 over a white sky. The light is softer.
5. Low, `src/game/ideas.ts:131` (`unsaid`): Bob repeated lines. Each set is heard through before any returns.
6. Low, `src/game/weather.ts:65`: the rainbow ended in a hard edge.

### Page head

`index.html` is a protected file. Its source is titled "Game" and has no description, favicon or share tags. The game's
title and those tags were written into the built `dist/index.html` after the build, with `dist/favicon.svg` and
`dist/og.jpg` (a picture of the title scene).
Running the build again removes them, and the publisher's own rebuild will not have them. `og:image` is a relative
address, which some sites will not follow; it needs the final address once that is known.

### Not checked

- **30 frames a second.** Only a software GPU was available, so the frame rate on a real laptop is not known. The counts
  above are what there is to judge by.
- Sound by ear. It was only measured.
- A physical phone or controller, a screen reader, native zoom, and looking with a captured mouse.
