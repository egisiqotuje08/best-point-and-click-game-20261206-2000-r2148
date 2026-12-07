// characters.js — silhouette-first cast: Nori the cat, Bram the keeper, the gull
"use strict";
function drawNori(ctx, x, y, s, opts) {
  const o = opts || {}; const stride = o.stride || 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  groundShadow(ctx, 0, 2, 38);
  ctx.fillStyle = "rgba(4,6,16,0.35)"; ctx.beginPath(); ctx.ellipse(2, 3, 26, 5, 0, 0, 7); ctx.fill();
  // tail: three layered strokes, ringed, tufted tip — never one clean curve
  ctx.lineCap = "round";
  ctx.strokeStyle = "#b35a1c"; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(-24, -16); ctx.quadraticCurveTo(-50, -32, -45, -54 + stride * 3); ctx.stroke();
  ctx.strokeStyle = "#e8913a"; ctx.lineWidth = 6.4;
  ctx.beginPath(); ctx.moveTo(-24, -17); ctx.quadraticCurveTo(-48, -32, -44, -53 + stride * 3); ctx.stroke();
  ctx.strokeStyle = "#f6b06a"; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(-26, -19); ctx.quadraticCurveTo(-46, -34, -43, -52 + stride * 3); ctx.stroke();
  ctx.strokeStyle = "#a34e14"; ctx.lineWidth = 2.6;
  [[-40, -28], [-45, -38], [-45, -47]].forEach(p => { ctx.beginPath(); ctx.moveTo(p[0] - 3, p[1] - 3); ctx.lineTo(p[0] + 3, p[1] + 3); ctx.stroke(); });
  ctx.strokeStyle = "#f6ead2"; ctx.lineWidth = 2;
  [[-44, -52], [-42, -55], [-46, -55]].forEach(p => { ctx.beginPath(); ctx.moveTo(p[0], p[1] + stride * 3); ctx.lineTo(p[0] + 1.5, p[1] - 3.5 + stride * 3); ctx.stroke(); });
  // body: mottled tabby coat, modeled cool-shadow / warm-key, broken fur edge
  const coat = ctx.createLinearGradient(0, -38, 0, 0); coat.addColorStop(0, "#f6b06a"); coat.addColorStop(0.55, "#e8913a"); coat.addColorStop(1, "#b35a1c");
  ctx.fillStyle = coat; ctx.beginPath(); ctx.ellipse(0, -18, 30, 17, 0, 0, 7); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, -18, 30, 17, 0, 0, 7); ctx.clip();
  valueMottle(ctx, -30, -36, 60, 36, ["#f8c078", "#d97e2e", "#ffd9a0"], 24, 311);
  ctx.strokeStyle = "rgba(140,70,16,0.5)"; ctx.lineWidth = 2.2;
  [-20, -11, -2, 7, 16].forEach(sx => { ctx.beginPath(); ctx.moveTo(sx, -35); ctx.quadraticCurveTo(sx + 3, -26, sx + 1, -18); ctx.stroke(); });
  ctx.strokeStyle = "rgba(255,224,170,0.45)"; ctx.lineWidth = 1.5;
  for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(-24 + i * 6, -26 + (i % 3) * 3); ctx.quadraticCurveTo(-20 + i * 6, -19, -15 + i * 6, -13); ctx.stroke(); }
  ctx.restore();
  modeledShade(ctx, 0, -18, 30, 17, true);
  ctx.fillStyle = "#f6ead2"; ctx.beginPath(); ctx.ellipse(7, -10, 16, 8.4, 0, 0, 7); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.ellipse(7, -10, 16, 8.4, 0, 0, 7); ctx.clip();
  valueMottle(ctx, -9, -19, 32, 17, ["#fff6e0", "#e2cfa4"], 14, 313); ctx.restore();
  furEdge(ctx, 0, -18, 30, 17, "rgba(246,176,106,0.7)", 20, 317, Math.PI * 1.05, Math.PI * 1.95);
  furEdge(ctx, 0, -18, 30, 17, "rgba(156,74,18,0.55)", 8, 319, Math.PI * 0.15, Math.PI * 0.8);
  rimLight(ctx, 2, -19, 30, 17);
  ctx.strokeStyle = "rgba(255,232,170,0.9)"; ctx.lineWidth = 2.6; ctx.lineCap = "round";
  ctx.beginPath(); ctx.ellipse(0, -18, 30.5, 17.5, 0, -1.15, 0.45); ctx.stroke();
  ctx.strokeStyle = "rgba(255,214,140,0.35)"; ctx.lineWidth = 4.5;
  ctx.beginPath(); ctx.ellipse(0, -18, 31.5, 18.5, 0, -1.0, 0.3); ctx.stroke();
  // head: cheek ruff, forehead tabby, inner ears, whiskers, modeled muzzle
  const headG = ctx.createRadialGradient(23, -43, 3, 30, -34, 20); headG.addColorStop(0, "#f8c078"); headG.addColorStop(0.6, "#ee9a44"); headG.addColorStop(1, "#c96a22");
  ctx.fillStyle = headG; ctx.beginPath(); ctx.arc(30, -34, 17, 0, 7); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(30, -34, 17, 0, 7); ctx.clip();
  valueMottle(ctx, 13, -51, 34, 34, ["#ffd9a0", "#c96a22", "#a34e14"], 26, 323);
  ctx.strokeStyle = "rgba(140,70,16,0.55)"; ctx.lineWidth = 1.7;
  [21, 26, 31, 36].forEach(fx => { ctx.beginPath(); ctx.moveTo(fx, -49); ctx.quadraticCurveTo(fx + 1.5, -44, fx + 0.5, -40); ctx.stroke(); });
  ctx.restore();
  modeledShade(ctx, 30, -34, 17, 17, true);
  furEdge(ctx, 30, -34, 17, 17, "rgba(248,192,120,0.7)", 13, 327, Math.PI * 1.0, Math.PI * 2.0);
  ctx.fillStyle = "#ee9a44";
  ctx.beginPath(); ctx.moveTo(18, -46); ctx.lineTo(21, -63); ctx.lineTo(24, -58); ctx.lineTo(27, -62); ctx.lineTo(31, -49); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(36, -49); ctx.lineTo(43, -62); ctx.lineTo(45, -57); ctx.lineTo(47, -60); ctx.lineTo(46, -44); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#f2a0a8";
  ctx.beginPath(); ctx.moveTo(22, -49); ctx.lineTo(23.5, -58); ctx.lineTo(28, -50); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(39, -49); ctx.lineTo(43, -57); ctx.lineTo(44, -48); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#fbeed6"; ctx.beginPath(); ctx.ellipse(39, -27, 7.6, 5.6, 0.2, 0, 7); ctx.fill();
  ctx.fillStyle = "#c95a6a"; ctx.beginPath(); ctx.ellipse(45, -29.5, 2.4, 1.7, 0.3, 0, 7); ctx.fill();
  ctx.strokeStyle = "rgba(120,60,20,0.7)"; ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.moveTo(45, -28); ctx.quadraticCurveTo(44, -24.5, 41, -24); ctx.stroke();
  ctx.fillStyle = "#22304f"; ctx.beginPath(); ctx.ellipse(36, -36, 2.9, 3.4, 0, 0, 7); ctx.fill();
  ctx.fillStyle = "#7fae5a"; ctx.beginPath(); ctx.ellipse(36, -36, 2.9, 3.4, 0, 0, 7); ctx.globalAlpha = 0.35; ctx.fill(); ctx.globalAlpha = 1;
  ctx.fillStyle = "#10182e"; ctx.beginPath(); ctx.ellipse(36.6, -36, 1.3, 2.6, 0, 0, 7); ctx.fill();
  ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(37.4, -37.4, 1, 0, 7); ctx.fill();
  ctx.strokeStyle = "rgba(255,250,235,0.85)"; ctx.lineWidth = 1.1;
  [[44, -28, 56, -31], [44, -27, 57, -26], [44, -26, 55, -21]].forEach(wk => { ctx.beginPath(); ctx.moveTo(wk[0], wk[1]); ctx.quadraticCurveTo((wk[0] + wk[2]) / 2, wk[1] - 1.5, wk[2], wk[3]); ctx.stroke(); });
  ctx.strokeStyle = "#a34e14"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(22, -22); ctx.quadraticCurveTo(28, -18, 34, -21); ctx.stroke();
  ctx.fillStyle = "#f2c14e"; ctx.beginPath(); ctx.arc(27, -18.5, 4.6, 0, 7); ctx.fill();
  ctx.fillStyle = "rgba(255,244,200,0.85)"; ctx.beginPath(); ctx.arc(25.4, -20, 1.6, 0, 7); ctx.fill();
  ctx.strokeStyle = "#8a6d14"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(24.5, -16.5); ctx.lineTo(29.5, -16.5); ctx.stroke();
  // legs: shaded, pawed, fur-tufted
  ctx.strokeStyle = "#c96a22"; ctx.lineWidth = 7.4;
  ctx.beginPath(); ctx.moveTo(-16, -7); ctx.lineTo(-18 + stride * 6, -1); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(14, -7); ctx.lineTo(16 - stride * 6, -1); ctx.stroke();
  ctx.strokeStyle = "#f2a85a"; ctx.lineWidth = 4.4;
  ctx.beginPath(); ctx.moveTo(-15, -7); ctx.lineTo(-17 + stride * 6, -1); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(15, -7); ctx.lineTo(17 - stride * 6, -1); ctx.stroke();
  ctx.fillStyle = "#f6ead2";
  ctx.beginPath(); ctx.ellipse(-17 + stride * 6, -0.5, 5.4, 2.8, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(17 - stride * 6, -0.5, 5.4, 2.8, 0, 0, 7); ctx.fill();
  if (o.holdsFish) {
    const fishG = ctx.createLinearGradient(32, -24, 56, -12); fishG.addColorStop(0, "#e8eef8"); fishG.addColorStop(1, "#9fb2cc");
    ctx.fillStyle = fishG; ctx.beginPath(); ctx.ellipse(44, -18, 12, 5, 0.4, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(33, -18); ctx.lineTo(26, -25); ctx.lineTo(27, -18); ctx.lineTo(26, -11); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "rgba(110,132,168,0.7)"; ctx.lineWidth = 1.2;
    [38, 44, 50].forEach(fx => { ctx.beginPath(); ctx.arc(fx, -18, 3.4, 0.4, 2.7); ctx.stroke(); });
    ctx.fillStyle = "#22304f"; ctx.beginPath(); ctx.arc(52, -20, 1.3, 0, 7); ctx.fill();
  }
  if (o.holdsWickTool) {
    ctx.strokeStyle = "#d8cfb8"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(34, -5, 6, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.arc(34, -5, 2.9, 0, 7); ctx.stroke();
    ctx.strokeStyle = "#8a6d14"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(39, -9); ctx.lineTo(48, 0); ctx.stroke();
    ctx.fillStyle = "#f6c84e"; ctx.beginPath(); ctx.arc(48.5, 0.5, 1.9, 0, 7); ctx.fill();
  }
  ctx.restore();
}
function drawBram(ctx, x, y, s, opts) {
  const o = opts || {};
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  groundShadow(ctx, 0, 2, 30);
  ctx.fillStyle = "rgba(4,6,16,0.35)"; ctx.beginPath(); ctx.ellipse(1, 3, 20, 4.4, 0, 0, 7); ctx.fill();
  // coat: irregular hem, mottled wool, modeled folds, brass buttons
  const coatB = ctx.createLinearGradient(-14, 0, 14, 0); coatB.addColorStop(0, "#243c56"); coatB.addColorStop(0.55, "#41658a"); coatB.addColorStop(1, "#2c4a6e");
  ctx.fillStyle = coatB;
  ctx.beginPath(); ctx.moveTo(-13, -52); ctx.lineTo(13, -52); ctx.lineTo(14, -6); ctx.lineTo(8, -2.5); ctx.lineTo(2, -5.5); ctx.lineTo(-4, -2.5); ctx.lineTo(-9, -5); ctx.lineTo(-13.5, -3); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.rect(-14, -52, 28, 52); ctx.clip();
  valueMottle(ctx, -13, -52, 26, 52, ["#5a7fa8", "#1c3049", "#6e90b8"], 34, 331);
  ctx.strokeStyle = "rgba(16,28,48,0.55)"; ctx.lineWidth = 2;
  [-8, -2, 4].forEach(fx => { ctx.beginPath(); ctx.moveTo(fx, -50); ctx.quadraticCurveTo(fx + 3.5, -30, fx + 1, -8); ctx.stroke(); });
  ctx.strokeStyle = "rgba(255,232,180,0.4)"; ctx.lineWidth = 1.4;
  [-5, 1, 7].forEach(fx => { ctx.beginPath(); ctx.moveTo(fx, -50); ctx.quadraticCurveTo(fx + 3, -30, fx + 1.5, -10); ctx.stroke(); });
  ctx.restore();
  ctx.fillStyle = "#16263c"; ctx.beginPath(); ctx.moveTo(-13, -52); ctx.lineTo(-4, -52); ctx.lineTo(-5, -4); ctx.lineTo(-13, -3); ctx.closePath(); ctx.globalAlpha = 0.55; ctx.fill(); ctx.globalAlpha = 1;
  ctx.strokeStyle = "rgba(255,226,160,0.75)"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(13.4, -50); ctx.quadraticCurveTo(14.2, -28, 13.6, -7); ctx.stroke();
  [-42, -32, -22].forEach(by => { ctx.fillStyle = "#c9a227"; ctx.beginPath(); ctx.arc(3, by, 2.1, 0, 7); ctx.fill(); ctx.fillStyle = "rgba(255,244,200,0.8)"; ctx.beginPath(); ctx.arc(2.3, by - 0.7, 0.8, 0, 7); ctx.fill(); });
  ctx.strokeStyle = "rgba(20,30,50,0.6)"; ctx.lineWidth = 1.6; ctx.strokeRect(-10, -26, 8, 7);
  // face: modeled, weathered; beard in strands, not a half-disc
  const faceG = ctx.createRadialGradient(-4, -70, 2, 0, -64, 15); faceG.addColorStop(0, "#f6d8ac"); faceG.addColorStop(0.65, "#e8b47e"); faceG.addColorStop(1, "#c98446");
  ctx.fillStyle = faceG; ctx.beginPath(); ctx.arc(0, -64, 13, 0, 7); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(0, -64, 13, 0, 7); ctx.clip();
  valueMottle(ctx, -13, -77, 26, 26, ["#fbe4bc", "#d89a62", "#b8763e"], 16, 337);
  ctx.fillStyle = "rgba(120,64,28,0.35)"; ctx.beginPath(); ctx.ellipse(-7, -60, 5, 3, 0.4, 0, 7); ctx.fill();
  ctx.fillStyle = "rgba(255,214,150,0.4)"; ctx.beginPath(); ctx.ellipse(6, -66, 4.6, 3.4, -0.3, 0, 7); ctx.fill();
  ctx.restore();
  modeledShade(ctx, 0, -64, 13, 13, true);
  ctx.fillStyle = "#e8e2d2";
  ctx.beginPath(); ctx.moveTo(-10, -58); ctx.quadraticCurveTo(-9, -46, -4, -43); ctx.lineTo(-2, -47); ctx.lineTo(1, -42.5); ctx.lineTo(4, -47); ctx.lineTo(7, -43.5); ctx.quadraticCurveTo(10, -48, 9.5, -58); ctx.quadraticCurveTo(0, -52, -10, -58); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(150,142,120,0.8)"; ctx.lineWidth = 1.2;
  [-7, -4, -1, 2, 5, 8].forEach(bx => { ctx.beginPath(); ctx.moveTo(bx, -55); ctx.quadraticCurveTo(bx + 1, -49, bx - 0.5, -44.5); ctx.stroke(); });
  ctx.strokeStyle = "rgba(255,255,250,0.7)";
  [-5.5, 0.5, 6.5].forEach(bx => { ctx.beginPath(); ctx.moveTo(bx, -55); ctx.lineTo(bx + 0.5, -46); ctx.stroke(); });
  ctx.strokeStyle = "#e8e2d2"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(1, -60); ctx.quadraticCurveTo(4.5, -58.5, 7.5, -60.5); ctx.stroke();
  // hat + scarf with shading and fringe
  const hatG = ctx.createLinearGradient(-10, -92, 10, -78); hatG.addColorStop(0, "#d84a3a"); hatG.addColorStop(1, "#8e2418");
  ctx.fillStyle = hatG;
  ctx.beginPath(); ctx.moveTo(-9, -80); ctx.lineTo(-8, -91); ctx.quadraticCurveTo(0, -94.5, 8, -91); ctx.lineTo(9, -80); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#a83226"; ctx.beginPath(); ctx.ellipse(0, -79.5, 15.5, 3.6, 0, 0, 7); ctx.fill();
  ctx.fillStyle = "rgba(255,220,170,0.35)"; ctx.beginPath(); ctx.ellipse(-3, -88, 5, 2.4, -0.2, 0, 7); ctx.fill();
  const scarfG = ctx.createLinearGradient(-14, -56, 14, -48); scarfG.addColorStop(0, "#2e8b8b"); scarfG.addColorStop(1, "#1c5a5e");
  ctx.fillStyle = scarfG;
  ctx.beginPath(); ctx.moveTo(-13, -55); ctx.quadraticCurveTo(0, -50.5, 13, -55); ctx.lineTo(13, -49); ctx.quadraticCurveTo(0, -45, -13, -49); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#256e6e"; ctx.beginPath(); ctx.moveTo(6, -50); ctx.lineTo(12, -50); ctx.lineTo(11, -34); ctx.lineTo(7, -36.5); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "#3aa8a8"; ctx.lineWidth = 1.2;
  [7.5, 9.5, 11].forEach(fx => { ctx.beginPath(); ctx.moveTo(fx, -35); ctx.lineTo(fx - 0.5, -31.5); ctx.stroke(); });
  // arms + lantern with modeled glass and handle
  ctx.lineCap = "round";
  ctx.strokeStyle = "#243c56"; ctx.lineWidth = 8;
  const armY = o.raisesLantern ? -78 : -46;
  ctx.beginPath(); ctx.moveTo(12, -48); ctx.lineTo(26, armY); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-12, -48); ctx.lineTo(-20, -30); ctx.stroke();
  ctx.strokeStyle = "#41658a"; ctx.lineWidth = 4.6;
  ctx.beginPath(); ctx.moveTo(12, -49); ctx.lineTo(25, armY - 1); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-12, -49); ctx.lineTo(-19.5, -31); ctx.stroke();
  ctx.fillStyle = "#e8b47e"; ctx.beginPath(); ctx.arc(26.5, armY, 3.4, 0, 7); ctx.fill();
  ctx.strokeStyle = "#8a6d14"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(27, armY - 5, 4.6, Math.PI, 0); ctx.stroke();
  const lampG = ctx.createLinearGradient(21, armY - 4, 33, armY + 12); lampG.addColorStop(0, "#f6c84e"); lampG.addColorStop(1, "#b87a1c");
  ctx.fillStyle = lampG; ctx.fillRect(21, armY - 4, 12, 15);
  ctx.fillStyle = "#ffe9a8"; ctx.fillRect(24, armY - 1, 6, 9);
  ctx.fillStyle = "rgba(255,255,240,0.9)"; ctx.beginPath(); ctx.ellipse(27, armY + 4, 1.8, 3, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = "#5a4410"; ctx.lineWidth = 1.3; ctx.strokeRect(21, armY - 4, 12, 15);
  lightPool(ctx, 27, armY + 3, 52, "rgba(255,205,100,0.5)");
  ctx.fillStyle = "#22304f"; ctx.beginPath(); ctx.ellipse(5, -66, 1.9, 2.3, 0, 0, 7); ctx.fill();
  ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(5.7, -66.8, 0.7, 0, 7); ctx.fill();
  ctx.strokeStyle = "rgba(90,50,20,0.8)"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(1.5, -69.5); ctx.quadraticCurveTo(5, -70.5, 8.5, -69.5); ctx.stroke();
  ctx.fillStyle = "rgba(200,110,70,0.5)"; ctx.beginPath(); ctx.ellipse(9, -61.5, 2.6, 1.8, 0, 0, 7); ctx.fill();
  if (o.holdsOilCan) { ctx.fillStyle = "#8a5a2b"; ctx.fillRect(-27, -34, 11, 17); ctx.fillStyle = "#f2c14e"; ctx.fillRect(-23.5, -37.5, 4, 4); ctx.strokeStyle = "#5a4410"; ctx.lineWidth = 1.2; ctx.strokeRect(-27, -34, 11, 17); }
  ctx.restore();
}
function drawGull(ctx, x, y, s, opts) {
  const o = opts || {};
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  groundShadow(ctx, 0, 2, 26);
  ctx.fillStyle = "rgba(4,6,16,0.3)"; ctx.beginPath(); ctx.ellipse(1, 2.5, 17, 3.6, 0, 0, 7); ctx.fill();
  // tail: separate feather blades, dark tips
  ctx.fillStyle = "#eef2f8";
  [[-38, -24], [-40, -18], [-38, -12]].forEach((tp, i) => {
    ctx.beginPath(); ctx.moveTo(-20, -15 + i * 1.5); ctx.lineTo(tp[0], tp[1]); ctx.lineTo(tp[0] + 5, tp[1] + 3.4); ctx.closePath(); ctx.fill();
  });
  ctx.fillStyle = "#22304f";
  ctx.beginPath(); ctx.moveTo(-38, -24); ctx.lineTo(-42, -25.5); ctx.lineTo(-36, -20.5); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-40, -18); ctx.lineTo(-44, -18.5); ctx.lineTo(-38, -14.5); ctx.closePath(); ctx.fill();
  // body: layered plumage — mantle, scalloped breast, modeled shade
  const gullG = ctx.createLinearGradient(0, -30, 0, -1); gullG.addColorStop(0, "#ffffff"); gullG.addColorStop(0.6, "#e4eaf4"); gullG.addColorStop(1, "#aebdd2");
  ctx.fillStyle = gullG; ctx.beginPath(); ctx.ellipse(0, -14, 24, 13, 0, 0, 7); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, -14, 24, 13, 0, 0, 7); ctx.clip();
  valueMottle(ctx, -24, -27, 48, 26, ["#ffffff", "#c8d2e2", "#93a6c2"], 30, 349);
  featherScallops(ctx, -2, -19, 34, 3, 353);
  ctx.restore();
  modeledShade(ctx, 0, -14, 24, 13, true);
  // folded wing: modeled blade with primary feather separations
  const wingG = ctx.createLinearGradient(-22, -26, 8, -6); wingG.addColorStop(0, "#dfe7f2"); wingG.addColorStop(1, "#8fa3c0");
  ctx.fillStyle = wingG;
  ctx.beginPath(); ctx.moveTo(8, -22); ctx.quadraticCurveTo(-12, -28, -26, -19); ctx.quadraticCurveTo(-16, -9, 2, -8.5); ctx.quadraticCurveTo(9, -14, 8, -22); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(90,110,145,0.75)"; ctx.lineWidth = 1.4;
  [[-24, -18, -12, -12], [-20, -21, -8, -13], [-15, -24, -4, -14]].forEach(f => { ctx.beginPath(); ctx.moveTo(f[0], f[1]); ctx.quadraticCurveTo((f[0] + f[2]) / 2, f[1] + 3, f[2], f[3]); ctx.stroke(); });
  ctx.strokeStyle = "rgba(255,255,255,0.7)"; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(7, -22.5); ctx.quadraticCurveTo(-10, -28.5, -24, -20); ctx.stroke();
  // head: crest feathers, modeled beak with nostril + tip spot
  ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(22, -24, 10, 0, 7); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(22, -24, 10, 0, 7); ctx.clip();
  valueMottle(ctx, 12, -34, 20, 20, ["#ffffff", "#ccd6e6"], 12, 359); ctx.restore();
  modeledShade(ctx, 22, -24, 10, 10, true);
  ctx.strokeStyle = "#f4f6fa"; ctx.lineWidth = 2; ctx.lineCap = "round";
  [[20, -33, 15, -41], [23, -34, 20, -42.5], [26, -33, 25, -41]].forEach(cf => { ctx.beginPath(); ctx.moveTo(cf[0], cf[1]); ctx.quadraticCurveTo(cf[0] - 1.5, (cf[1] + cf[3]) / 2, cf[2], cf[3]); ctx.stroke(); });
  const beakG = ctx.createLinearGradient(30, -26, 46, -18); beakG.addColorStop(0, "#f6b84e"); beakG.addColorStop(1, "#d67e1e");
  ctx.fillStyle = beakG;
  ctx.beginPath(); ctx.moveTo(30, -26); ctx.quadraticCurveTo(40, -24, 46, -20.5); ctx.quadraticCurveTo(38, -18.5, 30, -18.8); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(150,84,16,0.7)"; ctx.lineWidth = 1.1;
  ctx.beginPath(); ctx.moveTo(31, -22.4); ctx.quadraticCurveTo(39, -21.6, 45, -20.6); ctx.stroke();
  ctx.fillStyle = "#c0392b"; ctx.beginPath(); ctx.ellipse(41.5, -20.2, 1.7, 1.1, 0.3, 0, 7); ctx.fill();
  ctx.fillStyle = "rgba(120,64,10,0.8)"; ctx.beginPath(); ctx.ellipse(33.5, -24.4, 1.5, 0.8, 0.4, 0, 7); ctx.fill();
  ctx.fillStyle = "#22304f"; ctx.beginPath(); ctx.ellipse(24, -26, 2, 2.4, 0, 0, 7); ctx.fill();
  ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(24.7, -26.8, 0.75, 0, 7); ctx.fill();
  ctx.strokeStyle = "#f2a541"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(24, -26, 3.4, 0, 7); ctx.stroke();
  // legs + webbed feet
  ctx.strokeStyle = "#e8913a"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-2, -3); ctx.lineTo(-2, 1.5); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(6, -3); ctx.lineTo(6, 1.5); ctx.stroke();
  ctx.fillStyle = "#f2a541";
  ctx.beginPath(); ctx.moveTo(-2, 1.5); ctx.lineTo(-6, 2.6); ctx.lineTo(-1, 2.8); ctx.lineTo(2, 2.4); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(6, 1.5); ctx.lineTo(2.5, 2.6); ctx.lineTo(7, 2.8); ctx.lineTo(10, 2.3); ctx.closePath(); ctx.fill();
  if (o.holdsKey) {
    ctx.strokeStyle = "#c9a227"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(40, -13, 4.2, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(43, -10); ctx.lineTo(50, -4); ctx.stroke();
    ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(48, -6); ctx.lineTo(51, -6.5); ctx.stroke();
    ctx.strokeStyle = "rgba(255,244,200,0.85)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(38.6, -14.4, 2.2, 2.6, 4.4); ctx.stroke();
  }
  if (o.wearsButton) {
    const btnG = ctx.createRadialGradient(6.4, -17.6, 1, 8, -16, 6); btnG.addColorStop(0, "#ffe9a8"); btnG.addColorStop(1, "#a87e14");
    ctx.fillStyle = btnG; ctx.beginPath(); ctx.arc(8, -16, 5.6, 0, 7); ctx.fill();
    ctx.strokeStyle = "#8a6d14"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.arc(8, -16, 4.2, 0, 7); ctx.stroke();
    ctx.fillStyle = "#6e5510"; [[6.6, -17.4], [9.4, -17.4], [6.6, -14.6], [9.4, -14.6]].forEach(hp => { ctx.beginPath(); ctx.arc(hp[0], hp[1], 0.75, 0, 7); ctx.fill(); });
  }
  if (o.carriesFishbone) {
    ctx.strokeStyle = "#e8e2d2"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(38, -16); ctx.lineTo(54, -11.5); ctx.stroke();
    [-4, -1.5, 1.5, 4].forEach(dy => { ctx.beginPath(); ctx.moveTo(45, -13.8); ctx.lineTo(49.5, -13.8 + dy); ctx.stroke(); });
    ctx.beginPath(); ctx.moveTo(54, -11.5); ctx.lineTo(58, -15); ctx.lineTo(58, -8.5); ctx.closePath(); ctx.fillStyle = "#e8e2d2"; ctx.fill();
  }
  ctx.restore();
}
