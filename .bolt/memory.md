# Project memory

## Product intent & audience

- Multi-demo portal ("Demos en vivo") hosting finished standalone client sites under `public/` subdirectories; Spanish-speaking (Latin-American) clients. Existing demos: JBrito Restoration, Jireh Prime Electric, Quintero Mudanzas (under `public/quintero/`: `index.html`, `mudanzas.html`, `profesional.html`, `truck.html`).
- X'O Beauty Spa: finished client site imported at `/xo-beauty-spa/` (50 files from the old ChatGPT-site copy), no redesign — serves real files directly, opens straight to clients. Spa card in Demos en vivo with real photo thumbnail and "Ver sitio"/"Copiar enlace" buttons.
- Preview system: `/preview/:token` pages backed by saved business records (Supabase) merged with per-template bases (e.g. handyman, hvac). Secretaría route `/preview/:id/secretaria` and presentation route `/preview/:id/presentacion` share the same banner, footer CTA, and record. Active demo records: Aguilar and Bello (tokens are distinct uuids from record `id`s — never conflate preview token with record uuid).

## Brand personality & voice

- Quintero: warm, premium, presentation-like; Latin-American Spanish narration with matching English voice; sections self-narrate once per visit; welcome pre-generated for instant playback.
- Presentations: premium, cinematic, editorial — not cartoonish; dark refined palettes matched per-record brand.

## Visual design & UX direction

- Quintero: Three.js truck heroes (pixel ratio ≤1.5, paused offscreen/tab-hidden, static fallback under `prefers-reduced-motion`); 3D tilt cards; staggered reveals; "Ver presentación" guided auto-scroll tour with narration.
- X'O Beauty Spa: Cormorant Garamond + Inter (local woff2), travertino texture, droplet/bottle webp imagery, studio gallery, service videos, prices and WhatsApp booking links preserved verbatim.
- Cinematic presentation pattern (`/preview/:id/presentacion`, reusable per template): Lenis + GSAP ScrollTrigger, all scroll-scrubbed/reversible, transform/opacity only. Chapters: letter-by-letter name reveal (finish first, then photo mask opens from behind the name to full-bleed), splitting promise type, pinned horizontal services, gallery, steps, guarantee light-sweep, reviews, map with area names, closing CTA (tel: button, WhatsApp, "Solicitar cotización"). Film grain + vignette, fixed progress line, sticky name+phone header.
- Services pin (rebuilt after failure): flex ROW track of N panels, each exactly 100vw×100vh, photo object-fit cover; tween track x 0→-(N-1)*innerWidth via function value + invalidateOnRefresh; pin end "+=" + (N-1)*innerWidth; ScrollTrigger.refresh() after image and font load; Lenis wired via `lenis.on('scroll', ScrollTrigger.update)` + gsap.ticker driving `lenis.raf`. Per-panel blueprint→color develop driven by `containerAnimation`. Column-layout track caused a ~11kpx black stretch — avoid.
- Split-text must split by WORDS with real text-node spaces BETWEEN inline-block spans (spaces inside inline-block spans collapse → glued words like "Hableconeldueño").
- No-blank-screen rule: viewport must never be empty for more than half a screen of scroll at any chapter boundary.
- Mobile (<760px / 390×844 verified): vertical services stack, no horizontal overflow, text over photos needs dark scrim, lighter effects; `prefers-reduced-motion`: simple fades, no pinning.
- Variants: handyman = charcoal + copper accent; hvac/appliance = deep navy + icy blue with frost drift. Editorial display serif headings + grotesk body; HD photos full-bleed and preloaded.

## Decisions, constraints & rationale

- Presentation pages use ONLY the record's real data (name, owner, phone, hours, city, services, area, promise, reviews) — never invent numbers or claims. Do not modify existing preview pages beyond additive entry buttons; presentation is additive.
- "Ver presentación animada" entry button lives in the hero next to "Solicitar Cotización" and next to "Presentación completa" (floating pill removed — was hard to find).
- All labels must follow the EN/ES toggle; `pick(lang, en, es)` takes English FIRST — reversed args caused "OUR PROMISE"/"Work guaranteed" leaks in Spanish mode.
- Data fixes at record-load must be keyed to the record's uuid `id`, NOT the preview token (token-keyed fixes silently never apply); fixes flow to both preview and presentation; pinned by tests.
- Area data: Aguilar = 8 Orange County cities (Westminster, Santa Ana, Garden Grove, Huntington Beach, Fountain Valley, Anaheim, Costa Mesa, Stanton); Bello = Miami, Hialeah, Doral, Kendall. Houston neighborhoods (Gulfton, Sharpstown, Alief) are handyman-template leaks — banned.
- Quintero TTS: Supabase edge function `tts` (`verify_jwt=false`, `eleven_multilingual_v2`); shared `public/quintero/voice.js` (`speak(text, lang)`, blob cache, `stopVoice()`); `speechSynthesis` fully removed; no robotic fallback. Project id `mvnnyvmpabmiqaybjbae` for Quintero TTS env.
- X'O domain `https://xobeautyspa.com/` (GoDaddy, Netlify alias; `public/_redirects` → `/xo-beauty-spa/`, edge function skips via `STATIC_DOMAINS`). og/PDF links absolute on that domain; repointed PDF (`?v=10`). Do not restore original PDF bytes or bolt.host URLs.
- Import rule of thumb for client sites: use actual files, no redesign/iframes/redirects; check content types not just 200s; stop and report if source unfetchable.
- PLW's real project `meagbbmittuhdgwnhvxa` unreachable (no MCP); user said not to re-ask for a key. Apply Supabase data fixes at record-load/merge keyed to site ids when direct DB access isn't available.
- Deps: gsap + lenis via npm. Dev server fixed (pnpm workspace/lockfile); live origin `https://familiamendeztube-cp-q9tc.bolt.host/`.
- Real-browser testing pattern: serve `dist/` with SPA fallback; wait on `load` not `networkidle` (live Supabase never settles); fetch real tokens from DB (notes may truncate); headless Chrome UA triggers the preview's anti-cloner notice and dark backgrounds read as "blank" to naive checks — account for both in test assertions. Wheel-scroll testing at 1280×800 and 390×844 is required before reporting presentation fixes (26/26 check suite exists as precedent).

## Open questions & assumptions

- Quintero TTS still non-functional pending access to PLW's project (add `ELEVENLABS_API_KEY` + deploy `tts`, or MCP connection); client code needs zero changes.
- Quintero voice IDs are chosen constants; user may prefer different ElevenLabs voices.