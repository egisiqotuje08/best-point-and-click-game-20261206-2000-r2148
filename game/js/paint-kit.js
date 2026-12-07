// paint-kit.js — layered painterly helpers: gradients, grain, speckle, light
"use strict";
// the cat keeps the light; the light keeps the cat (r16 motto, mine)
function seededRand(seed) { let s = seed >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function paintNightSky(ctx, w, horizonY) {
  const bands = ["#0a1030", "#101a44", "#182657", "#22346b", "#2c427c"];
  bands.forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(0, (horizonY / bands.length) * i, w, horizonY / bands.length + 1); });
  const g = ctx.createRadialGradient(640, 150, 40, 640, 150, 520);
  g.addColorStop(0, "rgba(140,170,255,0.20)"); g.addColorStop(1, "rgba(140,170,255,0)");
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, horizonY);
  const rnd = seededRand(77);
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  for (let i = 0; i < 90; i++) { const x = rnd() * w, y = rnd() * horizonY * 0.8, r = rnd() * 1.6 + 0.5; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
  ctx.fillStyle = "#f4ecd2";
  ctx.beginPath(); ctx.arc(1085, 92, 34, Math.PI * 0.42, Math.PI * 1.58); ctx.arc(1070, 92, 27, Math.PI * 1.5, Math.PI * 0.5, true); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "rgba(244,236,210,0.18)"; ctx.beginPath(); ctx.arc(1085, 92, 50, 0, 7); ctx.fill();
}
function drawCatConstellation(ctx, cx, cy, scale) {
  const pts = [[-70, 46], [-78, 6], [-64, -26], [-44, -52], [-38, -78], [-22, -58], [2, -60], [16, -80], [24, -56], [40, -34], [58, -6], [64, 30], [44, 48], [6, 54], [-34, 52]];
  ctx.save(); ctx.translate(cx, cy); ctx.scale(scale, scale);
  ctx.fillStyle = "rgba(190,215,255,0.07)";
  ctx.beginPath(); pts.forEach((p, i) => { if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); }); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(190,215,255,0.6)"; ctx.lineWidth = 1.6; ctx.beginPath();
  pts.forEach((p, i) => { if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); });
  ctx.closePath(); ctx.stroke();
  ctx.strokeStyle = "rgba(255,220,140,0.85)"; ctx.lineWidth = 2.2; ctx.beginPath();
  ctx.moveTo(-44, -52); ctx.lineTo(-38, -78); ctx.lineTo(-22, -58); ctx.lineTo(2, -60); ctx.lineTo(16, -80); ctx.lineTo(24, -56); ctx.stroke();
  ctx.strokeStyle = "rgba(190,215,255,0.6)"; ctx.lineWidth = 1.8; ctx.beginPath();
  ctx.moveTo(-70, 46); ctx.quadraticCurveTo(-104, 30, -100, -6); ctx.stroke();
  pts.forEach(p => { ctx.fillStyle = "#fff3c4"; ctx.beginPath(); ctx.arc(p[0], p[1], 3.4, 0, 7); ctx.fill(); ctx.fillStyle = "rgba(255,240,180,0.35)"; ctx.beginPath(); ctx.arc(p[0], p[1], 7, 0, 7); ctx.fill(); });
  ctx.fillStyle = "#fff3c4"; ctx.beginPath(); ctx.arc(-100, -6, 3.2, 0, 7); ctx.fill();
  ctx.restore();
}
function paintSea(ctx, w, y0, h, moonX) {
  const g = ctx.createLinearGradient(0, y0, 0, y0 + h);
  g.addColorStop(0, "#1d3a6e"); g.addColorStop(0.5, "#16305e"); g.addColorStop(1, "#0e2148");
  ctx.fillStyle = g; ctx.fillRect(0, y0, w, h);
  const rnd = seededRand(31);
  for (let i = 0; i < 130; i++) {
    const t = rnd(); const y = y0 + 8 + t * (h - 16);
    const spread = 30 + t * 150; const x = moonX + (rnd() - 0.5) * spread * 2;
    ctx.fillStyle = "rgba(244,236,210," + (0.25 + rnd() * 0.5) + ")";
    ctx.fillRect(x, y, 6 + rnd() * 22, 2);
  }
  ctx.strokeStyle = "rgba(160,200,255,0.18)"; ctx.lineWidth = 2;
  for (let i = 0; i < 12; i++) { const y = y0 + 14 + i * (h / 12); ctx.beginPath(); ctx.moveTo(0, y); for (let x = 0; x <= w; x += 80) ctx.lineTo(x, y + Math.sin(x / 90 + i) * 3); ctx.stroke(); }
}
function woodGrain(ctx, x, y, w, h, base, seed) {
  ctx.fillStyle = base; ctx.fillRect(x, y, w, h);
  const rnd = seededRand(seed);
  ctx.strokeStyle = "rgba(40,22,10,0.35)"; ctx.lineWidth = 1.4;
  for (let i = 0; i < Math.floor(h / 7); i++) { const yy = y + rnd() * h; ctx.beginPath(); ctx.moveTo(x, yy); ctx.bezierCurveTo(x + w * 0.3, yy + rnd() * 4 - 2, x + w * 0.7, yy + rnd() * 4 - 2, x + w, yy); ctx.stroke(); }
  ctx.strokeStyle = "rgba(255,220,170,0.12)";
  for (let i = 0; i < Math.floor(h / 11); i++) { const yy = y + rnd() * h; ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + w, yy + rnd() * 3); ctx.stroke(); }
}
function stoneSpeckle(ctx, x, y, w, h, base, seed) {
  ctx.fillStyle = base; ctx.fillRect(x, y, w, h);
  const rnd = seededRand(seed);
  for (let i = 0; i < w * h / 260; i++) { ctx.fillStyle = rnd() > 0.5 ? "rgba(255,255,255,0.10)" : "rgba(10,14,30,0.16)"; ctx.fillRect(x + rnd() * w, y + rnd() * h, 2.4, 2.4); }
  ctx.strokeStyle = "rgba(12,16,34,0.4)"; ctx.lineWidth = 1.6;
  for (let yy = y + 18; yy < y + h; yy += 18) { ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + w, yy); ctx.stroke(); }
}
function lightPool(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 4, x, y, r);
  g.addColorStop(0, color); g.addColorStop(1, "rgba(255,200,90,0)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
}
function groundShadow(ctx, x, y, rx) { ctx.fillStyle = "rgba(4,6,16,0.45)"; ctx.beginPath(); ctx.ellipse(x, y, rx, rx * 0.22, 0, 0, 7); ctx.fill(); }
function paintVignette(ctx, w, h) {
  const g = ctx.createRadialGradient(w / 2, h / 2, h * 0.42, w / 2, h / 2, h * 0.95);
  g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(2,4,12,0.42)");
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
}
function drawSignalFlags(ctx, x, y, safe) {
  ctx.strokeStyle = "#d8cfb8"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 120, y + 8); ctx.stroke();
  const cols = safe ? ["#3fae6a", "#f2e6c8", "#3fae6a", "#f2c14e"] : ["#b84a3a", "#f2e6c8", "#b84a3a", "#5a6b8c"];
  cols.forEach((c, i) => { ctx.fillStyle = c; const fx = x + 12 + i * 28, fy = y + 2 + i * 2; ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx + 20, fy + 3); ctx.lineTo(fx + 10, fy + 16); ctx.closePath(); ctx.fill(); });
}
function drawBeamCatSilhouette(ctx, x, y, scale) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  ctx.fillStyle = "rgba(255,224,150,0.85)";
  ctx.beginPath(); ctx.ellipse(0, 0, 46, 26, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(42, -22, 20, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(28, -38); ctx.lineTo(34, -56); ctx.lineTo(44, -40); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(46, -40); ctx.lineTo(56, -56); ctx.lineTo(58, -36); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(255,224,150,0.85)"; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(-44, -4); ctx.quadraticCurveTo(-78, -26, -70, -52); ctx.stroke();
  ctx.restore();
}
function brushStrokes(ctx, x, y, w, h, colors, n, seed, len) {
  const rnd = seededRand(seed);
  ctx.lineCap = "round";
  for (let i = 0; i < n; i++) {
    ctx.strokeStyle = colors[Math.floor(rnd() * colors.length)];
    ctx.globalAlpha = 0.05 + rnd() * 0.10;
    ctx.lineWidth = 3 + rnd() * 7;
    const sx = x + rnd() * w, sy = y + rnd() * h, L = (len || 46) * (0.5 + rnd());
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx + L / 2, sy + (rnd() - 0.5) * 8, sx + L, sy + (rnd() - 0.5) * 6); ctx.stroke();
  }
  ctx.globalAlpha = 1;
}
function fogBand(ctx, w, y, h, alpha) {
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, "rgba(170,195,235,0)"); g.addColorStop(0.5, "rgba(170,195,235," + alpha + ")"); g.addColorStop(1, "rgba(170,195,235,0)");
  ctx.fillStyle = g; ctx.fillRect(0, y, w, h);
}
function rimLight(ctx, x, y, rx, ry) {
  ctx.strokeStyle = "rgba(255,226,160,0.75)"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, -0.9, 0.7); ctx.stroke();
}
function foregroundPosts(ctx, w, h) {
  ctx.fillStyle = "rgba(6,8,18,0.92)";
  ctx.fillRect(-30, h - 210, 64, 210); ctx.fillRect(w - 40, h - 180, 70, 180);
  ctx.fillRect(-30, h - 210, 64, 14); ctx.fillRect(w - 40, h - 180, 70, 14);
  ctx.strokeStyle = "rgba(6,8,18,0.9)"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(2, h - 196); ctx.quadraticCurveTo(120, h - 160, 240, h - 190); ctx.stroke();
}
function distantShore(ctx, w, y) {
  ctx.fillStyle = "rgba(24,40,78,0.85)";
  ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(180, y - 26); ctx.lineTo(360, y - 8); ctx.lineTo(560, y - 20); ctx.lineTo(760, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "rgba(255,214,106,0.8)";
  [[120, y - 14], [300, y - 8], [520, y - 12]].forEach(p => ctx.fillRect(p[0], p[1], 3.4, 3.4));
}
function castShadow(ctx, x, y, len) {
  ctx.fillStyle = "rgba(4,6,16,0.35)";
  ctx.beginPath(); ctx.ellipse(x - len / 2, y + 4, len / 2, 7, -0.06, 0, 7); ctx.fill();
}
function lightCone(ctx, x, y, len, spread) {
  const g = ctx.createLinearGradient(x, y, x, y + len);
  g.addColorStop(0, "rgba(255,214,106,0.28)"); g.addColorStop(1, "rgba(255,214,106,0)");
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - spread, y + len); ctx.lineTo(x + spread, y + len); ctx.closePath(); ctx.fill();
}
function dustMotes(ctx, w, h, seed) {
  const rnd = seededRand(seed);
  for (let i = 0; i < 46; i++) { ctx.fillStyle = "rgba(255,240,190," + (0.25 + rnd() * 0.5) + ")"; ctx.beginPath(); ctx.arc(rnd() * w, rnd() * h, 1.4 + rnd() * 1.8, 0, 7); ctx.fill(); }
}
function ditherOverlay(ctx, w, h, seed) {
  const rnd = seededRand(seed);
  for (let i = 0; i < 2600; i++) { ctx.fillStyle = rnd() > 0.5 ? "rgba(255,255,255,0.05)" : "rgba(0,0,10,0.06)"; ctx.fillRect(rnd() * w, rnd() * h, 2.2, 2.2); }
}
function drawLighthouse(ctx, x, baseY, lit) {
  const w = 92, h = 330;
  stoneSpeckle(ctx, x, baseY - h, w, h, "#e8e2d2", 9);
  ctx.fillStyle = "#c0392b"; ctx.fillRect(x, baseY - h + 58, w, 44); ctx.fillRect(x, baseY - h + 160, w, 44);
  ctx.fillStyle = "rgba(10,14,30,0.18)"; ctx.fillRect(x + w - 18, baseY - h, 18, h);
  const cyl = ctx.createLinearGradient(x, 0, x + w, 0);
  cyl.addColorStop(0, "rgba(255,240,200,0.20)"); cyl.addColorStop(0.35, "rgba(255,240,200,0)"); cyl.addColorStop(1, "rgba(8,12,28,0.30)");
  ctx.fillStyle = cyl; ctx.fillRect(x, baseY - h, w, h);
  brushStrokes(ctx, x, baseY - h, w, h, ["#ffffff", "#b8c4dc", "#8a94b0"], 60, 41, 22);
  ctx.strokeStyle = "rgba(40,44,60,0.35)"; ctx.lineWidth = 1.6;
  for (let yy = baseY - h + 16; yy < baseY; yy += 16) { ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + w, yy); ctx.stroke(); }
  for (let row = 0; row < 20; row++) { const off = (row % 2) * 14; for (let xx = x + off; xx < x + w; xx += 28) { ctx.beginPath(); ctx.moveTo(xx, baseY - h + row * 16); ctx.lineTo(xx, baseY - h + row * 16 + 16); ctx.stroke(); } }
  ctx.fillStyle = "rgba(90,140,90,0.35)"; ctx.fillRect(x, baseY - 26, w, 26);
  ctx.fillStyle = "#ffd76a"; ctx.fillRect(x + 36, baseY - 200, 20, 26); ctx.strokeStyle = "#2b3350"; ctx.strokeRect(x + 36, baseY - 200, 20, 26);
  ctx.fillStyle = "#2b3350"; ctx.fillRect(x - 8, baseY - h - 26, w + 16, 26);
  ctx.fillStyle = lit ? "#ffd76a" : "#3a4668"; ctx.fillRect(x + 18, baseY - h - 52, w - 36, 26);
  ctx.fillStyle = "#232b47"; ctx.beginPath(); ctx.moveTo(x + 6, baseY - h - 52); ctx.lineTo(x + w / 2, baseY - h - 84); ctx.lineTo(x + w - 6, baseY - h - 52); ctx.closePath(); ctx.fill();
  if (lit) lightPool(ctx, x + w / 2, baseY - h - 40, 150, "rgba(255,214,106,0.5)");
}
