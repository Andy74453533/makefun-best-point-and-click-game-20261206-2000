[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Andy74453533/makefun-best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/Andy74453533/makefun-best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

# Wren & the Clockwork Attic

A tiny original point-and-click tale built for the [make.fun best point and click game bounty](https://make.fun/bounty/best-point-and-click-game-20261206-2000).

Wren, a clockmaker's apprentice, climbs to the attic one quiet evening to find her
grandfather's music box silent. The gear is missing, the winding key lies on the
workbench, and Momo the cat — who has slept on the windowsill for nine winters and
remembers every tick in the house — knows exactly what each of them is for.

Click the hotspots to look, take, and talk: open the drawer for the wind-up gear,
take the brass key, fit the gear into the music box, then wind it with the key and
wake the song. Momo's lines change as the story moves — she remembers what you did.

## Play

Open `game/index.html` in a desktop browser (or serve `game/` with any static
server). No network request, no build step, no library — plain HTML, CSS and ES
modules, all art drawn inline as SVG.

- **Hotspots:** Brass Key, Drawer, Music Box, Momo the Cat, Grandfather Clock —
  each glows, and the cursor says what a click will do.
- **Satchel:** two slots. Click an object to select it, then click where to use it
  (keys `1`/`2` select, `Esc` puts it away).
- **Win:** gear in the box, key wound — the attic sings again.

## Screenshots

Real renders of the game in a browser, staged through `?shot=`:

| File | Scene |
| --- | --- |
| `screenshots/1-cover.jpg` | The attic, key and gear in the satchel, Wren ready to wind the box |
| `screenshots/2-talk.jpg` | Momo remembers what the key is for |
| `screenshots/3-gear.jpg` | The drawer gives up its wind-up gear |
| `screenshots/4-win.jpg` | The music box sings, the attic remembers its song |

## Layout

- `game/index.html` — the painted attic scene (inline SVG) and the dialogue/satchel shell
- `game/src/style.css` — the painted look, hotspot glow, dialogue and satchel
- `game/src/state.js` — the game state: satchel, flags, win
- `game/src/dialogue.js` — every line Wren, Momo and the attic can say
- `game/src/puzzle.js` — what a click does: taking, fitting, winding, winning
- `game/src/cursor.js` — the floating cursor label that says what answers back
- `game/src/shots.js` — staging the real game for screenshots (`?shot=`)
- `game/src/main.js` — boot and wiring
- `main.ts` — the hand-in program (Node 22): copies `game/` and `screenshots/` to
  `/output` and writes `dossier.json` with `vendor/makefun-game.ts`
