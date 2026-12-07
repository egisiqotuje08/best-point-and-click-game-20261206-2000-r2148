// scene-harbor.js — the painted harbor: constellation focal, dock, cottage, lighthouse door
"use strict";
function lanternPost(ctx, x, y) {
  ctx.fillStyle = "#2b3350"; ctx.fillRect(x - 3, y - 120, 6, 120);
  ctx.fillStyle = "#f2c14e"; ctx.fillRect(x - 9, y - 138, 18, 20);
  ctx.fillStyle = "#ffe9a8"; ctx.fillRect(x - 4, y - 133, 8, 10);
  lightPool(ctx, x, y - 128, 90, "rgba(255,205,100,0.4)");
  lightPool(ctx, x, y + 4, 70, "rgba(255,205,100,0.25)");
}
function cottage(ctx, x, y) {
  woodGrain(ctx, x, y - 110, 190, 110, "#7a4a2b", 5);
  ctx.fillStyle = "#4a2c18"; ctx.beginPath(); ctx.moveTo(x - 14, y - 110); ctx.lineTo(x + 95, y - 168); ctx.lineTo(x + 204, y - 110); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#ffd76a"; ctx.fillRect(x + 26, y - 84, 36, 34);
  ctx.strokeStyle = "#4a2c18"; ctx.lineWidth = 3; ctx.strokeRect(x + 26, y - 84, 36, 34);
  ctx.beginPath(); ctx.moveTo(x + 44, y - 84); ctx.lineTo(x + 44, y - 50); ctx.stroke();
  ctx.fillStyle = "#3a2412"; ctx.fillRect(x + 118, y - 78, 40, 78);
  lightPool(ctx, x + 44, y - 66, 60, "rgba(255,214,106,0.35)");
  drawSignalFlags(ctx, x + 60, y - 150, false);
  ctx.fillStyle = "#c9a227"; ctx.beginPath(); ctx.arc(x + 150, y - 4, 6, 0, 7); ctx.fill();
}
function harborProps(ctx) {
  ctx.fillStyle = "#6b4423"; ctx.fillRect(560, 520, 34, 44);
  ctx.strokeStyle = "#3a2412"; ctx.lineWidth = 2; ctx.strokeRect(560, 520, 34, 44);
  ctx.fillStyle = "#7a4a2b"; ctx.fillRect(606, 534, 44, 30);
  ctx.strokeStyle = "#d8cfb8"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(700, 556, 16, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.arc(700, 556, 9, 0, 7); ctx.stroke();
  ctx.fillStyle = "#22304f"; ctx.fillRect(120, 500, 8, 70); ctx.fillRect(760, 500, 8, 70);
}
function bucketAndBench(ctx, state) {
  ctx.fillStyle = "#5a6b8c"; ctx.beginPath(); ctx.moveTo(622, 528); ctx.lineTo(662, 528); ctx.lineTo(656, 562); ctx.lineTo(628, 562); ctx.closePath(); ctx.fill();
  if (!state.inventory.includes("fish") && state.route !== "fish") { ctx.fillStyle = "#cfd8e6"; ctx.beginPath(); ctx.ellipse(642, 526, 13, 5, 0.3, 0, 7); ctx.fill(); }
  woodGrain(ctx, 660, 540, 120, 10, "#7a4a2b", 11);
  ctx.fillStyle = "#4a2c18"; ctx.fillRect(670, 550, 8, 18); ctx.fillRect(762, 550, 8, 18);
  ctx.fillStyle = "#e8e2d2"; ctx.fillRect(690, 522, 44, 18);
  ctx.strokeStyle = "#8a6d14"; ctx.lineWidth = 2; ctx.strokeRect(690, 522, 44, 18);
  ctx.fillStyle = "#22304f"; ctx.font = "bold 15px sans-serif"; ctx.textAlign = "center"; ctx.fillText("LOG", 712, 536);
}
function brassKeyOnDock(ctx, state) {
  if (state.hasKey) return;
  ctx.strokeStyle = "#c9a227"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(838, 372, 7, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(844, 378); ctx.lineTo(856, 390); ctx.stroke();
}
function paintHarborScene(ctx, state) {
  paintNightSky(ctx, 1280, 430);
  drawCatConstellation(ctx, 640, 188, 1.72);
  ctx.fillStyle = "#16264d"; ctx.beginPath(); ctx.moveTo(0, 430); ctx.lineTo(240, 392); ctx.lineTo(430, 430); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#ffd76a"; [[80, 418], [150, 406], [300, 416]].forEach(p => ctx.fillRect(p[0], p[1], 4, 4));
  paintSea(ctx, 1280, 430, 150, 1085);
  woodGrain(ctx, 0, 540, 1280, 180, "#5d3a20", 3);
  ctx.strokeStyle = "rgba(20,10,4,0.5)"; ctx.lineWidth = 3;
  for (let x = 0; x < 1280; x += 90) { ctx.beginPath(); ctx.moveTo(x, 540); ctx.lineTo(x - 30, 720); ctx.stroke(); }
  drawLighthouse(ctx, 980, 560, state.lampLit);
  ctx.fillStyle = "#3a2412"; ctx.fillRect(1006, 470, 42, 90);
  ctx.fillStyle = "#f2c14e"; ctx.beginPath(); ctx.arc(1040, 518, 4, 0, 7); ctx.fill();
  cottage(ctx, 60, 560);
  lanternPost(ctx, 520, 560); lanternPost(ctx, 880, 560);
  lightCone(ctx, 520, 432, 128, 54); lightCone(ctx, 880, 432, 128, 54);
  castShadow(ctx, 300, 562, 120); castShadow(ctx, 838, 566, 70); castShadow(ctx, 1026, 562, 160);
  harborProps(ctx); bucketAndBench(ctx, state);
  ctx.fillStyle = "#2b3350"; ctx.fillRect(834, 360, 8, 90);
  drawGull(ctx, 838, 362, 1.7, { holdsKey: !state.hasKey, wearsButton: state.route === "button" });
  brassKeyOnDock(ctx, state);
  drawBram(ctx, 300, 560, 1.75, { routeTag: bramRemembers(state), raisesLantern: state.bramRaisesLantern });
  drawNori(ctx, state.catX, state.catY, 2.15, { stride: state.stride || 0, holdsFish: state.arrivalFish });
  if (state.arrivalFish) {
    ctx.strokeStyle = "rgba(255,220,140,0.8)"; ctx.setLineDash([6, 6]); ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(state.catX + 40, state.catY - 60); ctx.quadraticCurveTo(640, 380, 820, 340); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = "#cfd8e6"; ctx.beginPath(); ctx.ellipse(700, 368, 15, 6, -0.3, 0, 7); ctx.fill();
    ctx.strokeStyle = "#c9a227"; ctx.lineWidth = 3.4; ctx.beginPath(); ctx.arc(824, 420, 6, 0, 7); ctx.stroke();
    ctx.strokeStyle = "rgba(160,200,255,0.7)"; [18, 34, 50].forEach(r => { ctx.beginPath(); ctx.ellipse(824, 566, r, r * 0.3, 0, 0, 7); ctx.stroke(); });
  }
  if (state.target) {
    ctx.strokeStyle = "rgba(255,220,140,0.75)"; ctx.setLineDash([7, 7]); ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(state.catX, state.catY - 4); ctx.lineTo(state.target.walkX, state.target.walkY - 4); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = "rgba(246,234,210,0.5)";
    for (let i = 1; i <= 4; i++) { ctx.beginPath(); ctx.ellipse(state.catX - i * 26, state.catY + 4, 6, 3.4, 0, 0, 7); ctx.fill(); }
  }
  brushStrokes(ctx, 0, 0, 1280, 430, ["#3a5a9e", "#5a7ec2", "#22346b", "#7fa8d8"], 340, 51, 44);
  brushStrokes(ctx, 0, 430, 1280, 150, ["#2c5a9e", "#7fa8d8", "#16305e"], 120, 53, 60);
  brushStrokes(ctx, 0, 540, 1280, 180, ["#8a5a30", "#3a2412", "#c98a4a", "#e0aa6a"], 320, 57, 40);
  dustMotes(ctx, 1280, 560, 83); ditherOverlay(ctx, 1280, 720, 89);
  fogBand(ctx, 1280, 396, 60, 0.16);
  distantShore(ctx, 1280, 436);
  foregroundPosts(ctx, 1280, 720);
  paintVignette(ctx, 1280, 720);
}
