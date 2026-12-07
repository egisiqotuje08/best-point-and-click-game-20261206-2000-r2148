// scene.js — architecture map: main.js owns input+loop; hotspots.js maps clicks to verbs;
// puzzles.js owns state transitions (routes, deductions, endings); npc-memory.js owns Bram's
// reactions to those transitions; scene-*.js only paint state; dialogue/inventory/keeper-notes
// only render state. Flow: harbor -> nook (route choice) -> lamp (sight/plot/deduce) -> end.
"use strict";
function drawScene(ctx, state) {
  if (state.scene === "nook") paintNookScene(ctx, state);
  else if (state.scene === "lamp") paintLampRoomScene(ctx, state);
  else if (state.scene === "end") paintEndingScene(ctx, state);
  else paintHarborScene(ctx, state);
  drawVerbPills(ctx, state, state.hoverId);
  drawInventoryStrip(ctx, state);
  drawDialogue(ctx, state);
  if (state.scene === "harbor") drawBramReaction(ctx, state, 14, 64);
  paperPanel(ctx, 14, 14, 430, 40, 431);
  ctx.fillStyle = "#3a2c10"; ctx.font = "bold 22px sans-serif"; ctx.textAlign = "left";
  ctx.fillText("Lighthouse Cat", 28, 42);
}
