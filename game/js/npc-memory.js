// npc-memory.js — Bram remembers the route and reacts to intermediate actions
"use strict";
const BRAM_REACTIONS = {
  "logbook": "Reading my logbook, cat? 'Trades in shine' — I wrote that after the winter she stole my spectacles.",
  "bucket": "That bucket's for the gull, mind. Fed gulls escort; hungry gulls negotiate.",
  "telescope": "You saw her too, then. Low and dark. Chart's on the table — sight first, plot second.",
  "route-fish": "Fed, not traded. She'll escort the beam — and leave wet pawprints all through my lamp room.",
  "route-button": "Traded, not fed. Medal on her chest now. She'll guard the beam and glint off the reef.",
  "choice-oil": "Oil, steady and sure. You chose like a keeper, cat.",
  "choice-wick": "The bright wick. You chose like a storm, cat."
};
function bramReact(state, event) {
  if (state.bramHeard[event]) return null;
  state.bramHeard[event] = true;
  state.bramReaction = BRAM_REACTIONS[event] || null;
  state.bramRaisesLantern = event === "telescope" || event === "route-fish" || event === "route-button";
  return state.bramReaction;
}
function bramRemembers(state) {
  if (state.route === "fish") return "fed the gull";
  if (state.route === "button") return "traded with the gull";
  return null;
}
function bramHintForRoute(state) {
  if (state.route === "fish") return "hint: her pawprints mark the safe channel";
  if (state.route === "button") return "hint: her medal glints on the reef";
  return "hint: sight, then plot";
}
function bramGreeting(state) {
  const mem = bramRemembers(state);
  if (mem) return "Back again, cat. You " + mem + " — the light remembers too.";
  return "Evening, cat. The lamp's dark and a ship's coming. The gull has my key, as usual.";
}
