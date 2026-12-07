// keeper-notes.js — Bram's pinned notes: two short rows, read at a glance
"use strict";
function keeperNotesFor(state) {
  const notes = [];
  if (state.route === "fish") notes.push("fed gull escorts");
  else if (state.route === "button") notes.push("traded gull guards");
  else notes.push("shine wins keys");
  notes.push(state.reefMarked ? "reef X marked" : state.tideRead ? "tide read" : "paw → reef");
  return notes;
}
function drawKeeperNotes(ctx, state, x, y) {
  const notes = keeperNotesFor(state);
  paperPanel(ctx, x, y, 204, 56, 521);
  ctx.fillStyle = "#c0392b"; ctx.beginPath(); ctx.arc(x + 102, y + 7, 4.4, 0, 7); ctx.fill();
  ctx.fillStyle = "rgba(255,220,200,0.85)"; ctx.beginPath(); ctx.arc(x + 100.6, y + 5.6, 1.5, 0, 7); ctx.fill();
  ctx.font = "bold 16.5px sans-serif"; ctx.textAlign = "left";
  notes.forEach((n, i) => {
    ctx.fillStyle = "#8a6d14"; ctx.beginPath(); ctx.arc(x + 16, y + 22 + i * 22, 3, 0, 7); ctx.fill();
    ctx.fillStyle = "#22304f"; ctx.fillText(n, x + 26, y + 27 + i * 22);
  });
}
