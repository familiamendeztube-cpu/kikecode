# Project memory

## Product intent & audience

- Quintero Mudanzas demo: moving-company site under `public/quintero/` with four pages — `index.html` (proposal hub), `mudanzas.html` (motion/scroll site), `profesional.html` (professional site), `truck.html` (3D truck site).
- Audience: Spanish-speaking (Latin-American) customers; pages are bilingual ES/EN.
- Owner goal: premium ElevenLabs voice experience everywhere plus a strong 3D presentation; both `index.html` and `profesional.html` should feel consistent.

## Brand personality & voice

- Warm, professional, premium tone; Latin-American Spanish narration with a matching English voice.
- Guided, presentation-like feel: sections narrate themselves; assistant welcome pre-generates for instant playback.

## Visual design & UX direction

- Real Three.js hero (CDN ES module): stylized moving truck + stacked boxes, soft lighting, subtle camera drift, scroll-driven camera move, page brand colors.
- 3D tilt cards on pointer move with depth layers (translateZ) and glare highlight — applied to `index.html` and `profesional.html`.
- Premium section transitions: depth parallax, slow staggered reveals.
- "Ver presentación" guided tour on `index.html`: auto-scrolls section by section with narration, pause/skip controls.
- Performance guards: pixel ratio ≤ 1.5, pause rendering offscreen/tab-hidden, lighter scene on mobile, static fallback under `prefers-reduced-motion`.

## Decisions, constraints & rationale

- All speech routed through Supabase edge function `tts` (deployed, `verify_jwt = false`, no auth header client-side) using ElevenLabs `eleven_multilingual_v2`; API key is a server-side Supabase secret only.
- Shared `public/quintero/voice.js` for all four pages: `speak(text, lang)`, single Audio element, blob cache by text, stops current audio before new, `stopVoice()`, voice IDs as constants; keeps existing toggle + first-tap unlock; greeting pre-generated after first interaction.
- `window.speechSynthesis` fully removed everywhere; on TTS failure show text silently and log — no robotic fallback ever.
- `truck.html` already had a full Three.js scene: kept intact, only its voice block swapped.
- Voice-on-only section narration on `index.html`: one sentence per major section, once per visit.
- Dev server fixed (pnpm workspace / missing vite resolved via lockfile sync); `npm run build` passes.
- Live deploys under `https://familiamendeztube-cp-q9tc.bolt.host/quintero/`.

## Open questions & assumptions

- No `ELEVENLABS_API_KEY` secret exists yet in the Supabase project — `tts` returns `503 {error:"TTS no disponible"}` until the user adds it; client degrades to silent text. User must supply the key (no other change needed).
- Voice IDs in `voice.js` are chosen constants; user may want different specific ElevenLabs voices.
- Desktop/mobile smoke testing of live URLs (voice playback, 3D smoothness) assumed done at build time; re-verify once the API key is set.