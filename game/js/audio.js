// audio.js — soft generated cues, gain capped, no network audio
"use strict";
const AUDIO_GAIN_CAP = 0.12;
let audioCtx = null;
function ensureAudio() { if (!audioCtx && typeof AudioContext !== "undefined") audioCtx = new AudioContext(); return audioCtx; }
function playCue(freq, dur) {
  const ac = ensureAudio(); if (!ac) return;
  const osc = ac.createOscillator(); const gain = ac.createGain();
  gain.gain.value = Math.min(AUDIO_GAIN_CAP, 0.08);
  osc.frequency.value = freq; osc.connect(gain); gain.connect(ac.destination);
  osc.start(); osc.stop(ac.currentTime + (dur || 0.15));
}
function cueWalk() { playCue(220, 0.06); }
function cueUse() { playCue(520, 0.12); }
function cueLamp() { playCue(660, 0.3); }
