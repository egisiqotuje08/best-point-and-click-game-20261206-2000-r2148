// hotspots.js — three verbs in one bottom bar; brass dots mark the props, hover lights its verb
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
function verbBarRects(state) {
  const hs = hotspotsForScene(state);
  const bw = 272, bh = 40, gap = 12, y = 664;
  const total = hs.length * bw + (hs.length - 1) * gap;
  const x0 = 640 - total / 2 + 90;
  return hs.map((h, i) => ({ id: h.id, verb: heldVerbFor(state, h.verb), x: x0 + i * (bw + gap), y, w: bw, h: bh }));
}
function verbBarHit(state, mx, my) {
  const r = verbBarRects(state).find(b => mx >= b.x && mx <= b.x + b.w && my >= b.y && my <= b.y + b.h);
  return r ? hotspotsForScene(state).find(h => h.id === r.id) : null;
}
function drawHotspotDots(ctx, state, hoverId) {
  hotspotsForScene(state).forEach(h => {
    const on = hoverId === h.id;
    const r = on ? 8 : 5;
    ctx.fillStyle = on ? "rgba(246,200,78,0.35)" : "rgba(201,162,39,0.22)";
    ctx.beginPath(); ctx.arc(h.x, h.y + 34, r + 7, 0, 7); ctx.fill();
    ctx.fillStyle = "#c9a227"; ctx.beginPath(); ctx.arc(h.x, h.y + 34, r, 0, 7); ctx.fill();
    ctx.strokeStyle = "#5a4410"; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.fillStyle = "rgba(255,244,200,0.9)"; ctx.beginPath(); ctx.arc(h.x - r * 0.3, h.y + 34 - r * 0.3, r * 0.32, 0, 7); ctx.fill();
  });
}
function drawVerbBar(ctx, state, hoverId) {
  verbBarRects(state).forEach(b => {
    const on = hoverId === b.id;
    const g = ctx.createLinearGradient(b.x, b.y, b.x, b.y + b.h);
    if (on) { g.addColorStop(0, "#f6c84e"); g.addColorStop(1, "#c98f1c"); }
    else { g.addColorStop(0, "rgba(248,238,214,0.96)"); g.addColorStop(1, "rgba(228,208,168,0.96)"); }
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.roundRect(b.x, b.y, b.w, b.h, 10); ctx.fill();
    ctx.strokeStyle = on ? "#5a4410" : "#8a6d14"; ctx.lineWidth = on ? 2.6 : 1.8; ctx.stroke();
    ctx.fillStyle = "#c9a227"; ctx.beginPath(); ctx.arc(b.x + 14, b.y + b.h / 2, 3.2, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(b.x + b.w - 14, b.y + b.h / 2, 3.2, 0, 7); ctx.fill();
    ctx.fillStyle = "#2b2110"; ctx.font = "bold 19px sans-serif"; ctx.textAlign = "center";
    ctx.fillText(b.verb, b.x + b.w / 2, b.y + 27);
  });
}
function drawCursorChip(ctx, state, mx, my) {
  const h = hotspotsForScene(state).find(hs => Math.abs(mx - hs.x) < 90 && Math.abs(my - hs.y) < 40) || verbBarHit(state, mx, my);
  ctx.strokeStyle = h ? "rgba(246,200,78,0.95)" : "rgba(244,236,210,0.55)"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(mx, my, h ? 11 : 7, 0, 7); ctx.stroke();
  ctx.fillStyle = h ? "#f6c84e" : "rgba(244,236,210,0.8)"; ctx.beginPath(); ctx.arc(mx, my, 2.2, 0, 7); ctx.fill();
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
    if (id === "lamp") {
      if (state.lampChoice === "wick" && state.coursePlotted && !state.pawShadowTrimmed) return trimWickByPawShadow(state);
      return lightTheLamp(state);
    }
  }
  if (id === "ship") return say(state, "Nori", state.ending === "safe" ? "She rides the sparkling channel home." : "She scrapes past the reef — close. The tide and the stars knew better.");
  if (id === "gull") return say(state, "Gull", state.route === "fish" ? "Kraw! (Escort duty done. Fishbone kept as wages.)" : "Kraw! (Medal polished. Guard duty done.)");
  if (id === "bram") return say(state, "Bram", bramGreeting(state));
  return null;
}
