# Rug Rodeo: the design as built

## Overview

Rug Rodeo is a 30 second browser game. You ride a living room rug like a rodeo bull across a
candle-lit ballroom while Someone, in a dressing gown and curlers, hauls on it. The one job is to stay
on. What changes is how many people, doormats and candles are against you. The look is a toy
theatre: fat simple shapes, woven and waxy surfaces, warm wood, and strong red and green light.

Two layers share the screen, and they have different owners:

- **The kit's screens** (title, pause, settings, controls, end) and its read-outs (meters, counters,
  touch buttons). Source: `src/platform/shell.css` and `src/platform/kit/kit.ts`. Protected: the game
  sets only a theme of three colours and the words.
- **The game** (`src/game`): the 3D scene, and an overlay drawn on `kit.hud.canvas`.

To install, preview and rebuild: `npm install`, `npm run dev`, `npm run build` (it writes `dist/`,
with relative asset addresses). See `README.md`.

### The acts

One mechanic, six turns. The list is `ACTS` in `src/game/tuning.ts`; `escalate` in `src/game/index.ts`
plays it. Each turn gets a big caption, a new objective line, a sound, a shake and a flare of the candles.

| At | Caption | What it does |
| --- | --- | --- |
| 0 s | STAY ON! | Someone pulls alone. The first six seconds are gentler. |
| 6 s | SOMEONE ELSE JOINS! | A second puller drops from the ceiling (`crew.ts`). |
| 11 s | THE RUG GREW! | The rug, its horns and its bucking swell, and it snorts (`growth`, `rug.ts`). |
| 16 s | EVERYONE JOINS! | Five more pullers. Candles may now go over three in a row, all to one side. |
| 21 s | DOORMAT STAMPEDE! | Doormats gallop down both sides (`mats.ts`). Faster, bigger rug, moons thick and close. |
| 26 s | ALSO A CANDLE! | A candle joins the pullers. Then 3, 2, 1. |

The game's name is in the ballroom twice: on banners overhead, one always ahead (`sign.ts`), and woven
into the back edge of the rug, nearest the camera (`rugPattern` in `textures.ts`).

## Colors

The game's theme, in `gameDefinition.theme` (`src/game/index.ts`):

| Token | Value | Job |
| --- | --- | --- |
| `accent` | `#ffc53d` | Meter fill, the dot beside the tagline |
| `ink` | `#fff4d6` | Read-outs over the scene |
| `surface` | `#2a1030` | Behind the kit's menus |

The overlay (`src/game/overlay.ts`) uses four constants, always as a fill with an `INK` outline, so
that it reads over any part of the scene. Ratios are computed from the two values:

| Constant | Value | Job | Against `INK` |
| --- | --- | --- | --- |
| `CREAM` | `#fff4d6` | Plain shouts, key caps, the stick | 15.8:1 |
| `GOLD` | `#ffc53d` | Points, and "lean this way" | 10.9:1 |
| `HOT` | `#ff5138` | Pulls, falls, and "lean now or fall" | 5.3:1 |
| `INK` | `#2a1030` | Outlines, and letters on key caps | |

Hits are answered in light as well as motion: `blaze` in `index.ts` lights one lamp over the rider (orange
for a pull, mint for a dodged one, red for a knock, cream or gold for a moon) and makes every candle
leap. The fog and the dark beyond it warm from plum to red as the round goes on.

The kit's read-outs are pale letters over a moving picture, so the picture is darkened behind them: `Bands` in
`src/game/shade.ts` shades the top and bottom edges, as deep as `kit.hud.layout()` says the pieces stand in.

In the scene, colour separates things by job. Royal blue is only the rug. Pink is only Someone.
Orange check is only the rider. Saturated red and green are the candles, which are the hazard. Pale
yellow paper is for points. Coir brown is the doormats, which never touch you. The room is plum, honey wood and brass, so none of these is lost in it.

## Typography

- One family, Rubik, which travels inside `src/platform/shell.css`; the fallback is the system sans.
- The kit sets the sizes of its screens. The overlay uses weight 800 for everything.
- The overlay has two display sizes, which scale with the free room: captions at 104 units and shouts
  at 68 (`Overlay.words`). Words too long for the view go on to two lines when that lets the letters be
  bigger, and are otherwise made smaller. They are never cut.
- The seconds counter is always two digits, so it does not jump as it counts down.
- Copy is short and plain. The opponent is always "Someone", with a capital: it is their name.

## Layout

Nothing in the overlay has a fixed place. Every frame it reads `kit.hud.layout()` and works inside
`free`, less a margin of 20 (wide) or 12 (phone). Three rows, which never meet:

1. Top: one caption or shout at a time. A caption holds the row until it has had time to be read; the
   score and sound of whatever happened meanwhile are not held back.
2. Middle: the lean arrow, beside the rider, or straight ahead for a forward lean.
3. Bottom: the hop sign.

