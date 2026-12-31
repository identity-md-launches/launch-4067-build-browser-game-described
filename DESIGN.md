# Rug Rodeo: the design as built

## Overview

Rug Rodeo is a 30 second browser game. You ride a living room rug like a rodeo bull across a
candle-lit ballroom while Someone, in a dressing gown and curlers, hauls on it. The look is a toy
theatre: fat simple shapes, woven and waxy surfaces, warm wood, and strong red and green light.

Two layers share the screen, and they have different owners:

- **The kit's screens** (title, pause, settings, controls, end) and its read-outs (meters, counters,
  touch buttons). Source: `src/platform/shell.css` and `src/platform/kit/kit.ts`. Protected: the game
  sets only a theme of three colours and the words.
- **The game** (`src/game`): the 3D scene, and an overlay drawn on `kit.hud.canvas`.

To install, preview and rebuild: `npm install`, `npm run dev`, `npm run build` (it writes `dist/`,
with relative asset addresses). See `README.md`.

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

In the scene, colour separates things by job. Royal blue is only the rug. Pink is only Someone.
Orange check is only the rider. Saturated red and green are the candles, which are the hazard. Pale
yellow paper is for points. The room is plum, honey wood and brass, so none of these is lost in it.

## Typography

- One family, Rubik, which travels inside `src/platform/shell.css`; the fallback is the system sans.
- The kit sets the sizes of its screens. The overlay uses weight 800 for everything.
- The overlay has one display size, 46 units, which scales with the free room and never goes under 20
  pixels. A shout too long for the view is made smaller, not cut (`Overlay.draw`).
- The seconds counter is always two digits, so it does not jump as it counts down.
- Copy is short and plain. The opponent is always "Someone", with a capital: it is their name.

## Layout

Nothing in the overlay has a fixed place. Every frame it reads `kit.hud.layout()` and works inside
`free`, less a margin of 20 (wide) or 12 (phone). Three rows, which never meet:

1. Top: one shout at a time. A new one replaces the last.
2. Middle: the lean arrow, beside the rider, or straight ahead for a forward lean.
3. Bottom: the hop sign.

The camera adapts by the shape of the view, not by device (`follow` in `src/game/index.ts`). As the
view goes from wide to upright it moves back and up, its field of view goes from 58 to 72 degrees, and
it keeps closer to the rug. On the title and end screens it frames the characters where the kit's card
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
| Shout | `Overlay.shout` | `cream`, `gold` or `hot`. Lasts 1.1 seconds. |
| Lean arrow | `Overlay.arrow` | Gold before a pull, red when tipping past the point of safety. The direction carries the meaning, not the colour. |
| Key cap and stick | `Overlay.keycap`, `Overlay.stick` | Shown with the arrow for the first 12 seconds; matches the device in use. |
| Hop sign | `Overlay.draw` | Only when a fallen candle is less than 0.62 seconds ahead. |
| Materials | `coat` in `src/game/make.ts` | Every lit surface goes through it. |
| Ranks | `RANKS` in `src/game/tuning.ts` | Carpet Burn to Rug Whisperer. The top one needs a finished round. |

Focus rings, key handling, dialogs and touch targets are the kit's.

## Do's and Don'ts

- Do place anything new on the overlay from `kit.hud.layout()`, in one of the three rows.
- Do keep the rug the only royal blue thing in the room.
- Don't add a panel, a second typeface or running text during play: a round is 30 seconds.
- Don't add shake, camera roll or flashing without checking `kit.reducedMotion`.

## Validation

Checked on the production export, in headless Chromium with software rendering, served from a
subfolder. Test scripts were scaffolding and are not in the repository.

**Commands.** `npm run build`: source check clean over 16 files, build succeeds. `npx tsc --noEmit`: no
errors.

**Play.** Frames were stepped by hand at 60 a second unless "real clock" is said.

- Nobody at the controls: lost every one of 9 rounds in the browser, in 4.5 to 9.1 seconds. In 2,000
  simulated rounds the longest was 9.8 seconds.
- Lean works from D, the right arrow, a mouse, the touch stick and a controller stick; hop works from
  the controller's A button. Touch, mouse and controller input were simulated events.
- Pause holds the round, quitting to the title clears it, and Play starts afresh.
- Progress never falls. A won round ends at 31.7 seconds, which includes the bow. Won and lost rounds
  reach the right end screens.
- Real clock, real clicks and taps: in play under one second after Play, no console errors, no failed
  or outside requests. Drawing was switched off for this one, to run at speed.
- The overlay at 1280x720, 390x844, 320x568, 740x360 and 667x260: no pixel on any of the kit's
  pieces, none at the edge of the view, and nothing left on the end screen.

**Better Interface review.**

| Domain | Status | Findings |
| --- | --- | --- |
| Accessibility | Checked | Arrow direction and key letters carry meaning without colour. Shake, roll, flicker and pulsing stop under reduced motion (read in source, not viewed). No screen reader was used, and shouts are drawn on a canvas, which one cannot read. |
| Layout | Checked | Fixed: the card hid the characters on the title and end screens (`index.ts`, `follow`); arrows sat at the far edges of a wide view (`overlay.ts`, `draw`); candles stood in front of the closing shot (`candles.ts`, `draw`). |
| Writing | Checked | One name for the opponent throughout. End reasons say what happened. |
| Typography | Checked | Two-digit clock. Long shouts shrink to fit. |
| Colors | Checked | Fixed: the scene was overexposed and the characters washed out (`index.ts`, lights). Overlay pairs are in the table above. Kit read-outs over the moving scene were not measured. |
| UI | Checked | Fixed: the forward arrow covered Someone (`overlay.ts`, `draw`). |

**Design probe (`taste@1`).** It timed out on the export itself, which software rendering draws too
slowly to photograph. Run on a copy with most drawing skipped, 14 of 16 checks passed at 320, 390 and
1440 wide. The two that failed are in protected files that this work may not change:

- `share`: `index.html` has no favicon, description, `og:title` or `og:image`. The kit does set the
  page title to the game's name as it starts.
- `chrome`: the kit's card has both a border and a shadow (`src/platform/shell.css`).

**Not checked.** Frame rate on a real graphics card, physical phones and controllers, Safari and
Firefox, and how it sounds to a listener (only that there is a signal).
