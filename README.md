# Lighthouse Cat

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/egisiqotuje08/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/egisiqotuje08/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A complete point and click game: Nori the cat must light the lighthouse before a dark ship reaches the reef. The keeper's gull holds the brass key and trades in shine — feed her a silver fish or trade her a brass button. The route you choose changes the lamp room itself: a fed gull leaves wet pawprints and a fishbone chart-weight and escorts the beam; a traded gull wears your button as a medal, glints off the reef, and guards the beam. Bram the keeper remembers your route and reacts to what you do along the way. Two optional deductions — reading the tide chart and marking the reef from the cat constellation's paw — decide whether the ship rides the sparkling safe channel home or scrapes past the rocks.

Architecture: `main.js` owns input and the loop; `hotspots.js` maps clicks to verbs; `puzzles.js` owns every state transition (key routes, oil/wick choice, deductions, endings); `npc-memory.js` owns Bram's reactions to those transitions; the `scene-*.js` files only paint state; `dialogue.js`, `inventory.js`, and `keeper-notes.js` only render state. Scene flow: harbor → nook (route choice) → lamp room (sight, plot, deduce) → ending.

Play: open `game/index.html` in a desktop browser. Click a brass dot or its verb in the bottom bar to walk there and use it on arrival; double-click to run; Space uses the queued hotspot. Hovering a prop lights its verb in the bar. The oil burns steady; the spare wick flickers bright — trim it by the paw-shadow you saw in the nook and it holds.

Run the handover program: `MAKEFUN_OUTPUT_DIR=out node main.ts` writes `out/dossier.json`.
