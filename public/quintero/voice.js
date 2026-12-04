/* Quintero voice — one ElevenLabs voice per language, no browser speechSynthesis.
   speak(text, lang): fetch MP3 from the tts edge function, cache by text, play on one shared Audio.
   stopVoice(): stop current audio. First user tap unlocks playback (browser autoplay rules). */

const TTS_URL = "https://mvnnyvmpabmiqaybjbae.supabase.co/functions/v1/tts";

const VOICE_ES = "pFczPTnnMqLjRXTBERTS"; // warm, professional Latin-American Spanish
const VOICE_EN = "TX3LPaxmHKxFdzvGHGHn"; // matching English voice

const cache = new Map(); // key: lang + "|" + text -> object URL
let audio = null; // the single shared Audio element
let voiceOn = true;
let pendingText = null; // held until a user gesture unlocks playback
let pendingLang = "es";
let mutedByServerError = false;

function getAudio() {
  if (!audio) audio = new Audio();
  return audio;
}

async function fetchMp3(text, lang) {
  const res = await fetch(TTS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, voice_id: lang === "es" ? VOICE_ES : VOICE_EN }),
  });
  if (!res.ok) throw Object.assign(new Error("tts " + res.status), { status: res.status });
  const blob = await res.blob();
  if (!blob.type.includes("audio")) throw Object.assign(new Error("tts not audio"), { status: res.status });
  return URL.createObjectURL(blob);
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
  let url = cache.get(key);
  try {
    if (!url) { url = await fetchMp3(clean, lang); cache.set(key, url); }
    const el = getAudio();
    el.src = url;
    await el.play();
  } catch (err) {
    // Browser blocked autoplay: hold the line and speak it on the next user gesture.
    if (err && err.name === "NotAllowedError" && !err.status) {
      pendingText = clean; pendingLang = lang;
      return;
    }
    // Fetch failure, server 5xx, missing ElevenLabs key, or non-audio body:
    // the text stays visible on the page, nothing robotic, just log it.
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
    if (!cache.has(key)) fetchMp3(text, lang).then((u) => cache.set(key, u)).catch(() => {});
  }, { passive: true, once: true }));
}

window.QuinteroVoice = { speak, stopVoice, setVoiceOn, isVoiceOn, warmGreeting };
