// dialogue.js — speaker badge, typewriter line, Bram reaction strip
"use strict";
function drawDialogue(ctx, state) {
  const d = state.dialogue; if (!d) return;
  const x = 360, y = 612, w = 900, h = 74;
  ctx.fillStyle = "rgba(8,12,28,0.88)"; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = "rgba(255,220,140,0.5)"; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = "#c0392b"; ctx.fillRect(x + 14, y + 12, 120, 26);
  ctx.fillStyle = "#fff"; ctx.font = "bold 19px sans-serif"; ctx.textAlign = "center";
  ctx.fillText(d.speaker, x + 74, y + 32);
  const shown = d.line.slice(0, Math.min(d.line.length, 8 + (d.t || 999)));
  ctx.fillStyle = "#f4ecd2"; ctx.font = "26px sans-serif"; ctx.textAlign = "left";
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
  ctx.fillStyle = "rgba(8,12,28,0.85)"; ctx.fillRect(x, y, 430, 54);
  ctx.strokeStyle = "rgba(46,139,139,0.7)"; ctx.lineWidth = 2; ctx.strokeRect(x, y, 430, 54);
  ctx.fillStyle = "#bfe8e8"; ctx.font = "20px sans-serif"; ctx.textAlign = "left";
  wrapText(ctx, "Bram: " + state.bramReaction, x + 12, y + 24, 406, 23);
}
