// hotspots.js — exactly three readable verb pills per frame, cursor chip says the verb
"use strict";
function hotspotsForScene(state) {
  if (state.scene === "harbor") {
    if (!state.hasKey) return [
      { id: "gull", verb: state.inventory.includes("fish") ? "Feed the Gull" : state.inventory.includes("button") ? "Trade the Button" : "Talk to Gull", x: 838, y: 262, walkX: 790, walkY: 560 },
      { id: "bram", verb: "Talk to Bram", x: 262, y: 300, walkX: 330, walkY: 560 },
      { id: "door", verb: "Open Lamp Room Door", x: 1024, y: 420, walkX: 980, walkY: 560 }
    ];
    return [
      { id: "door", verb: "Open Lamp Room Door", x: 1024, y: 420, walkX: 980, walkY: 560 },
      { id: "bram", verb: "Talk to Bram", x: 262, y: 300, walkX: 330, walkY: 560 },
      { id: "bucket", verb: "Look in Bucket", x: 640, y: 470, walkX: 620, walkY: 560 }
    ];
  }
  if (state.scene === "nook") return [
    { id: "oil", verb: state.route === "fish" ? "Follow Pawprints to Oil" : "Open Glinting Drawer", x: 800, y: 440, walkX: 780, walkY: 560 },
    { id: "wick", verb: "Take Spare Wick", x: 300, y: 396, walkX: 350, walkY: 560 },
    { id: "stairs", verb: "Climb to Lamp Room", x: 1080, y: 380, walkX: 1020, walkY: 560 }
  ];
  if (state.scene === "lamp") return [
    { id: "telescope", verb: "Use Telescope", x: 880, y: 300, walkX: 840, walkY: 560 },
    { id: "chart", verb: "Plot the Course", x: 480, y: 342, walkX: 540, walkY: 560 },
    { id: "lamp", verb: "Light the Lamp", x: 700, y: 208, walkX: 700, walkY: 560 }
  ];
  return [
    { id: "ship", verb: "Watch the Ship", x: 640, y: 330, walkX: 640, walkY: 560 },
    { id: "bram", verb: "Talk to Bram", x: 300, y: 430, walkX: 360, walkY: 560 },
    { id: "gull", verb: "Thank the Gull", x: 900, y: 300, walkX: 860, walkY: 560 }
  ];
}
function drawVerbPills(ctx, state, hoverId) {
  hotspotsForScene(state).forEach(h => {
    if (hoverId === h.id) return;
    ctx.font = "bold 20px sans-serif";
    const w = ctx.measureText(h.verb).width + 30;
    const x = h.x - w / 2, y = h.y - 20;
    // aged-paper pill, brass rim: readable like a keeper's tag, not a HUD chip
    const pillG = ctx.createLinearGradient(x, y, x, y + 40);
    pillG.addColorStop(0, "rgba(248,238,214,0.95)"); pillG.addColorStop(1, "rgba(228,208,168,0.95)");
    ctx.fillStyle = pillG;
    ctx.beginPath(); ctx.roundRect(x, y, w, 40, 20); ctx.fill();
    ctx.strokeStyle = "#8a6d14"; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = "#c9a227"; ctx.beginPath(); ctx.arc(x + 12, y + 20, 3, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(x + w - 12, y + 20, 3, 0, 7); ctx.fill();
    ctx.fillStyle = "#2b2110";
    ctx.textAlign = "center"; ctx.fillText(h.verb, h.x, y + 28);
    ctx.strokeStyle = "rgba(138,109,20,0.75)"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(h.x, y + 40); ctx.lineTo(h.x, h.y + 30); ctx.stroke();
    ctx.fillStyle = "#c9a227"; ctx.beginPath(); ctx.arc(h.x, h.y + 34, 4, 0, 7); ctx.fill();
    ctx.fillStyle = "rgba(255,244,200,0.85)"; ctx.beginPath(); ctx.arc(h.x - 1.2, h.y + 32.8, 1.4, 0, 7); ctx.fill();
  });
}
function drawCursorChip(ctx, state, mx, my) {
  const h = hotspotsForScene(state).find(hs => Math.abs(mx - hs.x) < 90 && Math.abs(my - hs.y) < 40);
  const label = h ? heldVerbFor(state, h.verb) : "Walk";
  ctx.font = "bold 20px sans-serif";
  const w = ctx.measureText(label).width + 44;
  ctx.fillStyle = "#f2c14e"; ctx.beginPath(); ctx.roundRect(mx + 16, my + 16, w, 34, 17); ctx.fill();
  ctx.fillStyle = "#22304f"; ctx.textAlign = "left"; ctx.fillText("🐾 " + label, mx + 28, my + 39);
  return h ? h.id : null;
}
function runHotspot(state, id) {
  if (state.scene === "harbor") {
    if (id === "gull") return state.inventory.includes("fish") ? feedGullForKey(state) : state.inventory.includes("button") ? tradeButtonForKey(state) : say(state, "Gull", "Kraw! (She eyes your empty paws. Shine, cat. The logbook knows.)");
    if (id === "bram") return say(state, "Bram", bramGreeting(state));
    if (id === "door") return openLampDoor(state);
    if (id === "bucket") return lookInBucket(state);
  }
  if (state.scene === "nook") {
    if (id === "oil") return takeOilCan(state);
    if (id === "wick") return takeSpareWick(state);
    if (id === "stairs") return state.lampChoice ? enterLampRoom(state) : say(state, "Bram", "Empty paws won't light her, cat. Oil or wick — choose one, and choose like you mean it.");
  }
  if (state.scene === "lamp") {
    if (id === "telescope") return lookThroughTelescope(state);
    if (id === "chart") return plotShipsCourse(state);
    if (id === "lamp") return lightTheLamp(state);
  }
  if (id === "ship") return say(state, "Nori", state.ending === "safe" ? "She rides the sparkling channel home." : "She scrapes past the reef — close. The tide and the stars knew better.");
  if (id === "gull") return say(state, "Gull", state.route === "fish" ? "Kraw! (Escort duty done. Fishbone kept as wages.)" : "Kraw! (Medal polished. Guard duty done.)");
  if (id === "bram") return say(state, "Bram", bramGreeting(state));
  return null;
}
