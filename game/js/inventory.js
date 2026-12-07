// inventory.js — the strip: two labelled objects always visible, held item drives the verb
"use strict";
function drawInventoryStrip(ctx, state) {
  const y = 660;
  paperPanel(ctx, 14, y, 372, 52, 421);
  ctx.fillStyle = "#3a2c10"; ctx.font = "bold 18px sans-serif"; ctx.textAlign = "left";
  ctx.fillText("Inventory", 26, y + 22);
  state.inventory.slice(0, 4).forEach((item, i) => {
    const ix = 18 + i * 88;
    const held = state.heldItem === item;
    const chipG = ctx.createLinearGradient(ix, y + 28, ix, y + 48);
    if (held) { chipG.addColorStop(0, "#f6c84e"); chipG.addColorStop(1, "#c98f1c"); } else { chipG.addColorStop(0, "#4a5a80"); chipG.addColorStop(1, "#2b3a63"); }
    ctx.fillStyle = chipG; ctx.beginPath(); ctx.roundRect(ix, y + 28, 84, 20, 6); ctx.fill();
    ctx.strokeStyle = held ? "#8a6d14" : "rgba(20,28,52,0.6)"; ctx.lineWidth = 1.3; ctx.stroke();
    ctx.fillStyle = held ? "#22304f" : "#f4ecd2";
    ctx.font = "bold 11.5px sans-serif"; ctx.textAlign = "center";
    ctx.fillText(ITEM_NAMES[item] || item, ix + 47, y + 43);
    drawItemIcon(ctx, item, ix + 11, y + 38);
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
