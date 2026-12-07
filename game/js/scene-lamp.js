// scene-lamp.js — the lamp room, physically different per key route
"use strict";
function prismLens(ctx, x, y, lit) {
  ctx.fillStyle = "#2b3350"; ctx.fillRect(x - 46, y + 60, 92, 16);
  const g = ctx.createRadialGradient(x, y, 6, x, y, 62);
  g.addColorStop(0, lit ? "#fff3c4" : "#7d8fb5"); g.addColorStop(1, lit ? "#f2c14e" : "#3a4668");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 58, 0, 7); ctx.fill();
  ctx.strokeStyle = "#c9a227"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, 58, 0, 7); ctx.stroke();
  ctx.strokeStyle = "rgba(34,48,79,0.5)"; ctx.lineWidth = 2;
  [-34, 0, 34].forEach(dx => { ctx.beginPath(); ctx.moveTo(x + dx, y - 50); ctx.lineTo(x + dx, y + 50); ctx.stroke(); });
  if (lit) lightPool(ctx, x, y, 190, "rgba(255,214,106,0.5)");
}
function seaChart(ctx, state, x, y) {
  ctx.fillStyle = "#e8e2d2"; ctx.fillRect(x, y, 300, 190);
  ctx.strokeStyle = "#8a6d14"; ctx.lineWidth = 3; ctx.strokeRect(x, y, 300, 190);
  ctx.fillStyle = "#b8d0e8"; ctx.fillRect(x + 10, y + 10, 280, 170);
  ctx.fillStyle = "#d9c9a0"; ctx.beginPath(); ctx.moveTo(x + 10, y + 130); ctx.lineTo(x + 120, y + 90); ctx.lineTo(x + 190, y + 180); ctx.lineTo(x + 10, y + 180); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "#3a6ea8"; ctx.lineWidth = 2.4;
  [0, 1, 2].forEach(i => { ctx.beginPath(); ctx.moveTo(x + 200 + i * 26, y + 40); ctx.lineTo(x + 214 + i * 26, y + 52); ctx.lineTo(x + 200 + i * 26, y + 64); ctx.stroke(); });
  ctx.fillStyle = "#22304f"; ctx.font = "bold 17px sans-serif"; ctx.textAlign = "left"; ctx.fillText("tide →", x + 196, y + 30);
  if (state.tideRead) {
    ctx.fillStyle = "rgba(255,243,196,0.9)";
    for (let i = 0; i < 9; i++) { const sx = x + 40 + i * 28, sy = y + 120 - Math.sin(i / 2.2) * 26; ctx.beginPath(); ctx.arc(sx, sy, 3.4, 0, 7); ctx.fill(); }
  }
  if (state.reefMarked) {
    ctx.strokeStyle = "#c0392b"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(x + 216, y + 108); ctx.lineTo(x + 244, y + 136); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 244, y + 108); ctx.lineTo(x + 216, y + 136); ctx.stroke();
    ctx.strokeStyle = "rgba(192,57,43,0.6)"; ctx.lineWidth = 2; ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.moveTo(x + 230, y + 104); ctx.lineTo(x + 258, y + 40); ctx.stroke(); ctx.setLineDash([]);
    drawCatConstellation(ctx, x + 262, y + 30, 0.32);
  }
  if (state.coursePlotted) {
    ctx.strokeStyle = "#c0392b"; ctx.lineWidth = 4; ctx.setLineDash([9, 6]);
    ctx.beginPath(); ctx.moveTo(x + 24, y + 160); ctx.quadraticCurveTo(x + 130, y + 60, x + 278, y + 84); ctx.stroke(); ctx.setLineDash([]);
  }
  ctx.fillStyle = "#22304f"; ctx.beginPath(); ctx.arc(x + 24, y + 160, 5, 0, 7); ctx.fill();
  ctx.fillStyle = "#c0392b"; ctx.beginPath(); ctx.moveTo(x + 278, y + 74); ctx.lineTo(x + 290, y + 84); ctx.lineTo(x + 278, y + 94); ctx.closePath(); ctx.fill();
  if (state.route === "fish") {
    ctx.strokeStyle = "#e8e2d2"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x + 60, y + 46); ctx.lineTo(x + 96, y + 52); ctx.stroke();
    [-6, 0, 6].forEach(dy => { ctx.beginPath(); ctx.moveTo(x + 78, y + 49); ctx.lineTo(x + 86, y + 49 + dy); ctx.stroke(); });
    ctx.fillStyle = "#22304f"; ctx.font = "bold 16px sans-serif"; ctx.fillText("fishbone weight", x + 44, y + 34);
  }
}
function telescope(ctx, state, x, y) {
  ctx.strokeStyle = "#c9a227"; ctx.lineWidth = 7; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 66, y - 34); ctx.stroke();
  ctx.strokeStyle = "#2b3350"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 16, y + 60); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 20, y + 60); ctx.stroke();
  if (state.sawShip) {
    ctx.strokeStyle = "rgba(255,220,140,0.75)"; ctx.setLineDash([6, 6]); ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(x + 66, y - 34); ctx.lineTo(1050, 330); ctx.stroke(); ctx.setLineDash([]);
  }
}
function windowWithBram(ctx, state, x, y) {
  ctx.fillStyle = "#16264d"; ctx.fillRect(x, y, 210, 170);
  ctx.strokeStyle = "#4a2c18"; ctx.lineWidth = 5; ctx.strokeRect(x, y, 210, 170);
  ctx.beginPath(); ctx.moveTo(x + 105, y); ctx.lineTo(x + 105, y + 170); ctx.stroke();
  drawCatConstellation(ctx, x + 60, y + 52, 0.5);
  ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.rect(0, 0, 210, 170); ctx.clip();
  ctx.fillStyle = "#0e2148"; ctx.fillRect(0, 118, 210, 52);
  ctx.fillStyle = "#2b3350"; ctx.fillRect(138, 92, 34, 14);
  ctx.fillStyle = "#ffd76a"; ctx.fillRect(148, 82, 6, 10);
  ctx.restore();
  if (state.route === "button") {
    drawGull(ctx, x + 150, y + 132, 1.25, { wearsButton: true });
    ctx.fillStyle = "#ffe9a8"; ctx.font = "bold 17px sans-serif"; ctx.textAlign = "center"; ctx.fillText("her button medal", x + 150, y + 158);
    ctx.fillStyle = "#fff3c4"; ctx.beginPath(); ctx.arc(x + 158, y + 112, 3.4, 0, 7); ctx.fill();
    ctx.strokeStyle = "rgba(255,243,196,0.8)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x + 158, y + 112); ctx.lineTo(x + 176, y + 94); ctx.stroke();
  }
  drawBram(ctx, x - 44, y + 176, 1.05, { routeTag: bramHintForRoute(state), raisesLantern: state.bramRaisesLantern });
}
function routeFloorMarks(ctx, state) {
  if (state.route === "fish") {
    ctx.fillStyle = "rgba(160,200,255,0.55)";
    for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(300 + i * 78, 578 - (i % 2) * 12, 9, 5.4, 0.3, 0, 7); ctx.fill(); }
    ctx.fillStyle = "#ffe9a8"; ctx.font = "bold 18px sans-serif"; ctx.textAlign = "left";
    ctx.fillText("wet pawprints — the fed gull came through", 300, 548);
  } else if (state.route === "button") {
    ctx.fillStyle = "#c9a227"; ctx.beginPath(); ctx.arc(1086, 300, 7, 0, 7); ctx.fill();
    ctx.fillStyle = "#ffe9a8"; ctx.font = "bold 18px sans-serif"; ctx.textAlign = "left";
    ctx.fillText("her medal glints on the reef", 900, 548);
    ctx.strokeStyle = "rgba(255,243,196,0.75)"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(1086, 300); ctx.lineTo(1010, 540); ctx.stroke();
  }
}
function paintLampRoomScene(ctx, state) {
  stoneSpeckle(ctx, 0, 0, 1280, 720, "#4a4258", 21);
  woodGrain(ctx, 0, 560, 1280, 160, "#5d3a20", 7);
  ctx.fillStyle = "#7a2e3a"; ctx.fillRect(420, 576, 420, 96);
  ctx.strokeStyle = "#c9a227"; ctx.lineWidth = 3; ctx.strokeRect(420, 576, 420, 96);
  windowWithBram(ctx, state, 1010, 120);
  prismLens(ctx, 700, 300, state.lampLit);
  seaChart(ctx, state, 330, 380);
  telescope(ctx, state, 880, 360);
  drawKeeperNotes(ctx, state, 60, 120);
  ctx.fillStyle = "#e8e2d2"; ctx.fillRect(120, 420, 150, 12);
  ctx.fillStyle = "#8a5a2b"; ctx.fillRect(136, 392, 20, 28); ctx.fillRect(176, 388, 24, 32); ctx.fillStyle = "#3a6ea8"; ctx.fillRect(216, 394, 18, 26);
  brushStrokes(ctx, 0, 0, 1280, 560, ["#6a5f80", "#3a3248", "#8a7fa0", "#a89ec0"], 300, 61, 40);
  dustMotes(ctx, 1280, 560, 97); ditherOverlay(ctx, 1280, 720, 101);
  brushStrokes(ctx, 0, 560, 1280, 160, ["#8a5a30", "#3a2412"], 90, 67, 56);
  routeFloorMarks(ctx, state);
  drawNori(ctx, state.catX, state.catY, 2.05, { stride: state.stride || 0 });
  if (state.heldItem === "oil") drawItemIcon(ctx, "oil", state.catX + 52, state.catY - 52);
  paintVignette(ctx, 1280, 720);
}