Points and small noises are not on the overlay. They jump out of whatever made them, in the ballroom itself
(`pops.ts`): points beside the rider, `FLUMP!`, `SKRRT!` and `GIDDYUP!` low beside the back of the rug, and what
Someone shouts on the side they are about to pull to. Older ones move up out of the way and go.

The camera adapts by the shape of the view, not by device (`follow` in `src/game/index.ts`). As the
view goes from wide to upright it moves back and up, its field of view goes from 58 to 72 degrees, and
it keeps closer to the rug. As the rug grows the camera backs off and rises, so that the pullers show past
it; they stand in a wedge for the same reason (`beside` in `crew.ts`). On the title and end screens it frames the characters where the kit's card
is not: to the right of it on a wide view, further right on a phone on its side, below it on an upright phone.
When the view changes size, `resize` puts the camera straight where the new shape wants it, paused or not: no
ease, so no frame is left cropped for the old shape. The render targets and the overlay follow on the next frame.

On the title the camera looks back down the ballroom, so the hall, candles and moons are slid four bays behind
the rug (`BACK` in `index.ts`). In play, banners swing up against the ceiling and missed moons are whisked up, so
that neither crosses a caption or hides the rug.

## Elevation & Depth

The overlay is flat: an outline, never a shadow or a panel. Key caps have a solid lower edge. In the
scene, depth comes from one shadow-casting key light, four candle lights that are handed along the
row, plum fog from 30 to 82 metres, and a light bloom on flames. At low quality there are no shadows and no
bloom: soft patches stand in for the shadows (`Patches` in `shade.ts`), the fog closes at 52 metres and nothing is
drawn past 54. `suit` in `index.ts` follows the setting as it changes.

## Motion and sound

Everything bounces. Candles and moons bob, pullers and rider squash and stretch, candles land with a squash, and
Someone swings well out to the side they are about to pull to, which is the warning. Each event has a motion, a
sound and words:

| Event | Words | Sound (`sound.ts`) |
| --- | --- | --- |
| Lean the other way | SKRRT! (not every time) | `skid` |
| Lean forward | GIDDYUP! | `giddy`, tongue clicks and a whip |
| Hop, and land | YEEHAW!, FLUMP! | `hop`, `land` |
| A pull coming, then pulling | MINE!, GIMME! and others, then HEAVE! | `windup`, `pull` |
| Pull hopped, candle hopped | NICE TRY!, OVER EASY! and points | `dodge`, `over` |
| Moon, streak | points, MOON HOG! and up | `moon`, `gold` |
| Nearly off, and back | WHOA!, STILL ON! | `teeter`, `save` |
| Edge of the floor | BOING! | `edge`, a spring |
| Candle going, landing, hit | TIMBER! or DOMINOES!, BONK! | `creak`, `thud`, `crash` |
| Fall, win | AAAAAH!, GOOD RUG!, then the rank | `fall` and `splat`, `win` and poppers |

Under it all: a barn dance that speeds up and climbs in key with each act, with the pullers shouting in time once
everyone has joined; the rug dragging on the boards; and a low room tone with the candles spitting. The band drops
back for the loudest noises, and a limiter holds the top. Reduced motion stops the shake, the lamp flashes, the
camera roll, the slam of captions and the bobbing of candles and moons.

## Shapes

Everything is a capsule, sphere, cylinder or cone with a generated relief: weave for cloth, mottling
for wax, skin, plaster and paper (`src/game/textures.ts`). No sharp boxes on the characters.

## Components

| Part | Source | Notes |
| --- | --- | --- |
| Shout | `Overlay.shout` | `cream`, `gold` or `hot`. Lasts 1.1 seconds. For what just happened. |
| Caption | `Overlay.caption` | Bigger, longer, and not talked over. For an act, a fall, a countdown and the rank. |
| Points and noises | `Pops.show` in `src/game/pops.ts` | In the world. Points are gold and grow with the streak, noises `CREAM`, Someone's shouts `HOT`, all outlined in `INK`. |
| Edge shading | `Bands` in `src/game/shade.ts` | Part of the picture, not the overlay. |
| Objective and rank notices | `kit.hud.objective`, `kit.hud.say` | The objective always starts "Stay on". A new rank is announced as it is reached. |
| Puller | `CAST` in `src/game/crew.ts` | One row each: when they join, colours, width, height. |
| Lean arrow | `Overlay.arrow` | Gold before a pull, red when tipping past the point of safety. The direction carries the meaning, not the colour. |
| Key cap and stick | `Overlay.keycap`, `Overlay.stick` | Shown with the arrow for the first 12 seconds; matches the device in use. |
| Hop sign | `Overlay.draw` | Only when a fallen candle is less than 0.62 seconds ahead. |
| Materials | `coat` in `src/game/make.ts` | Every lit surface goes through it. |
| Ranks | `RANKS` in `src/game/tuning.ts` | Seven, Carpet Burn to Rug Whisperer. The score alone decides, so more points are never a worse name. Finishing is worth 1,000. |

