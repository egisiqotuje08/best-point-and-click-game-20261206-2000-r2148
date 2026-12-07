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
    say(state, "Bram", "Evening, cat. The gull has my key — she trades in shine. That brass button of yours would do nicely.");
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
    say(state, "Bram", "Her pawprints end under the bench — oil's there. Or take the spare wick and burn brighter. Choose like you mean it.");
  } else if (name === "nook-button") {
    state.route = "button"; state.hasKey = true; state.doorOpen = true; state.scene = "nook";
    state.inventory = ["lantern", "key"];
    state.bramHeard = { "route-button": true }; bramReact(state, "route-button");
    state.catX = 620; state.catY = 560; state.stride = 1;
    say(state, "Bram", "Her medal glints in the drawer — oil's beside it. Or take the spare wick and burn brighter. Choose like you mean it.");
  } else if (name === "end-button") {
    state.route = "button"; state.hasKey = true; state.coursePlotted = true;
    state.tideRead = true; state.reefMarked = true; state.lampLit = true;
    state.ending = "safe"; state.scene = "end"; state.lampChoice = "wick";
    say(state, "Bram", "Her medal flashes in the beam — the reef is marked twice over. Safe water, cat.");
  } else if (name === "lamp") {
    state.route = "fish"; state.hasKey = true; state.doorOpen = true; state.scene = "lamp";
    state.inventory = ["lantern", "rag", "key", "oil"]; state.heldItem = "oil";
    state.sawShip = true; state.coursePlotted = true; state.tideRead = true; state.reefMarked = true;
    state.bramHeard = { telescope: true }; bramReact(state, "route-fish");
    state.catX = 660; state.catY = 560;
    say(state, "Bram", "Sighted, plotted, tide read, reef marked. Light her, cat.");
  } else if (name === "lamp-button") {
    state.route = "button"; state.hasKey = true; state.doorOpen = true; state.scene = "lamp";
    state.inventory = ["lantern", "rag", "key", "oil"]; state.heldItem = "oil";
    state.sawShip = true; state.coursePlotted = true; state.tideRead = true; state.reefMarked = true;
    state.catX = 700; state.catY = 560;
    say(state, "Bram", "Her medal glints on the reef. Light her, cat.");
  } else if (name === "end") {
    state.route = "fish"; state.hasKey = true; state.coursePlotted = true;
    state.tideRead = true; state.reefMarked = true; state.lampLit = true;
    state.ending = "safe"; state.scene = "end"; state.lampChoice = "oil";
    say(state, "Bram", "She escorts the beam, fishbone and all. Safe water, cat.");
  }
  if (state.dialogue) state.dialogue.t = 999;
  if (shotParam) state.frozen = true;
}
const shotParam = new URLSearchParams(location.search).get("shot");
if (shotParam) { setupShot(shotParam); const mm = { cover: [262, 300], nook: [800, 472], lamp: [880, 332], "lamp-button": [880, 332], "nook-button": [800, 472], "end-button": [640, 362], end: [640, 362] }[shotParam] || [838, 300]; mouseX = mm[0]; mouseY = mm[1]; }
else say(state, "Bram", bramGreeting(state));
canvas.addEventListener("mousemove", e => {
  const r = canvas.getBoundingClientRect();
  mouseX = (e.clientX - r.left) * (1280 / r.width); mouseY = (e.clientY - r.top) * (720 / r.height);
});
canvas.addEventListener("click", e => {
  const r = canvas.getBoundingClientRect();
  const mx = (e.clientX - r.left) * (1280 / r.width), my = (e.clientY - r.top) * (720 / r.height);
  const h = hotspotsForScene(state).find(hs => Math.abs(mx - hs.x) < 110 && Math.abs(my - hs.y) < 46);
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
