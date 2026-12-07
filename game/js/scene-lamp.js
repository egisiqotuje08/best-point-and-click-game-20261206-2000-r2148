// scene-lamp.js — the lamp room, physically different per key route
"use strict";
function prismLens(ctx, x, y, lit) {
  const baseG = ctx.createLinearGradient(x - 46, 0, x + 46, 0); baseG.addColorStop(0, "#1c2440"); baseG.addColorStop(0.5, "#3a4668"); baseG.addColorStop(1, "#141c33");
  ctx.fillStyle = baseG; ctx.fillRect(x - 46, y + 60, 92, 16);
  ctx.fillStyle = "#c9a227"; ctx.beginPath(); ctx.arc(x - 36, y + 68, 2.6, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(x + 36, y + 68, 2.6, 0, 7); ctx.fill();
  const g = ctx.createRadialGradient(x - 14, y - 16, 6, x, y, 68);
  g.addColorStop(0, lit ? "#fff8dc" : "#a8b8d4"); g.addColorStop(0.55, lit ? "#ffd76a" : "#7d8fb5"); g.addColorStop(1, lit ? "#d98f1c" : "#3a4668");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 64, 0, 7); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, 64, 0, 7); ctx.clip();
  valueMottle(ctx, x - 64, y - 64, 128, 128, lit ? ["#fff3c4", "#e8a83a"] : ["#c8d4ea", "#4a5a80"], 22, 487);
  ctx.strokeStyle = "rgba(34,48,79,0.45)"; ctx.lineWidth = 2;
  [-46, -23, 0, 23, 46].forEach(dx => { const hh = Math.sqrt(Math.max(0, 64 * 64 - dx * dx)) - 4; ctx.beginPath(); ctx.moveTo(x + dx, y - hh); ctx.lineTo(x + dx, y + hh); ctx.stroke(); });
  [-33, 0, 33].forEach(dy => { ctx.beginPath(); ctx.ellipse(x, y + dy, 60, 13, 0, 0, 7); ctx.stroke(); });
  ctx.fillStyle = "rgba(255,255,250,0.55)"; ctx.beginPath(); ctx.ellipse(x - 20, y - 26, 15, 8, -0.6, 0, 7); ctx.fill();
  ctx.fillStyle = "rgba(20,28,52,0.22)"; ctx.beginPath(); ctx.ellipse(x + 26, y + 30, 22, 12, -0.5, 0, 7); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = "#c9a227"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, 64, 0, 7); ctx.stroke();
  ctx.strokeStyle = "rgba(255,244,200,0.8)"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(x, y, 64, -2.4, -1.2); ctx.stroke();
  if (lit) { lightPool(ctx, x, y, 190, "rgba(255,214,106,0.5)"); lightCone(ctx, x, y + 40, 120, 70); }
}
function seaChart(ctx, state, x, y) {
  ctx.fillStyle = "#e8e2d2"; ctx.fillRect(x, y, 300, 190);
  ctx.strokeStyle = "#8a6d14"; ctx.lineWidth = 3; ctx.strokeRect(x, y, 300, 190);
  ctx.fillStyle = "#b8d0e8"; ctx.fillRect(x + 10, y + 10, 280, 170);
  ctx.fillStyle = "#d9c9a0"; ctx.beginPath(); ctx.moveTo(x + 10, y + 130); ctx.lineTo(x + 120, y + 90); ctx.lineTo(x + 190, y + 180); ctx.lineTo(x + 10, y + 180); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "#3a6ea8"; ctx.lineWidth = 2.4;
  [0, 1, 2].forEach(i => { ctx.beginPath(); ctx.moveTo(x + 200 + i * 26, y + 40); ctx.lineTo(x + 214 + i * 26, y + 52); ctx.lineTo(x + 200 + i * 26, y + 64); ctx.stroke(); });
  ctx.fillStyle = "#f4ecd2"; ctx.beginPath(); ctx.arc(x + 236, y + 26, 9, 0, 7); ctx.fill();
  ctx.fillStyle = "#b8d0e8"; ctx.beginPath(); ctx.arc(x + 232, y + 24, 7.4, 0, 7); ctx.fill();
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
    ctx.strokeStyle = "#e8e2d2"; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.moveTo(x + 56, y + 44); ctx.lineTo(x + 100, y + 52); ctx.stroke();
    [-7, 0, 7].forEach(dy => { ctx.beginPath(); ctx.moveTo(x + 78, y + 48); ctx.lineTo(x + 88, y + 48 + dy); ctx.stroke(); });
    ctx.fillStyle = "#e8e2d2"; ctx.beginPath(); ctx.moveTo(x + 100, y + 52); ctx.lineTo(x + 110, y + 44); ctx.lineTo(x + 110, y + 60); ctx.closePath(); ctx.fill();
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
    drawGull(ctx, x + 150, y + 132, 1.35, { wearsButton: true });
    ctx.fillStyle = "#fff3c4"; ctx.beginPath(); ctx.arc(x + 160, y + 110, 4, 0, 7); ctx.fill();
    ctx.strokeStyle = "rgba(255,243,196,0.85)"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(x + 160, y + 110); ctx.lineTo(x + 180, y + 90); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 160, y + 110); ctx.lineTo(x + 140, y + 94); ctx.stroke();
  }
  drawBram(ctx, x - 44, y + 176, 1.12, { raisesLantern: state.bramRaisesLantern, holdsOilCan: state.lampChoice === "oil" });
}
function routeFloorMarks(ctx, state) {
  if (state.route === "fish") {
    ctx.fillStyle = "rgba(160,200,255,0.6)";
    for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(300 + i * 78, 578 - (i % 2) * 12, 10, 6, 0.3, 0, 7); ctx.fill(); }
    ctx.fillStyle = "rgba(220,238,255,0.75)";
    for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(296 + i * 78, 572 - (i % 2) * 12, 2.2, 0, 7); ctx.fill(); }
  } else if (state.route === "button") {
    ctx.fillStyle = "#c9a227"; ctx.beginPath(); ctx.arc(1086, 300, 7.5, 0, 7); ctx.fill();
    ctx.strokeStyle = "rgba(255,243,196,0.8)"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(1086, 300); ctx.lineTo(1010, 540); ctx.stroke();
    ctx.fillStyle = "#fff3c4"; ctx.beginPath(); ctx.arc(1010, 540, 3.6, 0, 7); ctx.fill();
  }
}
function lampChoiceProps(ctx, state) {
  const beam = beamStateFor(state);
  if (beam === "steady") {
    ctx.fillStyle = "#8a5a2b"; ctx.fillRect(640, 398, 26, 42);
    ctx.fillStyle = "#f2c14e"; ctx.fillRect(648, 390, 10, 9);
    ctx.strokeStyle = "#5a4410"; ctx.lineWidth = 2; ctx.strokeRect(640, 398, 26, 42);
    const g = ctx.createLinearGradient(700, 300, 700, 440);
    g.addColorStop(0, "rgba(255,214,106,0.30)"); g.addColorStop(1, "rgba(255,214,106,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(700, 300); ctx.lineTo(630, 445); ctx.lineTo(770, 445); ctx.closePath(); ctx.fill();
    lightPool(ctx, 700, 330, 120, "rgba(255,205,100,0.32)");
  } else if (beam === "flicker" || beam === "flicker-trimmed") {
    ctx.save(); ctx.translate(742, 424); ctx.scale(2.1, 2.1); ctx.translate(-742, -424);
    drawItemIcon(ctx, "wick", 742, 424); ctx.restore();
    if (beam === "flicker") {
      ctx.fillStyle = "rgba(255,224,150,0.20)"; ctx.beginPath(); ctx.moveTo(694, 300); ctx.lineTo(622, 445); ctx.lineTo(696, 445); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "rgba(190,215,255,0.16)"; ctx.beginPath(); ctx.moveTo(708, 300); ctx.lineTo(706, 445); ctx.lineTo(782, 445); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#ffe9a8"; [[668, 360], [716, 386], [692, 412], [732, 350]].forEach(p => { ctx.beginPath(); ctx.arc(p[0], p[1], 2.4, 0, 7); ctx.fill(); });
    } else {
      ctx.fillStyle = "rgba(255,232,170,0.30)"; ctx.beginPath(); ctx.moveTo(700, 300); ctx.lineTo(638, 445); ctx.lineTo(762, 445); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "rgba(20,16,40,0.5)"; ctx.beginPath(); ctx.ellipse(700, 428, 17, 10, 0, 0, 7); ctx.fill();
      [[686, 414], [700, 410], [714, 414]].forEach(p => { ctx.beginPath(); ctx.ellipse(p[0], p[1], 5, 3.4, 0, 0, 7); ctx.fill(); });
      lightPool(ctx, 700, 330, 130, "rgba(255,220,140,0.36)");
    }
  }
}
function paintLampRoomScene(ctx, state) {
  stoneSpeckle(ctx, 0, 0, 1280, 720, "#4a4258", 21);
  valueMottle(ctx, 0, 0, 1280, 560, ["#6a5f80", "#332b42", "#8a7fa0"], 110, 491);
  woodGrain(ctx, 0, 560, 1280, 160, "#5d3a20", 7);
  const rugG2 = ctx.createLinearGradient(420, 576, 840, 672); rugG2.addColorStop(0, "#8a3644"); rugG2.addColorStop(1, "#5e1f2a");
  ctx.fillStyle = rugG2; ctx.fillRect(420, 576, 420, 96);
  ctx.save(); ctx.beginPath(); ctx.rect(420, 576, 420, 96); ctx.clip();
  valueMottle(ctx, 420, 576, 420, 96, ["#a84a58", "#4a1620"], 34, 499);
  ctx.strokeStyle = "rgba(201,162,39,0.75)"; ctx.lineWidth = 1.8;
  for (let i = 0; i < 7; i++) { const dx = 480 + i * 52; ctx.beginPath(); ctx.moveTo(dx, 602); ctx.lineTo(dx + 17, 624); ctx.lineTo(dx, 646); ctx.lineTo(dx - 17, 624); ctx.closePath(); ctx.stroke(); }
  ctx.restore();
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
  lampChoiceProps(ctx, state);
  drawNori(ctx, state.catX, state.catY, 2.55, { stride: state.stride || 0, holdsWickTool: state.heldItem === "wick" });
  if (state.heldItem === "oil") { ctx.save(); ctx.translate(state.catX + 56, state.catY - 54); ctx.scale(1.9, 1.9); ctx.translate(-(state.catX + 56), -(state.catY - 54)); drawItemIcon(ctx, "oil", state.catX + 56, state.catY - 54); ctx.restore(); }
  atmosphericWash(ctx, 1280, 720, 700, 300);
  paintVignette(ctx, 1280, 720);
}
