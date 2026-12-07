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
  paperPanel(ctx, x, y, 252, 30 + notes.length * 30, 521);
  ctx.fillStyle = "#c0392b"; ctx.beginPath(); ctx.arc(x + 126, y + 8, 5, 0, 7); ctx.fill();
  ctx.fillStyle = "rgba(255,220,200,0.85)"; ctx.beginPath(); ctx.arc(x + 124.4, y + 6.4, 1.7, 0, 7); ctx.fill();
  ctx.fillStyle = "#22304f"; ctx.font = "bold 20px sans-serif"; ctx.textAlign = "left";
  ctx.fillText("Keeper's notes", x + 14, y + 26);
  ctx.font = "20px sans-serif";
  notes.forEach((n, i) => ctx.fillText("• " + n, x + 14, y + 58 + i * 30));
}
