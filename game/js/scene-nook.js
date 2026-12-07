// scene-nook.js — Bram's cottage nook: the fourth scene, route-sensitive oil puzzle
"use strict";
function nookProps(ctx, state) {
  ctx.fillStyle = "#3a2412"; ctx.fillRect(880, 300, 220, 14);
  ctx.fillStyle = "#8a5a2b"; ctx.fillRect(896, 262, 26, 38); ctx.fillStyle = "#3a6ea8"; ctx.fillRect(934, 268, 22, 32); ctx.fillStyle = "#7a2e3a"; ctx.fillRect(968, 258, 28, 42);
  ctx.fillStyle = "#e8e2d2"; ctx.fillRect(120, 180, 190, 140);
  ctx.strokeStyle = "#8a6d14"; ctx.lineWidth = 3; ctx.strokeRect(120, 180, 190, 140);
  ctx.fillStyle = "#16264d"; ctx.fillRect(130, 190, 170, 120);
  drawCatConstellation(ctx, 215, 242, 0.66);
  ctx.fillStyle = "rgba(255,233,168,0.9)";
  ctx.beginPath(); ctx.ellipse(215, 296, 11, 7, 0, 0, 7); ctx.fill();
  [[203, 286], [215, 283], [227, 286]].forEach(p => { ctx.beginPath(); ctx.ellipse(p[0], p[1], 4.4, 3.2, 0, 0, 7); ctx.fill(); });
  ctx.fillStyle = "#e8e2d2"; ctx.fillRect(380, 200, 170, 120);
  ctx.strokeStyle = "#8a6d14"; ctx.strokeRect(380, 200, 170, 120);
  ctx.strokeStyle = "#3a6ea8"; ctx.lineWidth = 3;
  [0, 1, 2].forEach(i => { ctx.beginPath(); ctx.moveTo(404 + i * 34, 252); ctx.lineTo(420 + i * 34, 266); ctx.lineTo(404 + i * 34, 280); ctx.stroke(); });
  ctx.fillStyle = "#f4ecd2"; ctx.beginPath(); ctx.arc(516, 226, 12, 0, 7); ctx.fill();
  if (state.tideRead) { ctx.fillStyle = "rgba(255,243,196,0.9)"; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(404 + i * 24, 292, 3, 0, 7); ctx.fill(); } }
  woodGrain(ctx, 640, 420, 260, 16, "#7a4a2b", 13);
  ctx.fillStyle = "#4a2c18"; ctx.fillRect(660, 436, 12, 60); ctx.fillRect(868, 436, 12, 60);
}
function routeOilPuzzle(ctx, state) {
  if (state.route === "fish") {
    ctx.fillStyle = "rgba(160,200,255,0.6)";
    for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(560 + i * 52, 540 - (i % 2) * 10, 10, 6, 0.3, 0, 7); ctx.fill(); }
    ctx.fillStyle = "#e8e2d2"; ctx.fillRect(772, 458, 56, 44);
    ctx.strokeStyle = "#8a5a2b"; ctx.lineWidth = 2.6; ctx.strokeRect(772, 458, 56, 44);
    ctx.save(); ctx.translate(800, 480); ctx.scale(1.9, 1.9); ctx.translate(-800, -480);
    drawItemIcon(ctx, "oil", 800, 480); ctx.restore();
  } else if (state.route === "button") {
    ctx.fillStyle = "#6b4423"; ctx.fillRect(720, 380, 180, 60);
    ctx.strokeStyle = "#3a2412"; ctx.lineWidth = 3; ctx.strokeRect(720, 380, 180, 60);
    ctx.fillStyle = "#c9a227"; ctx.beginPath(); ctx.arc(810, 410, 7, 0, 7); ctx.fill();
    ctx.fillStyle = "#fff3c4"; ctx.beginPath(); ctx.arc(820, 400, 4, 0, 7); ctx.fill();
    ctx.strokeStyle = "rgba(255,243,196,0.85)"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(820, 400); ctx.lineTo(850, 376); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(820, 400); ctx.lineTo(796, 380); ctx.stroke();
    ctx.save(); ctx.translate(862, 482); ctx.scale(1.9, 1.9); ctx.translate(-862, -482);
    drawItemIcon(ctx, "oil", 862, 482); ctx.restore();
  }
  ctx.fillStyle = "#4a2c18"; ctx.fillRect(282, 466, 76, 10);
  ctx.save(); ctx.translate(320, 452); ctx.scale(2.2, 2.2); ctx.translate(-320, -452);
  drawItemIcon(ctx, "wick", 320, 452); ctx.restore();
  lightPool(ctx, 320, 452, 46, "rgba(255,220,140,0.22)");
}
function paintNookScene(ctx, state) {
  woodGrain(ctx, 0, 0, 1280, 720, "#6e4526", 17);
  valueMottle(ctx, 0, 0, 1280, 560, ["#8a5a30", "#3a2412", "#b87a40"], 110, 467);
  ctx.fillStyle = "rgba(20,10,4,0.35)"; ctx.fillRect(0, 0, 1280, 120);
  woodGrain(ctx, 0, 560, 1280, 160, "#5d3a20", 19);
  // rug: woven border, diamond field, worn patches — not a flat slab
  const rugG = ctx.createLinearGradient(480, 580, 820, 660); rugG.addColorStop(0, "#8a3644"); rugG.addColorStop(1, "#5e1f2a");
  ctx.fillStyle = rugG; ctx.fillRect(480, 580, 340, 80);
  ctx.save(); ctx.beginPath(); ctx.rect(480, 580, 340, 80); ctx.clip();
  valueMottle(ctx, 480, 580, 340, 80, ["#a84a58", "#4a1620", "#c98a6a"], 36, 479);
  ctx.strokeStyle = "rgba(201,162,39,0.8)"; ctx.lineWidth = 1.8;
  for (let i = 0; i < 6; i++) { const dx = 530 + i * 48; ctx.beginPath(); ctx.moveTo(dx, 600); ctx.lineTo(dx + 16, 620); ctx.lineTo(dx, 640); ctx.lineTo(dx - 16, 620); ctx.closePath(); ctx.stroke(); }
  ctx.fillStyle = "rgba(255,220,170,0.18)"; ctx.beginPath(); ctx.ellipse(640, 622, 60, 12, 0, 0, 7); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = "#c9a227"; ctx.lineWidth = 3; ctx.strokeRect(480, 580, 340, 80);
  ctx.strokeStyle = "rgba(201,162,39,0.5)"; ctx.lineWidth = 1.4; ctx.strokeRect(490, 588, 320, 64);
  ctx.fillStyle = "#ffd76a"; ctx.fillRect(1050, 160, 130, 150);
  ctx.strokeStyle = "#4a2c18"; ctx.lineWidth = 5; ctx.strokeRect(1050, 160, 130, 150);
  ctx.beginPath(); ctx.moveTo(1115, 160); ctx.lineTo(1115, 310); ctx.stroke();
  lightPool(ctx, 1115, 235, 130, "rgba(255,214,106,0.35)");
  nookProps(ctx, state);
  routeOilPuzzle(ctx, state);
  drawKeeperNotes(ctx, state, 60, 380);
  drawBram(ctx, 470, 560, 1.95, { raisesLantern: state.bramRaisesLantern, holdsOilCan: state.lampChoice === "oil" });
  drawNori(ctx, state.catX, state.catY, 2.5, { stride: state.stride || 0, holdsWickTool: state.heldItem === "wick" });
  brushStrokes(ctx, 0, 0, 1280, 560, ["#8a5a30", "#4a2c18", "#b87a40", "#d89a58"], 280, 71, 40);
  dustMotes(ctx, 1280, 560, 103); ditherOverlay(ctx, 1280, 720, 107);
  atmosphericWash(ctx, 1280, 720, 1115, 235);
  paintVignette(ctx, 1280, 720);
}