Focus rings, key handling, dialogs and touch targets are the kit's.

## Do's and Don'ts

- Do place anything new on the overlay from `kit.hud.layout()`, in one of the three rows.
- Do keep the rug the only royal blue thing in the room.
- Do add a new absurdity as an act with a caption of a few words, not as a new thing to do.
- Don't add a panel, a second typeface or running text during play: a round is 30 seconds.
- Don't add shake, camera roll or flashing without checking `kit.reducedMotion`.

## Validation

Stage 3 of 3. Test scripts were scaffolding and are not in the repository. The browser was headless Chromium with
software drawing, which takes seconds a frame, so most runs stepped the game's clock by hand: every step of play
ran, and only chosen frames were drawn.

**Commands.** `npm run build`: source check clean over 21 files, build succeeds. `npx tsc --noEmit`: no errors.

**Whole rounds**

- Overlay, every second frame of a 30 second round and its end, at 1280x720, 390x844 and 844x390: no ink on any of
  the kit's pieces, none at the edge of the view, nothing left on the end screen, progress never fell. A pass at
  320x568 before the last changes to sound and captions was clean too. For the first three a scratch build held the
  rider on the rug.
- Turning a phone 16 times through a round, a win and the end screen: the camera was in its new place on the first
  frame after each turn, and the overlay stayed clear of the kit. A turn while paused was drawn for the new shape.
- The export: two rounds, one after the other, with and without reduced motion: each ended on its end screen and
  Play again worked. No console errors and no outside requests. An earlier build did the same on the real clock.
- Lean both ways and hop, from keys, dragging the mouse, the touch stick and button, and a controller. Touch and
  controller input were simulated events. Fixed: a jump in the mouse's movement as the browser captures it threw
  the rider to one side at the start (`index.ts`, `step`). Steering with a captured mouse could not be confirmed:
  the headless browser does not report its movement properly.
- Frames were looked at for the title, every act, a win, a fall and both end screens at 1280x720, 390x844 and
  844x390, and for low quality, reduced motion and a turn while paused.

**Sound.** All 28 effects and the music at three points of the round were rendered offline and measured: each makes
a signal, and the music has no gap. Fixed: most effects were quieter than the music (`sound.ts`). Nobody listened.

**Balance**, 400 simulated rounds for each kind of player, on the game's own `ride.ts` and `course.ts`:

| Player | Middle round | Stayed on | Middle score |
| --- | --- | --- | --- |
| Does nothing | 4.9 s (longest 12.1 s) | 0% | 67 |
| Slow and clumsy | 12.9 s | 2% | 426 |
| New | 20.7 s | 6% | 896 |
| Decent | 27.9 s | 38% | 2,700 |
| Quick and greedy | 30 s | 80% | 5,650 |

The top rank, at 7,000, went to 28% of the last kind. These are programs, and stand-ins for other programs than
stage 2 used, so the two tables do not compare. They are not people.

**Speed.** About 166,000 triangles and 362 draw calls in the stampede at high quality, 89,000 and 188 at low. The
frame rate on a real graphics card was not measured; the kit draws fewer pixels if it stays low.

**Better Interface review.**

| Domain | Status | Findings |
| --- | --- | --- |
| Accessibility | Checked | Arrow direction, key letters and the side Someone runs to carry meaning without colour. Motion stops as listed above. Captions are on a canvas, which a screen reader cannot read; rank changes go through the kit's status line. No screen reader was used. |
| Layout | Checked | Fixed: the view took time to re-frame after a turn (`index.ts`, `resize`); banners crossed captions on a phone (`sign.ts`); missed moons covered the rider (`moons.ts`); the title card hid the rider on a phone on its side (`index.ts`, `follow`); the title looked out of the open end of the hall (`hall.ts`). |
| Writing | Checked | Briefing says what is happening, what to do and how long. Captions are five words or fewer. |
| Typography | Checked | Long captions break in two on narrow views. Two-digit clock. |
| Colors | Checked | Fixed: read-outs were hard to read over pale walls (`shade.ts`). Overlay ratios are in the table above; the read-outs over the moving picture were judged by eye. |
| UI | Checked | Fixed: streak points piled up over the rider (`pops.ts`, `index.ts`). |

**Design probe (`taste@1`)**, on the export at 320, 390 and 1440 wide, with 3D drawing switched off so that its
screenshots could finish: 14 of 16 checks passed. The two that failed are in protected files that this work may
not change:

- `share`: `index.html` has no favicon, description, `og:title` or `og:image`. The kit does set the page title to
  the game's name as it starts.
- `chrome`: the kit's card has both a border and a shadow (`src/platform/shell.css`).

**Not checked.** Frame rate on a real graphics card, physical phones and controllers, Safari and Firefox, real
players, and how it sounds to a listener.
