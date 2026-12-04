/* Quintero voice — ElevenLabs through PLW's quintero-tts function, no browser speechSynthesis.
   speak(text, lang): fetch MP3 ({ text, voiceId }), cache in memory + IndexedDB so repeat
   visits never spend ElevenLabs credits twice, play on one shared Audio element.
   stopVoice(): stop current audio. First user tap unlocks playback (browser autoplay rules). */

const TTS_URL = "https://gmtqevyjtflqpxxcrnpp.supabase.co/functions/v1/quintero-tts";
const VOICE_ID = "pMsXgVXv3BLzUgSXRplE"; // Serena, eleven_multilingual_v2 (ES + EN)

const cache = new Map(); // key: lang + "|" + text -> object URL
let audio = null; // the single shared Audio element
let voiceOn = true;
let pendingText = null; // held until a user gesture unlocks playback
let pendingLang = "es";
let mutedByServerError = false;
let idbPromise = null;

/* ---------- IndexedDB clip cache (survives reloads, saves credits) ---------- */
function idb() {
  if (!idbPromise) {
    idbPromise = new Promise((done) => {
      try {
        const req = indexedDB.open("quintero-voice", 1);
        req.onupgradeneeded = () => req.result.createObjectStore("clips");
        req.onsuccess = () => done(req.result);
        req.onerror = () => done(null);
      } catch (e) { done(null); }
    });
  }
  return idbPromise;
}
function idbGet(key) {
  return idb().then((db) => new Promise((done) => {
    if (!db) done(null);
    else try { const r = db.transaction("clips").objectStore("clips").get(key); r.onsuccess = () => done(r.result || null); r.onerror = () => done(null); } catch (e) { done(null); }
  }));
}
function idbPut(key, blob) {
  idb().then((db) => { if (db) try { db.transaction("clips", "readwrite").objectStore("clips").put(blob, key); } catch (e) {} });
}

function getAudio() {
  if (!audio) audio = new Audio();
  return audio;
}

async function fetchMp3(text, lang) {
  const res = await fetch(TTS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, voiceId: VOICE_ID }),
  });
  if (!res.ok) throw Object.assign(new Error("tts " + res.status), { status: res.status });
  const blob = await res.blob();
  if (!blob.type.includes("audio")) throw Object.assign(new Error("tts not audio"), { status: res.status });
  return blob;
}

/* Blob for a line: memory cache, then IndexedDB, then the network. */
async function clipFor(key, text, lang) {
  if (cache.has(key)) return cache.get(key);
  const stored = await idbGet(key);
  if (stored) {
    const url = URL.createObjectURL(stored);
    cache.set(key, url);
    return url;
  }
  const blob = await fetchMp3(text, lang);
  idbPut(key, blob);
  const url = URL.createObjectURL(blob);
  cache.set(key, url);
  return url;
}

function unlock() {
  if (!pendingText) return;
  const text = pendingText, lang = pendingLang;
  pendingText = null;
  ["pointerdown", "keydown", "touchstart"].forEach((ev) => removeEventListener(ev, unlock, { passive: true }));
  speak(text, lang);
}
["pointerdown", "keydown", "touchstart"].forEach((ev) => addEventListener(ev, unlock, { passive: true }));

/** Speak one line in the given language. Shows the text silently on failure; never speechSynthesis. */
async function speak(text, lang = "es") {
  if (!voiceOn || !text) return;
  const clean = String(text)
    .replace(/786-238-0253/g, lang === "es" ? "siete ocho seis, dos tres ocho, cero dos cinco tres" : "seven eight six, two three eight, zero two five three")
    .replace(/\s+/g, " ").trim().slice(0, 600);
  if (!clean) return;
  stopVoice();
  const key = lang + "|" + clean;
  try {
    const url = await clipFor(key, clean, lang);
    const el = getAudio();
    el.src = url;
    await el.play();
  } catch (err) {
    // Browser blocked autoplay: hold the line and speak it on the next user gesture.
    if (err && err.name === "NotAllowedError" && !err.status) {
      pendingText = clean; pendingLang = lang;
      return;
    }
    // Fetch failure, server 5xx, or non-audio body: the text stays visible, nothing robotic.
    if (!mutedByServerError && err.status && err.status >= 500) {
      mutedByServerError = true;
      console.warn("[quintero-voice] TTS unavailable (server " + err.status + "). Text-only mode.");
    } else {
      console.warn("[quintero-voice]", err);
    }
  }
}

function stopVoice() {
  if (audio && !audio.paused) { try { audio.pause(); audio.currentTime = 0; } catch (e) {} }
  pendingText = null;
}

function setVoiceOn(on) {
  voiceOn = !!on;
  if (!voiceOn) stopVoice();
}
function isVoiceOn() { return voiceOn; }

/** Pre-generate (fetch and cache) the greeting after first interaction so it plays instantly. */
function warmGreeting(text, lang = "es") {
  ["pointerdown", "keydown", "touchstart"].forEach((ev) => addEventListener(ev, () => {
    const key = lang + "|" + text;
    if (!cache.has(key)) clipFor(key, text, lang).catch(() => {});
  }, { passive: true, once: true }));
}

window.QuinteroVoice = { speak, stopVoice, setVoiceOn, isVoiceOn, warmGreeting };
