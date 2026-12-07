// characters.js — silhouette-first cast: Nori the cat, Bram the keeper, the gull
"use strict";
function drawNori(ctx, x, y, s, opts) {
  const o = opts || {}; const stride = o.stride || 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  groundShadow(ctx, 0, 2, 34);
  ctx.strokeStyle = "#e8913a"; ctx.lineWidth = 7; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(-24, -16); ctx.quadraticCurveTo(-48, -30, -44, -52 + stride * 3); ctx.stroke();
  ctx.strokeStyle = "#f6ead2"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-45, -48 + stride * 3); ctx.lineTo(-44, -54 + stride * 3); ctx.stroke();
  ctx.strokeStyle = "#c96a22"; ctx.lineWidth = 2.4;
  [-38, -44].forEach((tx, i) => { ctx.beginPath(); ctx.moveTo(tx, -30 - i * 8); ctx.lineTo(tx - 4, -24 - i * 8); ctx.stroke(); });
  const coat = ctx.createLinearGradient(0, -36, 0, 0); coat.addColorStop(0, "#f2a85a"); coat.addColorStop(1, "#c96a22"); ctx.fillStyle = coat; ctx.beginPath(); ctx.ellipse(0, -18, 30, 17, 0, 0, 7); ctx.fill();
  rimLight(ctx, 2, -19, 30, 17);
  ctx.fillStyle = "#f6ead2"; ctx.beginPath(); ctx.ellipse(6, -11, 17, 9, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = "#c96a22"; ctx.lineWidth = 3;
  [-14, -4, 6].forEach(sx => { ctx.beginPath(); ctx.moveTo(sx, -32); ctx.lineTo(sx + 3, -22); ctx.stroke(); });
  const headG = ctx.createRadialGradient(24, -42, 3, 30, -34, 19); headG.addColorStop(0, "#f6b06a"); headG.addColorStop(1, "#d17a2a");
  ctx.fillStyle = headG; ctx.beginPath(); ctx.arc(30, -34, 17, 0, 7); ctx.fill();
  rimLight(ctx, 30, -34, 17, 17);
  ctx.strokeStyle = "rgba(160,84,20,0.55)"; ctx.lineWidth = 1.6;
  for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.moveTo(-22 + i * 7, -30 + (i % 2) * 3); ctx.quadraticCurveTo(-18 + i * 7, -22, -14 + i * 7, -16); ctx.stroke(); }
  ctx.strokeStyle = "rgba(255,220,170,0.5)";
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-16 + i * 8, -14); ctx.lineTo(-12 + i * 8, -8); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(18, -46); ctx.lineTo(22, -62); ctx.lineTo(31, -49); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(36, -49); ctx.lineTo(46, -61); ctx.lineTo(46, -44); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#f6c9a0"; ctx.beginPath(); ctx.arc(38, -28, 7, 0, 7); ctx.fill();
  ctx.fillStyle = "#22304f"; ctx.beginPath(); ctx.arc(36, -36, 2.6, 0, 7); ctx.fill();
  ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(37, -37, 0.9, 0, 7); ctx.fill();
  ctx.strokeStyle = "rgba(255,226,170,0.65)"; ctx.lineWidth = 1.8;
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-20 + i * 7, -34); ctx.quadraticCurveTo(-16 + i * 7, -27, -12 + i * 7, -21); ctx.stroke(); }
  ctx.strokeStyle = "rgba(140,70,16,0.6)";
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(16 + i * 5, -44); ctx.lineTo(19 + i * 5, -38); ctx.stroke(); }
  ctx.fillStyle = "#f2c14e"; ctx.beginPath(); ctx.arc(26, -20, 4.4, 0, 7); ctx.fill();
  ctx.strokeStyle = "#e8913a"; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-16, -6); ctx.lineTo(-18 + stride * 6, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(14, -6); ctx.lineTo(16 - stride * 6, 0); ctx.stroke();
  if (o.holdsFish) { ctx.fillStyle = "#cfd8e6"; ctx.beginPath(); ctx.ellipse(44, -18, 12, 5, 0.4, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(33, -18); ctx.lineTo(26, -24); ctx.lineTo(26, -12); ctx.closePath(); ctx.fill(); }
  ctx.restore();
}
function drawBram(ctx, x, y, s, opts) {
  const o = opts || {};
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  groundShadow(ctx, 0, 2, 26);
  const coatB = ctx.createLinearGradient(-13, 0, 13, 0); coatB.addColorStop(0, "#41658a"); coatB.addColorStop(1, "#243c56"); ctx.fillStyle = coatB; ctx.fillRect(-13, -52, 26, 52);
  ctx.strokeStyle = "rgba(255,226,160,0.6)"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(13, -52); ctx.lineTo(13, -4); ctx.stroke();
  ctx.fillStyle = "#2a425e"; ctx.fillRect(-13, -52, 9, 52);
  const faceG = ctx.createRadialGradient(-4, -70, 2, 0, -64, 14); faceG.addColorStop(0, "#f4cfa0"); faceG.addColorStop(1, "#d89a62");
  ctx.fillStyle = faceG; ctx.beginPath(); ctx.arc(0, -64, 13, 0, 7); ctx.fill();
  ctx.strokeStyle = "rgba(20,30,50,0.4)"; ctx.lineWidth = 1.6;
  [-6, 2].forEach(fx => { ctx.beginPath(); ctx.moveTo(fx, -48); ctx.quadraticCurveTo(fx + 3, -30, fx, -8); ctx.stroke(); });
  ctx.fillStyle = "rgba(255,240,200,0.25)"; ctx.fillRect(9, -52, 4, 52);
  ctx.fillStyle = "#d8d2c2"; ctx.beginPath(); ctx.arc(0, -56, 9, 0, Math.PI); ctx.fill();
  ctx.strokeStyle = "#d8d2c2"; ctx.lineWidth = 1.6;
  [-5, 0, 5].forEach(bx => { ctx.beginPath(); ctx.moveTo(bx, -56); ctx.lineTo(bx, -48); ctx.stroke(); });
  ctx.fillStyle = "#c0392b"; ctx.fillRect(-15, -80, 30, 7);
  ctx.fillRect(-9, -92, 18, 12);
  ctx.fillStyle = "#2e8b8b"; ctx.fillRect(-14, -56, 28, 8);
  ctx.fillRect(6, -56, 6, 20);
  ctx.strokeStyle = "#33506e"; ctx.lineWidth = 7; ctx.lineCap = "round";
  const armY = o.raisesLantern ? -78 : -46;
  ctx.beginPath(); ctx.moveTo(12, -48); ctx.lineTo(26, armY); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-12, -48); ctx.lineTo(-20, -30); ctx.stroke();
  ctx.fillStyle = "#f2c14e"; ctx.fillRect(21, armY - 4, 11, 14);
  ctx.fillStyle = "#ffe9a8"; ctx.fillRect(24, armY - 1, 5, 8);
  lightPool(ctx, 26, armY + 3, 46, "rgba(255,205,100,0.45)");
  ctx.strokeStyle = "rgba(255,240,200,0.35)"; ctx.lineWidth = 1.4;
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-11, -46 + i * 9); ctx.lineTo(11, -48 + i * 9); ctx.stroke(); }
  ctx.fillStyle = "#22304f"; ctx.beginPath(); ctx.arc(5, -66, 1.8, 0, 7); ctx.fill();
  if (o.routeTag) { ctx.fillStyle = "rgba(10,16,36,0.82)"; ctx.fillRect(-52, -122, 104, 22); ctx.fillStyle = "#ffe9a8"; ctx.font = "bold 14px sans-serif"; ctx.textAlign = "center"; ctx.fillText(o.routeTag, 0, -107); }
  ctx.restore();
}
function drawGull(ctx, x, y, s, opts) {
  const o = opts || {};
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  groundShadow(ctx, 0, 2, 22);
  const gullG = ctx.createLinearGradient(0, -28, 0, -2); gullG.addColorStop(0, "#ffffff"); gullG.addColorStop(1, "#c8d2e2");
  ctx.fillStyle = gullG; ctx.beginPath(); ctx.ellipse(0, -14, 24, 13, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = "rgba(120,140,170,0.6)"; ctx.lineWidth = 1.6;
  [-18, -10, -2].forEach(fy => { ctx.beginPath(); ctx.moveTo(-16, fy); ctx.quadraticCurveTo(0, fy + 5, 14, fy); ctx.stroke(); });
  ctx.beginPath(); ctx.arc(22, -24, 10, 0, 7); ctx.fill();
  ctx.fillStyle = "#f2a541"; ctx.beginPath(); ctx.moveTo(31, -24); ctx.lineTo(44, -20); ctx.lineTo(31, -19); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "#d8dee9"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-4, -20); ctx.quadraticCurveTo(-20, -26, -30, -18); ctx.stroke();
  ctx.fillStyle = "#22304f"; ctx.beginPath(); ctx.moveTo(-30, -18); ctx.lineTo(-38, -22); ctx.lineTo(-34, -12); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "#f4f6fa"; ctx.lineWidth = 2.4;
  [-8, -14].forEach(ty => { ctx.beginPath(); ctx.moveTo(-22, -14); ctx.lineTo(-34, ty); ctx.stroke(); });
  ctx.strokeStyle = "#f4f6fa"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(20, -33); ctx.lineTo(16, -40); ctx.stroke();
  ctx.fillStyle = "#22304f"; ctx.beginPath(); ctx.arc(24, -26, 1.8, 0, 7); ctx.fill();
  ctx.strokeStyle = "rgba(110,130,165,0.7)"; ctx.lineWidth = 1.8;
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(-6 + i * 8, -18, 5, 0.2, 2.6); ctx.stroke(); }
  if (o.holdsKey) { ctx.strokeStyle = "#c9a227"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(40, -14, 4, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(43, -11); ctx.lineTo(50, -5); ctx.stroke(); }
  if (o.wearsButton) { ctx.fillStyle = "#c9a227"; ctx.beginPath(); ctx.arc(8, -16, 5.4, 0, 7); ctx.fill(); ctx.fillStyle = "#8a6d14"; ctx.beginPath(); ctx.arc(8, -16, 2, 0, 7); ctx.fill(); }
  if (o.carriesFishbone) { ctx.strokeStyle = "#e8e2d2"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(38, -16); ctx.lineTo(52, -12); ctx.stroke(); [-3, 0, 3].forEach(dy => { ctx.beginPath(); ctx.moveTo(45, -14); ctx.lineTo(49, -14 + dy); ctx.stroke(); }); }
  ctx.restore();
}
