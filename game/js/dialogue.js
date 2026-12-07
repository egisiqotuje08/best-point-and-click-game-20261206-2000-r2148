// dialogue.js — speaker badge, typewriter line, Bram reaction strip
"use strict";
function drawDialogue(ctx, state) {
  const d = state.dialogue; if (!d) return;
  const x = 360, y = 612, w = 900, h = 74;
  paperPanel(ctx, x, y, w, h, 401);
  const badgeG = ctx.createLinearGradient(x + 14, y + 12, x + 134, y + 38); badgeG.addColorStop(0, "#d84a3a"); badgeG.addColorStop(1, "#8e2418");
  ctx.fillStyle = badgeG; ctx.beginPath(); ctx.roundRect(x + 14, y + 12, 120, 26, 6); ctx.fill();
  ctx.strokeStyle = "#5a1408"; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = "#fff"; ctx.font = "bold 19px sans-serif"; ctx.textAlign = "center";
  ctx.fillText(d.speaker, x + 74, y + 32);
  const shown = d.line.slice(0, Math.min(d.line.length, 8 + (d.t || 999)));
  ctx.fillStyle = "#2b2110"; ctx.font = "26px sans-serif"; ctx.textAlign = "left";
  wrapText(ctx, shown, x + 150, y + 34, w - 170, 28);
}
function wrapText(ctx, text, x, y, maxW, lh) {
  const words = text.split(" "); let line = "", yy = y;
  words.forEach(wd => {
    const test = line ? line + " " + wd : wd;
    if (ctx.measureText(test).width > maxW && line) { ctx.fillText(line, x, yy); line = wd; yy += lh; }
    else line = test;
  });
  if (line) ctx.fillText(line, x, yy);
}
function drawBramReaction(ctx, state, x, y) {
  if (!state.bramReaction) return;
  paperPanel(ctx, x, y, 430, 54, 409);
  ctx.fillStyle = "#1c4a4a"; ctx.font = "20px sans-serif"; ctx.textAlign = "left";
  wrapText(ctx, "Bram: " + state.bramReaction, x + 12, y + 24, 406, 23);
}
