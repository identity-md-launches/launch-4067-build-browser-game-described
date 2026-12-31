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

Points are not on the overlay. They jump out of the moon or the pull that earned them, in the ballroom
itself (`pops.ts`), and older ones move up out of the way.

The camera adapts by the shape of the view, not by device (`follow` in `src/game/index.ts`). As the
view goes from wide to upright it moves back and up, its field of view goes from 58 to 72 degrees, and
it keeps closer to the rug. As the rug grows the camera backs off and rises, so that the pullers show past
it; they stand in a wedge for the same reason (`beside` in `crew.ts`). On the title and end screens it frames the characters where the kit's card
is not: to the right of it on a wide view, below it on an upright phone.

## Elevation & Depth

The overlay is flat: an outline, never a shadow or a panel. Key caps have a solid lower edge. In the
scene, depth comes from one shadow-casting key light, four candle lights that are handed along the
row, plum fog from 30 to 82 metres, and a light bloom on flames (left out at low quality).

## Shapes

Everything is a capsule, sphere, cylinder or cone with a generated relief: weave for cloth, mottling
for wax, skin, plaster and paper (`src/game/textures.ts`). No sharp boxes on the characters.

## Components

| Part | Source | Notes |
| --- | --- | --- |
| Shout | `Overlay.shout` | `cream`, `gold` or `hot`. Lasts 1.1 seconds. For what just happened. |
| Caption | `Overlay.caption` | Bigger, longer, and not talked over. For an act, a fall, a countdown and the rank. |
| Points | `Pops.show` in `src/game/pops.ts` | In the world, gold on `INK`. Bigger with the streak. |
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

Stage 2 of 3. Test scripts were scaffolding and are not in the repository.

**Commands.** `npm run build`: source check clean over 20 files, build succeeds. `npx tsc --noEmit`: no
errors.

**Balance**, 400 simulated rounds for each kind of player, on the game's own `ride.ts` and `course.ts`:

| Player | Middle round | Stayed on | Middle score |
| --- | --- | --- | --- |
| Does nothing | 4.9 s (longest 10.7 s) | 0% | 61 |
| Slow and clumsy | 15.6 s | 0% | 769 |
| New, tries to hop | 24.3 s | 20% | 2,320 |
| Decent | 30 s | 51% | 3,250 |
| Quick and greedy | 30 s | 83% | 4,000 |

The top rank, at 6,500, went to 4% of the last kind. These are programs, not people.

**In a browser** (headless Chromium, software rendering):

- Production export, real clock, real clicks and taps, with drawing switched off so that software
  rendering did not set the pace, at 1280x720 and 390x844: in play under 0.3 seconds after
  Play, to a fall, an end screen with score and rank, and straight into a second round. No console errors,
  no outside requests, no sideways scroll.
- Lean from D, the left arrow, the touch stick and a controller stick; hop from Space, the touch button
  and the controller's A button. Touch and controller input were simulated events. Same under reduced
  motion.
- Overlay, 635 frames spread over a whole round and a fall at each of 390x844, 320x568 and 740x360: no
  ink on any of the kit's pieces, none at the edge of the view, nothing left on the end screen. Progress
  never fell. An earlier pass also covered 1280x720 and 667x300.
- Still frames were looked at for the title, each act, a win, a fall and both end screens, some wide and
  some upright. For these and the overlay check a scratch build held the rider on the rug.
- Late in a round, at the most crowded moment: about 177,000 triangles and 380 draw calls with shadows and
  bloom, against 120,000 and 300 at the start. The game's own work was about 0.5 ms a frame.

**Better Interface review.**

| Domain | Status | Findings |
| --- | --- | --- |
| Accessibility | Checked | Arrow direction and key letters carry meaning without colour. Shake, lamp flashes, tilt and the slam of captions stop under reduced motion (read in source). Rank changes go through the kit's status line; captions are on a canvas, which a screen reader cannot read. No screen reader was used. |
| Layout | Checked | Fixed: a caption landing touched the pause button for two frames on a phone (`overlay.ts`, `words`); the grown rug and the tower of moons hid the pullers (`crew.ts`, `rider.ts`, `index.ts` `follow`). |
| Writing | Checked | Captions are five words or fewer and say what happened. End reasons name who has the rug. |
| Typography | Checked | Long captions break in two on narrow views. Two-digit clock. |
| Colors | Checked | Fixed: the lamp over the rider washed out the floor (`index.ts`, `blaze`). Overlay pairs are in the table above. Kit read-outs over the moving scene were not measured. |
| UI | Checked | Fixed: points piled up on one another (`pops.ts`, `show`); a knock wiped out the caption of a new act (`overlay.ts`, `caption`). |

**Design probe (`taste@1`)**, on the export at 320, 390 and 1440 wide: 14 of 16 checks passed. The two that
failed are in protected files that this work may not change:

- `share`: `index.html` has no favicon, description, `og:title` or `og:image`. The kit does set the
  page title to the game's name as it starts.
- `chrome`: the kit's card has both a border and a shadow (`src/platform/shell.css`).

**Not checked.** Frame rate on a real graphics card, physical phones and controllers, Safari and
Firefox, real players, and how it sounds to a listener (only that there is a signal).
