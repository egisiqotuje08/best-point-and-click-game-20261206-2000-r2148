// inventory.js — icon-only slots in the bottom band; a brass ring marks the held object
"use strict";
function drawInventoryStrip(ctx, state) {
  const y = 662;
  paperPanel(ctx, 14, y, 212, 48, 421);
  for (let i = 0; i < 4; i++) {
    const ix = 22 + i * 50, iy = y + 6;
    ctx.fillStyle = "rgba(43,33,16,0.10)"; ctx.beginPath(); ctx.roundRect(ix, iy, 42, 36, 7); ctx.fill();
    ctx.strokeStyle = "rgba(138,109,20,0.45)"; ctx.lineWidth = 1.2; ctx.stroke();
    const item = state.inventory[i];
    if (!item) continue;
    ctx.save(); ctx.translate(ix + 21, iy + 18); ctx.scale(1.55, 1.55); ctx.translate(-(ix + 21), -(iy + 18));
    drawItemIcon(ctx, item, ix + 21, iy + 18);
    ctx.restore();
    if (state.heldItem === item) {
      ctx.strokeStyle = "#c98f1c"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(ix - 1.5, iy - 1.5, 45, 39, 8); ctx.stroke();
      ctx.strokeStyle = "rgba(255,244,200,0.85)"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.roundRect(ix + 1.5, iy + 1.5, 39, 33, 6); ctx.stroke();
    }
  }
}
function drawItemIcon(ctx, item, x, y) {
  ctx.save(); ctx.translate(x, y);
  if (item === "lantern") { ctx.fillStyle = "#f2c14e"; ctx.fillRect(-5, -8, 10, 13); ctx.fillStyle = "#ffe9a8"; ctx.fillRect(-2, -5, 4, 7); }
  else if (item === "rag") { ctx.fillStyle = "#d8cfb8"; ctx.beginPath(); ctx.moveTo(-9, 4); ctx.quadraticCurveTo(0, -8, 9, 4); ctx.closePath(); ctx.fill(); }
  else if (item === "fish") { ctx.fillStyle = "#cfd8e6"; ctx.beginPath(); ctx.ellipse(0, 0, 11, 4.5, 0, 0, 7); ctx.fill(); }
  else if (item === "button") { ctx.fillStyle = "#c9a227"; ctx.beginPath(); ctx.arc(0, 0, 6, 0, 7); ctx.fill(); }
  else if (item === "key") { ctx.strokeStyle = "#c9a227"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(-4, 0, 3.6, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-1, 0); ctx.lineTo(9, 0); ctx.stroke(); }
  else if (item === "oil") { ctx.fillStyle = "#8a5a2b"; ctx.fillRect(-4, -7, 8, 13); ctx.fillStyle = "#f2c14e"; ctx.fillRect(-1.5, -9.5, 3, 3); }
  else if (item === "wick") { ctx.strokeStyle = "#d8cfb8"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(-3, 1, 5, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(-3, 1, 2.4, 0, 7); ctx.stroke(); ctx.strokeStyle = "#8a6d14"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(3, -6); ctx.lineTo(9, 3); ctx.stroke(); ctx.fillStyle = "#f6c84e"; ctx.beginPath(); ctx.arc(9.5, 3.5, 1.6, 0, 7); ctx.fill(); }
  ctx.restore();
}
function heldVerbFor(state, hotspotVerb) {
  if (state.heldItem === "wick" && hotspotVerb === "Light the Lamp") return state.pawShadowTrimmed ? "Light the Lamp" : "Trim by Paw-Shadow";
  if (state.heldItem === "oil" && hotspotVerb === "Use Lamp") return "Light the Lamp";
  if (state.heldItem === "fish" && hotspotVerb === "Talk to Gull") return "Feed the Gull";
  if (state.heldItem === "button" && hotspotVerb === "Talk to Gull") return "Trade the Button";
  return hotspotVerb;
}
