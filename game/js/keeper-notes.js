// keeper-notes.js — Bram's pinned notes, three rows max, readable at a glance
"use strict";
function keeperNotesFor(state) {
  const notes = ["shine wins keys"];
  if (state.route === "fish") notes.push("fed gull escorts");
  else if (state.route === "button") notes.push("traded gull guards");
  else notes.push("sight, then plot");
  notes.push(state.reefMarked ? "reef X marked" : "paw points to reef");
  return notes;
}
function drawKeeperNotes(ctx, state, x, y) {
  const notes = keeperNotesFor(state);
  ctx.fillStyle = "rgba(244,236,210,0.94)"; ctx.fillRect(x, y, 252, 30 + notes.length * 30);
  ctx.strokeStyle = "#8a6d14"; ctx.lineWidth = 2; ctx.strokeRect(x, y, 252, 30 + notes.length * 30);
  ctx.fillStyle = "#c0392b"; ctx.beginPath(); ctx.arc(x + 126, y + 8, 5, 0, 7); ctx.fill();
  ctx.fillStyle = "#22304f"; ctx.font = "bold 20px sans-serif"; ctx.textAlign = "left";
  ctx.fillText("Keeper's notes", x + 14, y + 26);
  ctx.font = "20px sans-serif";
  notes.forEach((n, i) => ctx.fillText("• " + n, x + 14, y + 58 + i * 30));
}
