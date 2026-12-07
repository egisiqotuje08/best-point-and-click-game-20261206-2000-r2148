// scene-end.js — the lit beam, the cat silhouette on the sea, route callbacks
"use strict";
function routeCallback(ctx, state) {
  if (state.route === "fish") {
    drawGull(ctx, 900, 300, 2.15, { carriesFishbone: true });
    ctx.fillStyle = "rgba(160,200,255,0.5)";
    for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(820 + i * 44, 566, 8, 4.6, 0.3, 0, 7); ctx.fill(); }
  } else if (state.route === "button") {
    drawGull(ctx, 900, 300, 2.15, { wearsButton: true });
    ctx.fillStyle = "#fff3c4"; ctx.beginPath(); ctx.arc(916, 270, 4, 0, 7); ctx.fill();
    ctx.strokeStyle = "rgba(255,243,196,0.85)"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(916, 270); ctx.lineTo(960, 230); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(916, 270); ctx.lineTo(872, 238); ctx.stroke();
  }
}
function paintEndingScene(ctx, state) {
  paintNightSky(ctx, 1280, 430);
  drawCatConstellation(ctx, 640, 188, 1.72);
  paintSea(ctx, 1280, 430, 150, 1085);
  woodGrain(ctx, 0, 540, 1280, 180, "#5d3a20", 3);
  drawLighthouse(ctx, 980, 560, true);
  const beamState = beamStateFor(state);
  if (beamState === "flicker") {
    const b1 = ctx.createLinearGradient(1026, 190, 300, 480);
    b1.addColorStop(0, "rgba(255,224,150,0.42)"); b1.addColorStop(1, "rgba(255,224,150,0.04)");
    ctx.fillStyle = b1; ctx.beginPath(); ctx.moveTo(1026, 176); ctx.lineTo(238, 408); ctx.lineTo(318, 492); ctx.closePath(); ctx.fill();
    const b2 = ctx.createLinearGradient(1026, 190, 300, 480);
    b2.addColorStop(0, "rgba(190,215,255,0.30)"); b2.addColorStop(1, "rgba(190,215,255,0.03)");
    ctx.fillStyle = b2; ctx.beginPath(); ctx.moveTo(1026, 188); ctx.lineTo(330, 500); ctx.lineTo(392, 548); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#ffe9a8"; [[760, 300], [640, 352], [520, 402], [860, 268], [440, 452]].forEach(p => { ctx.beginPath(); ctx.arc(p[0], p[1], 2.6, 0, 7); ctx.fill(); });
  } else {
    const beam = ctx.createLinearGradient(1026, 190, 300, 480);
    if (beamState === "flicker-trimmed") { beam.addColorStop(0, "rgba(255,236,180,0.62)"); beam.addColorStop(1, "rgba(255,224,150,0.06)"); }
    else { beam.addColorStop(0, "rgba(255,210,120,0.58)"); beam.addColorStop(1, "rgba(255,205,110,0.06)"); }
    ctx.fillStyle = beam;
    ctx.beginPath(); ctx.moveTo(1026, 180); ctx.lineTo(240, 420); ctx.lineTo(360, 540); ctx.closePath(); ctx.fill();
    if (beamState === "flicker-trimmed") { ctx.fillStyle = "#ffe9a8"; [[700, 330], [560, 388]].forEach(p => { ctx.beginPath(); ctx.arc(p[0], p[1], 2.2, 0, 7); ctx.fill(); }); }
  }
  drawBeamCatSilhouette(ctx, 350, 508, 1.25);
  if (state.tideRead) {
    ctx.fillStyle = "rgba(255,243,196,0.85)";
    for (let i = 0; i < 10; i++) { ctx.beginPath(); ctx.arc(300 + i * 52, 512 - Math.sin(i / 2) * 18, 3.2, 0, 7); ctx.fill(); }
  }
  ctx.fillStyle = "#2b3350"; ctx.fillRect(690, 462, 74, 18);
  ctx.fillStyle = "#e8e2d2"; ctx.beginPath(); ctx.moveTo(726, 462); ctx.lineTo(726, 424); ctx.lineTo(754, 462); ctx.closePath(); ctx.fill();
  drawSignalFlags(ctx, 696, 440, state.ending === "safe");
  if (state.reefMarked) {
    ctx.strokeStyle = "#c0392b"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(790, 470); ctx.lineTo(812, 492); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(812, 470); ctx.lineTo(790, 492); ctx.stroke();
  }
  cottage(ctx, 60, 560);
  lanternPost(ctx, 520, 560);
  drawBram(ctx, 300, 560, 2.1, { raisesLantern: true, holdsOilCan: state.lampChoice === "oil" });
  routeCallback(ctx, state);
  drawNori(ctx, 430, 560, 2.65, { holdsWickTool: state.lampChoice === "wick" });
  paperPanel(ctx, 470, 52, 340, 42, 503);
  ctx.fillStyle = "#3a2c10"; ctx.font = "bold 21px sans-serif"; ctx.textAlign = "center";
  ctx.fillText(state.ending === "safe" ? "SAFE WATER — SHE'S HOME" : "NEAR MISS — SHE SCRAPES BY", 640, 80);
  brushStrokes(ctx, 0, 0, 1280, 430, ["#3a5a9e", "#5a7ec2", "#7fa8d8"], 300, 73, 44);
  dustMotes(ctx, 1280, 560, 109); ditherOverlay(ctx, 1280, 720, 113);
  brushStrokes(ctx, 0, 430, 1280, 150, ["#2c5a9e", "#7fa8d8"], 110, 79, 60);
  fogBand(ctx, 1280, 396, 60, 0.14);
  foregroundPosts(ctx, 1280, 720);
  atmosphericWash(ctx, 1280, 720, 1026, 190);
  paintVignette(ctx, 1280, 720);
}
