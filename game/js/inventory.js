// inventory.js — the strip: two labelled objects always visible, held item drives the verb
"use strict";
function drawInventoryStrip(ctx, state) {
  const y = 660;
  ctx.fillStyle = "rgba(8,12,28,0.85)"; ctx.fillRect(14, y, 372, 52);
  ctx.strokeStyle = "rgba(255,220,140,0.45)"; ctx.lineWidth = 2; ctx.strokeRect(14, y, 372, 52);
  ctx.fillStyle = "#ffe9a8"; ctx.font = "bold 18px sans-serif"; ctx.textAlign = "left";
  ctx.fillText("Inventory", 26, y + 22);
  state.inventory.slice(0, 4).forEach((item, i) => {
    const ix = 26 + i * 78;
    ctx.fillStyle = state.heldItem === item ? "#f2c14e" : "#2b3a63";
    ctx.fillRect(ix, y + 28, 66, 20);
    ctx.fillStyle = state.heldItem === item ? "#22304f" : "#f4ecd2";
    ctx.font = "bold 14px sans-serif"; ctx.textAlign = "center";
    ctx.fillText(ITEM_NAMES[item] || item, ix + 33, y + 43);
    drawItemIcon(ctx, item, ix + 33, y + 14);
  });
}
function drawItemIcon(ctx, item, x, y) {
  ctx.save(); ctx.translate(x, y);
  if (item === "lantern") { ctx.fillStyle = "#f2c14e"; ctx.fillRect(-5, -8, 10, 13); ctx.fillStyle = "#ffe9a8"; ctx.fillRect(-2, -5, 4, 7); }
  else if (item === "rag") { ctx.fillStyle = "#d8cfb8"; ctx.beginPath(); ctx.moveTo(-9, 4); ctx.quadraticCurveTo(0, -8, 9, 4); ctx.closePath(); ctx.fill(); }
  else if (item === "fish") { ctx.fillStyle = "#cfd8e6"; ctx.beginPath(); ctx.ellipse(0, 0, 11, 4.5, 0, 0, 7); ctx.fill(); }
  else if (item === "button") { ctx.fillStyle = "#c9a227"; ctx.beginPath(); ctx.arc(0, 0, 6, 0, 7); ctx.fill(); }
  else if (item === "key") { ctx.strokeStyle = "#c9a227"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(-4, 0, 3.6, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-1, 0); ctx.lineTo(9, 0); ctx.stroke(); }
  else if (item === "oil") { ctx.fillStyle = "#8a5a2b"; ctx.fillRect(-4, -7, 8, 13); }
  ctx.restore();
}
function heldVerbFor(state, hotspotVerb) {
  if (state.heldItem === "oil" && hotspotVerb === "Use Lamp") return "Light the Lamp";
  if (state.heldItem === "fish" && hotspotVerb === "Talk to Gull") return "Feed the Gull";
  if (state.heldItem === "button" && hotspotVerb === "Talk to Gull") return "Trade the Button";
  return hotspotVerb;
}
