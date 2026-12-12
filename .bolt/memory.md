# Project memory

## Product intent & audience

- Multi-demo portal ("Demos en vivo") hosting finished standalone client sites under `public/` subdirectories; Spanish-speaking (Latin-American) clients. Existing demos: JBrito Restoration, Jireh Prime Electric, Quintero Mudanzas (under `public/quintero/`: `index.html`, `mudanzas.html`, `profesional.html`, `truck.html`).
- X'O Beauty Spa: finished client site imported at `/xo-beauty-spa/` (50 files from the old ChatGPT-site copy), no redesign — serves real files directly, opens straight to clients. Spa card in Demos en vivo with real photo thumbnail and "Ver sitio"/"Copiar enlace" buttons.
- Preview system: `/preview/:token` pages backed by saved business records (Supabase) merged with per-template bases (e.g. handyman, hvac). Secretaría route `/preview/:id/secretaria` and new presentation route share the same banner, footer CTA, and record.

## Brand personality & voice

- Quintero: warm, premium, presentation-like; Latin-American Spanish narration with matching English voice; sections self-narrate once per visit; welcome pre-generated for instant playback.
- Presentations: premium, cinematic, editorial — not cartoonish; dark refined palettes matched per-record brand.

## Visual design & UX direction

- Quintero: Three.js truck heroes (pixel ratio ≤1.5, paused offscreen/tab-hidden, static fallback under `prefers-reduced-motion`); 3D tilt cards; staggered reveals; "Ver presentación" guided auto-scroll tour with narration.
- X'O Beauty Spa: Cormorant Garamond + Inter (local woff2), travertino texture, droplet/bottle webp imagery, studio gallery, service videos, prices and WhatsApp booking links preserved verbatim.
- Cinematic presentation pattern (`/preview/:id/presentacion`, reusable per template): Lenis + GSAP ScrollTrigger, all scroll-scrubbed/reversible, transform/opacity only. Nine chapters: letter-by-letter name reveal + expanding-mask hero push-in (scale 1.0→1.15), splitting promise type, pinned horizontal services (photo develops grayscale→color with outlined numbers), 3D peeling gallery layers, self-drawing steps line, light-sweep guarantee, one-review-at-a-time word fades, dark map with area names lighting up, closing CTA (large tel: button, WhatsApp, "Solicitar cotización"). Film grain + vignette, fixed left progress line, sticky name+phone header. Mobile (<760px): vertical services, lighter effects; `prefers-reduced-motion`: simple fades, no pinning.
- Variants: handyman = charcoal + copper accent; hvac/appliance = deep navy + icy blue with frost drift over AC panels. Editorial display serif headings + grotesk body; template-assets HD photos full-bleed and preloaded.

## Decisions, constraints & rationale

- Presentation pages use ONLY the record's real data (name, owner, phone, hours, city, services, area, promise, reviews) — never invent numbers or claims. Do not modify existing preview pages; presentation is additive.
- "Ver presentación animada" buttons added in two spots: floating on preview (bilingual inline, since preview doesn't own language state) and in the Secretaria card next to "Presentación completa".
- Quintero TTS: Supabase edge function `tts` (`verify_jwt=false`, `eleven_multilingual_v2`); shared `public/quintero/voice.js` (`speak(text, lang)`, blob cache, `stopVoice()`); `speechSynthesis` fully removed; no robotic fallback.
- PLW's real project `meagbbmittuhdgwnhvxa` unreachable from here (no MCP); user said not to re-ask for a key. Supabase data fixes applied at record-load/merge point keyed to site ids when direct DB access isn't available.
- Data fix (handyman template leak): Houston neighborhoods leaked from the base handyman template's `facts` into saved records. Fixed at saved-record load keyed to site ids: Aguilar shows the 8 Orange County cities from its FAQ (Westminster, Santa Ana, Garden Grove, Huntington Beach, Fountain Valley, Anaheim, Costa Mesa, Stanton); Bello shows Miami, Hialeah, Doral, Kendall. Fixes both preview and presentation; a test pins it.
- X'O domain `https://xobeautyspa.com/` (GoDaddy, Netlify alias; `public/_redirects` rewrites to `/xo-beauty-spa/`, edge function skips via `STATIC_DOMAINS`), decided 2026-12-10. og/PDF links absolute on that domain; repointed PDF (`?v=10`, SHA-256 `1766e38d…`). Do not restore original PDF bytes or bolt.host URLs.
- Import rule of thumb for client sites: use actual files, no redesign/iframes/redirects; check content types not just 200s; stop and report if source unfetchable.
- Deps: gsap + lenis added via npm. Dev server fixed (pnpm workspace/lockfile); live origin `https://familiamendeztube-cp-q9tc.bolt.host/`.
- Project id `mvnnyvmpabmiqaybjbae` used for Quintero TTS env.

## Open questions & assumptions

- Quintero TTS still non-functional pending access to PLW's project (add `ELEVENLABS_API_KEY` + deploy `tts`, or MCP connection); client code needs zero changes.
- Quintero voice IDs are chosen constants; user may prefer different ElevenLabs voices.
- Presentation pages verified end-to-end in code/build/tests but not visually in a live browser — user should spot-check both links at desktop and phone widths.