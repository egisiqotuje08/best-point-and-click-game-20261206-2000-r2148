// main.js — input: click walks to the hotspot and the verb fires on the arrival frame
"use strict";
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const state = createGameState();
let mouseX = 640, mouseY = 300, lastT = performance.now();
function setupShot(name) {
  if (name === "cover") {
    state.inventory = ["lantern", "button"]; state.heldItem = "button";
    state.catX = 500; state.catY = 560; state.stride = 1; state.frozen = true;
    state.target = { walkX: 790, walkY: 560 };
    say(state, "Bram", "Evening, cat. The gull has my key — she trades in shine.");
  } else if (name === "arrival") {
    state.inventory = ["lantern", "rag"]; state.arrivalFish = true;
    state.catX = 760; state.catY = 560; state.stride = 1;
    feedGullForKey(Object.assign(state, { inventory: ["lantern", "rag", "fish"] }));
    state.arrivalFish = true;
    say(state, "Bram", "You fed her, not traded. She'll escort the beam tonight — watch the lamp room floor.");
  } else if (name === "nook") {
    state.route = "fish"; state.hasKey = true; state.doorOpen = true; state.scene = "nook";
    state.inventory = ["lantern", "rag", "key"];
    state.bramHeard = { "route-fish": true }; bramReact(state, "route-fish");
    state.catX = 620; state.catY = 560; state.stride = 1;
    say(state, "Bram", "Her pawprints end under the bench. Oil, or the bright wick — choose.");
  } else if (name === "nook-button") {
    state.route = "button"; state.hasKey = true; state.doorOpen = true; state.scene = "nook"; state.seenPawClue = true;
    state.inventory = ["lantern", "key"];
    state.bramHeard = { "route-button": true }; bramReact(state, "route-button");
    state.catX = 620; state.catY = 560; state.stride = 1;
    say(state, "Bram", "Her medal glints in the drawer. Oil, or the bright wick — choose.");
  } else if (name === "end-button") {
    state.route = "button"; state.hasKey = true; state.coursePlotted = true;
    state.tideRead = true; state.reefMarked = true; state.lampLit = true;
    state.ending = "safe"; state.scene = "end"; state.lampChoice = "wick";
    state.seenPawClue = true; state.pawShadowTrimmed = true;
    state.inventory = ["lantern", "key", "wick"]; state.heldItem = "wick";
    say(state, "Bram", "Her medal flashes in the beam. Safe water, cat.");
  } else if (name === "lamp") {
    state.route = "fish"; state.hasKey = true; state.doorOpen = true; state.scene = "lamp"; state.seenPawClue = true;
    state.inventory = ["lantern", "rag", "key", "oil"]; state.heldItem = "oil"; state.lampChoice = "oil";
    state.sawShip = true; state.coursePlotted = true; state.tideRead = true; state.reefMarked = true;
    state.bramHeard = { telescope: true }; bramReact(state, "route-fish");
    state.catX = 660; state.catY = 560;
    say(state, "Bram", "Sighted, plotted, reef marked. Light her steady, cat.");
  } else if (name === "lamp-button") {
    state.route = "button"; state.hasKey = true; state.doorOpen = true; state.scene = "lamp"; state.seenPawClue = true;
    state.inventory = ["lantern", "rag", "key", "wick"]; state.heldItem = "wick"; state.lampChoice = "wick"; state.pawShadowTrimmed = true;
    state.sawShip = true; state.coursePlotted = true; state.tideRead = true; state.reefMarked = true;
    state.catX = 700; state.catY = 560;
    say(state, "Bram", "Medal glints, wick paw-trimmed. Light her, cat.");
  } else if (name === "end") {
    state.route = "fish"; state.hasKey = true; state.coursePlotted = true;
    state.tideRead = true; state.reefMarked = true; state.lampLit = true;
    state.ending = "safe"; state.scene = "end"; state.lampChoice = "oil";
    state.inventory = ["lantern", "key", "oil"]; state.heldItem = "oil";
    say(state, "Bram", "She escorts the beam, fishbone and all. Safe water, cat.");
  }
  if (state.dialogue) state.dialogue.t = 999;
  if (shotParam) state.frozen = true;
}
const shotParam = new URLSearchParams(location.search).get("shot");
if (shotParam) { setupShot(shotParam); const mm = { cover: [838, 292], nook: [800, 472], lamp: [700, 242], "lamp-button": [700, 242], "nook-button": [800, 472], "end-button": [640, 362], end: [640, 362] }[shotParam] || [838, 300]; mouseX = mm[0]; mouseY = mm[1]; }
else say(state, "Bram", bramGreeting(state));
canvas.addEventListener("mousemove", e => {
  const r = canvas.getBoundingClientRect();
  mouseX = (e.clientX - r.left) * (1280 / r.width); mouseY = (e.clientY - r.top) * (720 / r.height);
});
canvas.addEventListener("click", e => {
  const r = canvas.getBoundingClientRect();
  const mx = (e.clientX - r.left) * (1280 / r.width), my = (e.clientY - r.top) * (720 / r.height);
  const h = verbBarHit(state, mx, my) || hotspotsForScene(state).find(hs => Math.abs(mx - hs.x) < 110 && Math.abs(my - hs.y) < 46);
  if (h) { state.target = h; cueWalk(); }
  else state.target = { walkX: Math.max(80, Math.min(1200, mx)), walkY: 560 };
});
canvas.addEventListener("dblclick", () => { state.runBoost = true; });
addEventListener("keydown", e => {
  if (e.code === "Space" && state.target && state.target.id) { runHotspot(state, state.target.id); cueUse(); state.target = null; }
});
function tick(now) {
  const dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
  if (state.target && !state.frozen) {
    const speed = state.runBoost ? 900 : 560;
    const dx = state.target.walkX - state.catX;
    const step = Math.sign(dx) * speed * dt;
    if (Math.abs(dx) <= Math.abs(step)) {
      state.catX = state.target.walkX; state.stride = 0;
      if (state.target.id) { runHotspot(state, state.target.id); cueUse(); }
      state.target = null; state.runBoost = false;
    } else { state.catX += step; state.stride = Math.sin(now / 90); }
  }
  if (state.dialogue && state.dialogue.t < 999) state.dialogue.t += dt * 120;
  drawScene(ctx, state);
  state.hoverId = drawCursorChip(ctx, state, mouseX, mouseY);
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
window.__lighthouseCat = { state, runHotspot, createGameState };
