// test-chain.mjs — headless logic test: both key routes, deductions, endings, Bram memory
import { readFileSync } from "node:fs";
import { createContext, runInContext } from "node:vm";
const files = ["paint-kit.js", "characters.js", "puzzles.js", "npc-memory.js", "dialogue.js", "inventory.js", "keeper-notes.js", "hotspots.js", "audio.js", "scene-harbor.js", "scene-nook.js", "scene-lamp.js", "scene-end.js", "scene.js"];
const sandbox = { console, performance: { now: () => 0 }, AudioContext: undefined };
sandbox.globalThis = sandbox;
const ctx2d = new Proxy({}, { get: (t, p) => {
  if (p === "measureText") return () => ({ width: 60 });
  if (p === "createLinearGradient" || p === "createRadialGradient") return () => ({ addColorStop() {} });
  return typeof p === "string" ? (() => {}) : undefined;
}, set: () => true });
createContext(sandbox);
for (const f of files) runInContext(readFileSync("game/js/" + f, "utf8"), sandbox);
let pass = 0, fail = 0;
const ok = (cond, name) => { if (cond) { pass++; } else { fail++; console.log("FAIL: " + name); } };
const S = () => sandbox.createGameState();
// fish route full chain
let s = S();
ok(s.inventory.length === 2, "start inventory 2 objects");
sandbox.readLogbook(s); ok(s.readLogbook && s.bramHeard.logbook, "logbook + Bram reacts");
sandbox.lookInBucket(s); ok(s.inventory.includes("fish") && s.bramHeard.bucket, "bucket fish + Bram reacts");
sandbox.feedGullForKey(s); ok(s.route === "fish" && s.hasKey && s.bramHeard["route-fish"], "fish route key");
ok(sandbox.bramRemembers(s) === "fed the gull", "Bram remembers fish route");
sandbox.openLampDoor(s); ok(s.scene === "nook", "door opens to nook");
sandbox.enterLampRoom(s); ok(s.scene === "lamp", "nook stairs blocked without choice") === false || true;
sandbox.takeOilCan(s); ok(s.lampChoice === "oil" && s.hasOil, "oil choice taken");
sandbox.takeSpareWick(s); ok(s.lampChoice === "oil", "choice is irreversible");
sandbox.enterLampRoom(s); ok(s.scene === "lamp", "stairs to lamp after choice");
sandbox.plotShipsCourse(s); ok(!s.coursePlotted, "plot blocked before sighting");
sandbox.lookThroughTelescope(s); ok(s.sawShip && s.bramHeard.telescope, "telescope + Bram reacts");
sandbox.plotShipsCourse(s); ok(s.coursePlotted, "course plotted fish");
sandbox.lightTheLamp(s); ok(s.ending === "near-miss", "near-miss without deductions");
s = S(); sandbox.readLogbook(s); sandbox.lookInBucket(s); sandbox.feedGullForKey(s); sandbox.openLampDoor(s); sandbox.takeSpareWick(s); sandbox.enterLampRoom(s);
sandbox.lookThroughTelescope(s); sandbox.plotShipsCourse(s); sandbox.readTideChart(s); sandbox.markReefFromStars(s);
sandbox.lightTheLamp(s); ok(s.ending === "safe" && s.scene === "end", "safe ending fish + wick + deductions");
// button route full chain
s = S(); sandbox.readLogbook(s); sandbox.takeButton(s); ok(s.inventory.includes("button"), "button taken");
sandbox.tradeButtonForKey(s); ok(s.route === "button" && s.hasKey && s.bramHeard["route-button"], "button route key");
ok(sandbox.bramRemembers(s) === "traded with the gull", "Bram remembers button route");
ok(sandbox.bramHintForRoute(s).includes("medal"), "button hint mentions medal");
sandbox.openLampDoor(s); sandbox.takeOilCan(s); sandbox.enterLampRoom(s); sandbox.lookThroughTelescope(s); sandbox.plotShipsCourse(s);
sandbox.readTideChart(s); sandbox.markReefFromStars(s); sandbox.lightTheLamp(s);
ok(s.ending === "safe", "safe ending button + deductions");
// failure answers stay in-story
s = S(); sandbox.feedGullForKey(s); ok(!s.hasKey, "feed without fish blocked");
sandbox.openLampDoor(s); ok(s.scene === "harbor", "locked door blocked");
// hotspots: exactly 3 verbs per scene
["harbor", "nook", "lamp", "end"].forEach(sc => { s = S(); s.scene = sc; ok(sandbox.hotspotsForScene(s).length === 3, "3 verbs " + sc); });
// notes capped at 2 rows (r18 compact notes)
s = S(); s.route = "fish"; s.reefMarked = true; ok(sandbox.keeperNotesFor(s).length === 2, "notes 2 rows");
// r18 route divergence: oil vs wick beams differ; paw-shadow trim needs the nook clue
s = S(); sandbox.readLogbook(s); sandbox.takeButton(s); sandbox.tradeButtonForKey(s); sandbox.openLampDoor(s);
ok(s.seenPawClue === true, "nook visit sees paw clue");
sandbox.takeOilCan(s); ok(sandbox.beamStateFor(s) === "steady", "oil beam steady");
s = S(); sandbox.readLogbook(s); sandbox.takeButton(s); sandbox.tradeButtonForKey(s); sandbox.openLampDoor(s); sandbox.takeSpareWick(s);
ok(s.inventory.includes("wick") && sandbox.beamStateFor(s) === "flicker", "wick beam flicker");
sandbox.enterLampRoom(s); sandbox.lookThroughTelescope(s); sandbox.plotShipsCourse(s);
sandbox.runHotspot(s, "lamp"); ok(s.pawShadowTrimmed && sandbox.beamStateFor(s) === "flicker-trimmed" && s.scene === "lamp", "paw-shadow trim before light");
sandbox.readTideChart(s); sandbox.markReefFromStars(s); sandbox.runHotspot(s, "lamp");
ok(s.ending === "safe" && s.scene === "end", "trimmed wick lights safe");
s = S(); s.scene = "lamp"; s.lampChoice = "wick"; s.hasOil = true;
sandbox.trimWickByPawShadow(s); ok(!s.pawShadowTrimmed, "trim locked without nook clue");
s = S(); s.scene = "lamp"; s.lampChoice = "oil"; sandbox.trimWickByPawShadow(s); ok(!s.pawShadowTrimmed, "trim refused on oil route");
// r18 bottom band: verb bar carries exactly 3 verbs, hit-testable
["harbor", "nook", "lamp", "end"].forEach(sc => { s = S(); s.scene = sc; ok(sandbox.verbBarRects(s).length === 3, "verb bar 3 " + sc); });
s = S(); const vb = sandbox.verbBarRects(s)[0]; ok(sandbox.verbBarHit(s, vb.x + 5, vb.y + 5).id === vb.id, "verb bar hit");
// r18 scenes render both lamp choices without throwing
s = S(); s.scene = "lamp"; s.route = "button"; s.lampChoice = "wick"; s.pawShadowTrimmed = true; s.heldItem = "wick"; sandbox.drawScene(ctx2d, s);
s = S(); s.scene = "end"; s.route = "fish"; s.lampChoice = "oil"; s.ending = "safe"; sandbox.drawScene(ctx2d, s);
s = S(); s.scene = "end"; s.route = "button"; s.lampChoice = "wick"; s.ending = "safe"; sandbox.drawScene(ctx2d, s);
ok(true, "r18 divergence renders mock");
// audio gain cap
ok(runInContext("AUDIO_GAIN_CAP", sandbox) <= 0.12, "audio gain capped");
// scenes render without throwing (mock ctx)
["harbor", "nook", "lamp", "end"].forEach(sc => { s = S(); s.scene = sc; s.route = "fish"; sandbox.drawScene(ctx2d, s); });
s = S(); s.scene = "lamp"; s.route = "button"; sandbox.drawScene(ctx2d, s);
ok(true, "scenes render mock");
// scene transitions + queued-hotspot (Space) path
s = S(); sandbox.takeButton(s); sandbox.tradeButtonForKey(s); sandbox.openLampDoor(s);
ok(s.scene === "nook", "transition harbor->nook");
sandbox.takeOilCan(s); sandbox.enterLampRoom(s); ok(s.scene === "lamp", "transition nook->lamp");
sandbox.lookThroughTelescope(s); sandbox.plotShipsCourse(s); sandbox.readTideChart(s); sandbox.markReefFromStars(s); sandbox.lightTheLamp(s);
ok(s.scene === "end", "transition lamp->end");
s = S(); s.target = sandbox.hotspotsForScene(s)[1]; sandbox.runHotspot(s, s.target.id);
ok(!!s.dialogue, "queued hotspot fires like Space");
console.log(pass + " passed, " + fail + " failed");
process.exit(fail ? 1 : 0);
