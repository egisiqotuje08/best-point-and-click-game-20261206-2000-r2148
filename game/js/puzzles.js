// puzzles.js — game state and the two story-deduced key routes plus lamp chain
"use strict";
const ITEM_NAMES = { lantern: "Lantern", rag: "Rag", fish: "Silver Fish", button: "Brass Button", key: "Brass Key", oil: "Oil Can", wick: "Spare Wick" };
function createGameState() {
  return {
    scene: "harbor", route: null, hasKey: false, doorOpen: false,
    readLogbook: false, sawShip: false, coursePlotted: false, lampLit: false,
    tideRead: false, reefMarked: false, bramHeard: {}, inventory: ["lantern", "rag"], lampChoice: null, hasOil: false,
    seenPawClue: false, pawShadowTrimmed: false,
    dialogue: null, ending: null, catX: 430, catY: 560, target: null, verb: null
  };
}
function beamStateFor(state) {
  if (!state.lampChoice) return "dark";
  if (state.lampChoice === "oil") return "steady";
  return state.pawShadowTrimmed ? "flicker-trimmed" : "flicker";
}
function say(state, speaker, line) { state.dialogue = { speaker, line, t: 0 }; return line; }
function readLogbook(state) {
  state.readLogbook = true;
  bramReact(state, "logbook");
  return say(state, "Logbook", "Keeper's hand: 'The gull trades in shine. Feed her, or trade her — she keeps the brass key either way.'");
}
function lookInBucket(state) {
  bramReact(state, "bucket");
  if (!state.inventory.includes("fish")) state.inventory.push("fish");
  return say(state, "Nori", "A silver fish, still bright. The gull trades in shine — a fish is shine you can eat.");
}
function feedGullForKey(state) {
  if (!state.inventory.includes("fish")) return say(state, "Nori", "Empty paws. The bucket by the bench smells of fish.");
  state.route = "fish"; state.hasKey = true;
  state.inventory = state.inventory.filter(i => i !== "fish"); state.inventory.push("key");
  bramReact(state, "route-fish");
  return say(state, "Bram", "You fed her, not traded. She'll escort the beam tonight — watch the lamp room floor, she leaves her mark.");
}
function tradeButtonForKey(state) {
  if (!state.inventory.includes("button")) return say(state, "Nori", "No shine to trade. My brass button is on the cottage step.");
  state.route = "button"; state.hasKey = true;
  state.inventory = state.inventory.filter(i => i !== "button"); state.inventory.push("key");
  bramReact(state, "route-button");
  return say(state, "Bram", "Traded, not fed. She wears your button like a medal — and guards the beam instead of escorting it.");
}
function takeButton(state) {
  if (!state.inventory.includes("button")) state.inventory.push("button");
  return say(state, "Nori", "My brass button. Shine enough for a gull who trades in shine.");
}
function openLampDoor(state) {
  if (!state.hasKey) return say(state, "Nori", "Locked. The gull on the post has the brass key — the logbook knows her price.");
  state.doorOpen = true; state.scene = "nook"; state.seenPawClue = true;
  return say(state, "Bram", state.route === "fish" ? "Through my nook first, cat — mind the wet pawprints, your fed gull has already been through. The oil's under the bench where her trail ends." : "Through my nook first, cat — your traded gull's medal glints in my drawer. The oil's beside it.");
}
function takeOilCan(state) {
  if (state.lampChoice) return say(state, "Bram", "You chose the " + state.lampChoice + ", cat. The lamp remembers choices too.");
  state.lampChoice = "oil"; state.hasOil = true; state.heldItem = "oil";
  if (!state.inventory.includes("oil")) state.inventory.push("oil");
  bramReact(state, "choice-oil");
  return say(state, "Bram", "Oil it is — steady and sure. The wick stays in its drawer; no second thoughts now.");
}
function takeSpareWick(state) {
  if (state.lampChoice) return say(state, "Bram", "You chose the " + state.lampChoice + ", cat. The lamp remembers choices too.");
  state.lampChoice = "wick"; state.hasOil = true; state.heldItem = "wick";
  if (!state.inventory.includes("wick")) state.inventory.push("wick");
  bramReact(state, "choice-wick");
  return say(state, "Bram", "The spare wick — she'll burn brighter and shorter. Bold, cat. No second thoughts now.");
}
function trimWickByPawShadow(state) {
  if (state.lampChoice !== "wick") return say(state, "Nori", "No wick to trim — the oil burns steady as poured.");
  if (!state.seenPawClue) return say(state, "Nori", "The paw-shadow means nothing yet. Bram's nook chart knew this shape.");
  state.pawShadowTrimmed = true;
  bramReact(state, "choice-wick");
  return say(state, "Nori", "Paw points down, shadow falls true — trimmed. She'll burn bright and hold.");
}
function enterLampRoom(state) {
  state.scene = "lamp";
  return say(state, "Bram", state.lampChoice === "wick" ? "Wick trimmed bright. Now sight her, plot her, and light her bold." : "Oil in hand. Now sight her, plot her, and light her steady.");
}
function lookThroughTelescope(state) {
  state.sawShip = true; bramReact(state, "telescope");
  if (state.route === "button") return say(state, "Nori", "A ship, low on the water. And a glint off the reef — her button medal catches the moon exactly where the rocks are.");
  return say(state, "Nori", "A ship, low on the water, steering for the dark. The chart will tell her where the safe water runs.");
}
function plotShipsCourse(state) {
  if (!state.sawShip) return say(state, "Nori", "Plot for whom? The telescope first — see the ship, then draw her road.");
  state.coursePlotted = true;
  if (state.route === "fish") return say(state, "Nori", "The fishbone holds the chart flat. Course drawn — and her pawprints end right at the safe channel.");
  return say(state, "Nori", "Course drawn around the glinting reef. Her medal marked the rocks better than ink.");
}
function readTideChart(state) {
  state.tideRead = true;
  return say(state, "Nori", "Tide arrows + a waning moon: the deep channel sparkles tonight. The ship can ride it in.");
}
function markReefFromStars(state) {
  state.reefMarked = true;
  return say(state, "Nori", "The cat constellation's paw points down at the reef. X marks it — no ship will kiss those rocks.");
}
function lightTheLamp(state) {
  if (!state.coursePlotted) return say(state, "Bram", "Light her blind and she'll steer by hope. Sight the ship, plot her course — then light.");
  state.lampLit = true;
  const safe = state.tideRead && state.reefMarked && state.hasOil;
  state.ending = safe ? "safe" : "near-miss";
  state.scene = "end";
  return say(state, "Bram", state.route === "fish" ? "She escorts the beam, fishbone and all. Safe water, cat." : "Her medal flashes in the beam — the reef is marked twice over. Safe water, cat.");
}
