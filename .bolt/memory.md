# Project memory

## Product intent & audience

- Quintero Mudanzas demo: moving-company site under `public/quintero/` with four pages — `index.html` (proposal hub), `mudanzas.html` (motion/scroll site), `profesional.html` (professional site), `truck.html` (3D truck site).
- Audience: Spanish-speaking (Latin-American) customers; pages are bilingual ES/EN.
- Owner goal: consistent premium ElevenLabs voice experience + 3D presentation across pages, especially `index.html` and `profesional.html`.

## Brand personality & voice

- Warm, professional, premium tone; Latin-American Spanish narration with a matching English voice.
- Guided, presentation-like feel: sections narrate themselves; assistant welcome pre-generates for instant playback.

## Visual design & UX direction

- Real Three.js heroes (CDN ES module): stylized Quintero truck — on `index.html`/`profesional.html` with stacked boxes and brand colors; on `mudanzas.html` an orange truck layered over its hero video, driving off on scroll. Soft lighting, subtle camera drift, pixel ratio ≤ 1.5, paused offscreen/tab-hidden, static fallback under `prefers-reduced-motion`.
- 3D tilt cards on pointer move with depth layers (translateZ) and glare highlight — on `index.html`, `profesional.html`, and `mudanzas.html` (process/review cards).
- Premium section transitions: depth parallax, slow staggered reveals.
- "Ver presentación" guided tour on `index.html` and `mudanzas.html`: auto-scrolls section by section with narration, pause/skip controls.
- Voice-on-only section narration: one sentence per major section, once per visit.

## Decisions, constraints & rationale

- All speech routed through Supabase edge function `tts` (deployed on the `.env` Bolt project `mvnnyvmpabmiqaybjbae`, `verify_jwt = false`) using ElevenLabs `eleven_multilingual_v2`; shared `public/quintero/voice.js` (`speak(text, lang)`, single Audio element, blob cache, `stopVoice()`, voice IDs as constants, greeting pre-generated).
- `window.speechSynthesis` fully removed everywhere; on TTS failure show text silently with one console warning — no robotic fallback ever.
- PLW's real Supabase project is `meagbbmittuhdgwnhvxa` — separate from the `.env`/MCP project; user asserted ElevenLabs is connected there. Probed over HTTP: `plw-tourism-voice` only accepts `token`+`answerId` (fixed catalog, rejects free text); 8 plausible TTS slugs 404; no MCP connection to that project, so it can't be deployed to or its secrets listed from here. Unresolved per user instruction not to re-ask for a key.
- `truck.html` kept intact; only its voice block swapped.
- Dev server fixed (pnpm workspace / lockfile sync); `npm run build` passes; all four pages live at `https://familiamendeztube-cp-q9tc.bolt.host/quintero/` (200).

## Open questions & assumptions

- TTS is still non-functional pending access to PLW's project: either add secret `ELEVENLABS_API_KEY` + deploy the free-text `tts` function there (source at `supabase/functions/tts/index.ts`), or grant an MCP connection to `meagbb…` so it can be deployed directly. Client needs zero changes once available; not yet confirmed with a live audio/mpeg 200 request.
- Voice IDs in `voice.js` are chosen constants; user may want different specific ElevenLabs voices.
- Post-key verification still pending: real playback on all four pages and console-error check from the live origin.