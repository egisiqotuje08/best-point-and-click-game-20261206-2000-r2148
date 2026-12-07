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
  valueMottle(ctx, x, y - 110, 190, 110, ["#9c6a38", "#4a2c18", "#c98a4a"], 30, 443);
  // roof: shingled, sagging ridge, moss — not a flat triangle
  ctx.fillStyle = "#4a2c18";
  ctx.beginPath(); ctx.moveTo(x - 14, y - 110); ctx.quadraticCurveTo(x + 50, y - 150, x + 95, y - 166); ctx.quadraticCurveTo(x + 150, y - 148, x + 204, y - 110); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.moveTo(x - 14, y - 110); ctx.quadraticCurveTo(x + 50, y - 150, x + 95, y - 166); ctx.quadraticCurveTo(x + 150, y - 148, x + 204, y - 110); ctx.closePath(); ctx.clip();
  valueMottle(ctx, x - 14, y - 168, 218, 58, ["#6e4526", "#2e1a0c", "#8a5a30"], 26, 449);
  ctx.strokeStyle = "rgba(20,10,4,0.55)"; ctx.lineWidth = 1.8;
  for (let r = 0; r < 4; r++) { const ry = y - 156 + r * 12; ctx.beginPath(); ctx.moveTo(x - 6, ry + 8); ctx.quadraticCurveTo(x + 95, ry - 6, x + 196, ry + 8); ctx.stroke(); }
  ctx.strokeStyle = "rgba(255,214,150,0.3)";
  for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.moveTo(x + 12 + i * 28, y - 138 + (i % 2) * 5); ctx.lineTo(x + 24 + i * 28, y - 130 + (i % 2) * 5); ctx.stroke(); }
  ctx.restore();
  ctx.fillStyle = "rgba(90,140,90,0.4)"; ctx.beginPath(); ctx.ellipse(x + 40, y - 122, 16, 5, 0.2, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + 150, y - 120, 12, 4.4, -0.2, 0, 7); ctx.fill();
  const winG = ctx.createRadialGradient(x + 44, y - 68, 4, x + 44, y - 67, 30); winG.addColorStop(0, "#fff3c4"); winG.addColorStop(1, "#e8a83a");
  ctx.fillStyle = winG; ctx.fillRect(x + 26, y - 84, 36, 34);
  ctx.fillStyle = "rgba(120,64,16,0.35)"; ctx.fillRect(x + 26, y - 56, 36, 6);
  ctx.strokeStyle = "#4a2c18"; ctx.lineWidth = 3; ctx.strokeRect(x + 26, y - 84, 36, 34);
  ctx.beginPath(); ctx.moveTo(x + 44, y - 84); ctx.lineTo(x + 44, y - 50); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 26, y - 67); ctx.lineTo(x + 62, y - 67); ctx.stroke();
  const doorG = ctx.createLinearGradient(x + 118, 0, x + 158, 0); doorG.addColorStop(0, "#2e1a0c"); doorG.addColorStop(0.6, "#4a2c18"); doorG.addColorStop(1, "#241408");
  ctx.fillStyle = doorG; ctx.fillRect(x + 118, y - 78, 40, 78);
  ctx.strokeStyle = "rgba(200,150,90,0.35)"; ctx.lineWidth = 1.4;
  [128, 138, 148].forEach(dx => { ctx.beginPath(); ctx.moveTo(x + dx - 118 + 118, y - 76); ctx.lineTo(x + dx - 118 + 118, y - 2); ctx.stroke(); });
  ctx.fillStyle = "#c9a227"; ctx.beginPath(); ctx.arc(x + 150, y - 40, 3.4, 0, 7); ctx.fill();
  lightPool(ctx, x + 44, y - 66, 60, "rgba(255,214,106,0.35)");
  drawSignalFlags(ctx, x + 60, y - 150, false);
  ctx.fillStyle = "#c9a227"; ctx.beginPath(); ctx.arc(x + 150, y - 4, 6, 0, 7); ctx.fill();
  ctx.fillStyle = "rgba(255,244,200,0.8)"; ctx.beginPath(); ctx.arc(x + 148, y - 6, 2, 0, 7); ctx.fill();
}
function harborProps(ctx) {
  // barrel: bulged staves, iron hoops, modeled light
  const barrelG = ctx.createLinearGradient(560, 0, 594, 0); barrelG.addColorStop(0, "#4a2c18"); barrelG.addColorStop(0.45, "#8a5a30"); barrelG.addColorStop(1, "#3a2412");
  ctx.fillStyle = barrelG;
  ctx.beginPath(); ctx.moveTo(563, 520); ctx.quadraticCurveTo(557, 542, 563, 564); ctx.lineTo(591, 564); ctx.quadraticCurveTo(597, 542, 591, 520); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(20,10,4,0.5)"; ctx.lineWidth = 1.4;
  [570, 577, 584].forEach(sx => { ctx.beginPath(); ctx.moveTo(sx, 521); ctx.quadraticCurveTo(sx - 2, 542, sx, 563); ctx.stroke(); });
  ctx.strokeStyle = "#2b2b33"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(561, 530); ctx.quadraticCurveTo(577, 534, 593, 530); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(561, 554); ctx.quadraticCurveTo(577, 558, 593, 554); ctx.stroke();
  ctx.fillStyle = "rgba(255,214,150,0.3)"; ctx.beginPath(); ctx.ellipse(574, 524, 9, 2.6, 0, 0, 7); ctx.fill();
  // crate: planked, corner-nailed, value-varied
  woodGrain(ctx, 606, 534, 44, 30, "#7a4a2b", 457);
  ctx.strokeStyle = "#3a2412"; ctx.lineWidth = 2.4; ctx.strokeRect(606, 534, 44, 30);
  ctx.beginPath(); ctx.moveTo(606, 534); ctx.lineTo(650, 564); ctx.stroke();
  ctx.fillStyle = "#2b2b33"; [[610, 538], [646, 538], [610, 560], [646, 560]].forEach(np => { ctx.beginPath(); ctx.arc(np[0], np[1], 1.8, 0, 7); ctx.fill(); });
  // rope coil: twisted strands
  ctx.strokeStyle = "#d8cfb8"; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.arc(700, 556, 16, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.arc(700, 556, 9.5, 0, 7); ctx.stroke();
  ctx.strokeStyle = "rgba(120,100,60,0.6)"; ctx.lineWidth = 1.3;
  for (let i = 0; i < 8; i++) { const a = i * 0.785; ctx.beginPath(); ctx.moveTo(700 + Math.cos(a) * 12.5, 556 + Math.sin(a) * 12.5); ctx.lineTo(700 + Math.cos(a + 0.4) * 16, 556 + Math.sin(a + 0.4) * 16); ctx.stroke(); }
  ctx.fillStyle = "#22304f"; ctx.fillRect(120, 500, 8, 70); ctx.fillRect(760, 500, 8, 70);
  ctx.fillStyle = "rgba(255,214,150,0.25)"; ctx.fillRect(125, 500, 2, 70); ctx.fillRect(765, 500, 2, 70);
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
  // distant sailboat silhouette: mid-depth layer between shore and dock
  ctx.fillStyle = "rgba(10,16,36,0.9)";
  ctx.beginPath(); ctx.moveTo(196, 506); ctx.lineTo(262, 506); ctx.lineTo(250, 518); ctx.lineTo(206, 518); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "rgba(216,207,184,0.85)";
  ctx.beginPath(); ctx.moveTo(228, 504); ctx.lineTo(228, 462); ctx.lineTo(252, 504); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(224, 504); ctx.lineTo(224, 470); ctx.lineTo(206, 504); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#ffd76a"; ctx.beginPath(); ctx.arc(228, 458, 3, 0, 7); ctx.fill();
  ctx.strokeStyle = "rgba(160,200,255,0.5)"; ctx.lineWidth = 1.6;
  [14, 24, 36].forEach(r => { ctx.beginPath(); ctx.ellipse(228, 522, r, r * 0.26, 0, 0, 7); ctx.stroke(); });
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
  drawGull(ctx, 838, 362, 1.95, { holdsKey: !state.hasKey, wearsButton: state.route === "button" });
  brassKeyOnDock(ctx, state);
  drawBram(ctx, 300, 560, 1.98, { routeTag: bramRemembers(state), raisesLantern: state.bramRaisesLantern });
  drawNori(ctx, state.catX, state.catY, 2.5, { stride: state.stride || 0, holdsFish: state.arrivalFish });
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
  valueMottle(ctx, 0, 0, 1280, 430, ["#3a5a9e", "#16264d", "#5a7ec2"], 90, 461);
  valueMottle(ctx, 0, 540, 1280, 180, ["#8a5a30", "#2e1a0c", "#c98a4a"], 70, 463);
  brushStrokes(ctx, 0, 0, 1280, 430, ["#3a5a9e", "#5a7ec2", "#22346b", "#7fa8d8"], 340, 51, 44);
  brushStrokes(ctx, 0, 430, 1280, 150, ["#2c5a9e", "#7fa8d8", "#16305e"], 120, 53, 60);
  brushStrokes(ctx, 0, 540, 1280, 180, ["#8a5a30", "#3a2412", "#c98a4a", "#e0aa6a"], 320, 57, 40);
  dustMotes(ctx, 1280, 560, 83); ditherOverlay(ctx, 1280, 720, 89);
  atmosphericWash(ctx, 1280, 720, 1026, 230);
  fogBand(ctx, 1280, 396, 60, 0.16);
  distantShore(ctx, 1280, 436);
  foregroundPosts(ctx, 1280, 720);
  paintVignette(ctx, 1280, 720);
}
