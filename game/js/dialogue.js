// dialogue.js — one line in the bottom band: speaker badge + fitted typewriter text
"use strict";
function drawDialogue(ctx, state) {
  const d = state.dialogue; if (!d) return;
  const x = 14, y = 614, w = 1252, h = 42;
  paperPanel(ctx, x, y, w, h, 401);
  const badgeG = ctx.createLinearGradient(x + 10, y + 8, x + 110, y + 34); badgeG.addColorStop(0, "#d84a3a"); badgeG.addColorStop(1, "#8e2418");
  ctx.fillStyle = badgeG; ctx.beginPath(); ctx.roundRect(x + 10, y + 8, 100, 26, 6); ctx.fill();
  ctx.strokeStyle = "#5a1408"; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = "#fff"; ctx.font = "bold 17px sans-serif"; ctx.textAlign = "center";
  ctx.fillText(d.speaker, x + 60, y + 27);
  let shown = d.line.slice(0, Math.min(d.line.length, 8 + (d.t || 999)));
  ctx.fillStyle = "#2b2110"; ctx.textAlign = "left";
  let size = 23;
  ctx.font = size + "px sans-serif";
  while (size > 15 && ctx.measureText(shown).width > w - 140) { size -= 1; ctx.font = size + "px sans-serif"; }
  while (shown.length > 8 && ctx.measureText(shown).width > w - 140) shown = shown.slice(0, -2);
  if (shown.length < d.line.length && (d.t || 999) >= 999) shown = shown.slice(0, -1) + "…";
  ctx.fillText(shown, x + 124, y + 29);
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
  // r18: Bram answers in the dialogue line and the raised lantern, not a second panel.
  return;
}
