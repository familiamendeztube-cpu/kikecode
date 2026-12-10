# Project memory

## Product intent & audience

- Multi-demo portal ("Demos en vivo") hosting finished standalone client sites under `public/` subdirectories; Spanish-speaking (Latin-American) clients. Existing demos: JBrito Restoration, Jireh Prime Electric, Quintero Mudanzas (under `public/quintero/`: `index.html`, `mudanzas.html`, `profesional.html`, `truck.html`).
- Quintero: bilingual ES/EN moving-company demo with premium ElevenLabs voice + 3D presentation.
- X'O Beauty Spa: finished client site imported at `/xo-beauty-spa/` (50 files from `https://xobeautyspa.restedgrant19.chatgpt.site/`), no redesign — serves real files directly, opens straight to clients. Spa card added in Demos en vivo next to JBrito, with real site photo thumbnail and "Ver sitio"/"Copiar enlace" buttons.

## Brand personality & voice

- Quintero: warm, premium, presentation-like; Latin-American Spanish narration with matching English voice; sections self-narrate once per visit; welcome pre-generated for instant playback.

## Visual design & UX direction

- Quintero: Three.js truck heroes (boxes, brand colors; `mudanzas.html` has orange truck over hero video driving off on scroll); pixel ratio ≤1.5, paused offscreen/tab-hidden, static fallback under `prefers-reduced-motion`; 3D tilt cards with translateZ depth + glare; staggered reveals; "Ver presentación" guided auto-scroll tour with narration controls.
- X'O Beauty Spa: Cormorant Garamond + Inter (local woff2 fonts), travertino texture, droplet/bottle SVG-derived webp imagery, studio gallery (`estudio/`), service videos (limpieza, masaje, microlips), prices and WhatsApp booking links preserved verbatim from source.

## Decisions, constraints & rationale

- Speech routed via Supabase edge function `tts` (`.env` project `mvnnyvmpabmiqaybjbae`, `verify_jwt=false`, `eleven_multilingual_v2`); shared `public/quintero/voice.js` (`speak(text, lang)`, blob cache, `stopVoice()`); `speechSynthesis` fully removed; no robotic fallback.
- PLW's real project `meagbbmittuhdgwnhvxa` unreachable from here (no MCP, its `plw-tourism-voice` only accepts token+answerId); user said not to re-ask for a key.
- X'O import: PDF bytes preserved exactly (SHA-256 `21b070113cd286d4662949198cd497df8f7c68797b54368f2c3f399476c3b957`); WhatsApp share URL repointed to `https://familiamendeztube-cp-q9tc.bolt.host/xo-beauty-spa/XO-Beauty-Spa-Servicios.pdf?v=9`; og/canonical tags repointed to our host; source Cloudflare beacon removed; no router changes needed — edge function only rewrites heads, so static nested paths serve directly (same pattern as JBrito). All 50 files verified by content type, build passes with all assets in output.
- Rule of thumb for future client-site imports: use actual files, no redesign/iframes/redirects; check content types not just 200s; stop and report if source unfetchable.
- Dev server fixed (pnpm workspace/lockfile); live origin `https://familiamendeztube-cp-q9tc.bolt.host/`.

## Open questions & assumptions

- Quintero TTS still non-functional pending access to PLW's project (add `ELEVENLABS_API_KEY` + deploy `tts` function, or MCP connection); client code needs zero changes; live audio verification pending.
- Quintero voice IDs are chosen constants; user may prefer different ElevenLabs voices.
- X'O spa live URL verified in build only; no open questions reported beyond standard live-origin spot-check.