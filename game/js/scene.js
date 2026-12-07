// scene.js — architecture map: main.js owns input+loop; hotspots.js maps clicks to verbs;
// puzzles.js owns state transitions (routes, deductions, endings); npc-memory.js owns Bram's
// reactions to those transitions; scene-*.js only paint state; dialogue/inventory/keeper-notes
// only render state. Flow: harbor -> nook (route choice) -> lamp (sight/plot/deduce) -> end.
"use strict";
// r18: the frame belongs to the cat and the light; the words wait at the bottom. (mine)
function drawScene(ctx, state) {
  if (state.scene === "nook") paintNookScene(ctx, state);
  else if (state.scene === "lamp") paintLampRoomScene(ctx, state);
  else if (state.scene === "end") paintEndingScene(ctx, state);
  else paintHarborScene(ctx, state);
  drawHotspotDots(ctx, state, state.hoverId);
  drawVerbBar(ctx, state, state.hoverId);
  drawInventoryStrip(ctx, state);
  drawDialogue(ctx, state);
}
