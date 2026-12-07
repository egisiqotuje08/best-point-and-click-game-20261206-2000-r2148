// scene.js — one entry point that paints whichever scene the state is in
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
  ctx.fillStyle = "rgba(8,12,28,0.85)"; ctx.fillRect(14, 14, 430, 40);
  ctx.fillStyle = "#ffe9a8"; ctx.font = "bold 22px sans-serif"; ctx.textAlign = "left";
  ctx.fillText("Lighthouse Cat", 28, 42);
}
