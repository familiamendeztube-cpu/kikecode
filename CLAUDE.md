# KikeCode

Bilingual (en/es) website-demo builder for Latino small businesses. Operators pick an industry template, customize it (brand, photos, AI-written copy), and share a live demo link with the client.

One Vite 7 + React 19 + Tailwind 4 app at the repo root; router is `wouter` (`src/App.tsx`). There is no server of its own.

## Layout (`src/`)

- `templates/` — one file per template holds everything about it: brand, copy, media, assistant, offers, `facts`, `category`, `realBusiness`. Register new ones in `index.ts`; the shape is `types.ts`. Bump `TEMPLATE_VERSIONS` in `index.ts` when a change could alter sites already saved from a template, and never remove a slug sites use (`registry.test.ts` lists them).
- `sites/` — the public sites clients see. `site-renderer.tsx` picks the component by `template.siteVariant`.
  - `business/` — the shared site for every template without a variant, in the Ridgecap design (owner decision 2026-12-02): paper and near-black bands, Archivo display type, numbered mono kickers. `business-site.tsx` is only the section order; each section takes `SiteProps` and renders nothing when the template has no data for it. Styling is plain CSS scoped to the root `.bz` (`site.css`, not Tailwind); `theme.ts` turns the brand palette into its color tokens, each moved only as far as WCAG AA needs (`theme.test.ts`). Motion (`motion.ts`: reveals, Lenis, the drawn process line, and headings shrunk to fit their longest word, since a heading never breaks inside one) only sets data attributes and CSS variables on React's nodes, like Tamarindo's; the hero photo is redrawn by WebGL (`hero-shader.ts`, Supabase-hosted photos only, since it needs CORS). Static copy and fallbacks are in `data.ts`; `SiteImage`, `SecHead`, `Text`, `Sample` and the contrast helpers in `ui.tsx`.
  - `rym/`, `fenix/`, `tamarindo/`, `leonardo-site.tsx`, `oryzo-site.tsx` — hand-built sites. Tamarindo's motion is GSAP (`tamarindo/motion.ts`): markup opts in with data attributes and GSAP only moves nodes React draws, never rewrites their text (SplitText would leave stale words after an edit or a language switch). Its concierge chat (`tamarindo/answers.ts`) is not an AI: it answers only from the template and, while the site is unpublished, says the full version answers anything; its quote builder prices from `template.tourPricing`.
  - `shared/` — used across sites: `whatsappLink(brand, text)` (all wa.me links) and `WhatsAppButton`, `useLeadForm` (every lead form: pending, sent, preview, failed), `FadeInView`, `useReturnFocus` (spread on a Radix `Dialog.Content` opened from plain buttons).
- `editor/` — the operator's customizer. `customizer.tsx` holds the state; `panels.tsx` only renders; `save.ts` (kike-sites save), `lifecycle.ts` (publish, approve, rollback, status, domain check), `ai.ts` (kike-ai), `images.ts` (compression, Storage uploads) and `edit-path.ts` are plain logic. `editable.tsx` is the inline-edit context the sites use.
- `pages/` — routes. `components/` — operator-app chrome, `StatusScreen`, and the shadcn/ui primitives actually used (`components/ui/`).
- `lib/` — `plw.ts` (Supabase client, `callFn`, `submitLead`), `saved-site.ts` (sites for visitors, `usePublishedSite`, preview/public links), `site-meta.ts` (each site's `<head>` for crawlers), `i18n.ts`, `domain-sites.ts`, `client-videos.ts`.
- `netlify/edge-functions/site-meta.ts` — on the Netlify build only: rewrites a client site's head, robots.txt and sitemap.xml.
- Bilingual copy: data with `{ en, es }` fields reads as `text[lang]`; copy written inline in a component uses `pick(lang, "English", "Español")`.
- Clients are in the US (owner decision 2026-12-03; from 2026-11-09 to then every client was Costa Rican). Sites and the staff editor open in Spanish with an English switch (staff: `useOperatorLang()` in `lib/operator-lang.tsx`), usted. Sample templates are fictional US businesses spread across Latino hubs: a street address with state and ZIP, a fictional `(713) 555-01xx` number, dollars, US units. Phones go through `lib/phone.ts` (`formatPhone`: 10 digits → "(713) 555-0123", `tel:+1…`; 8 digits → "+506 8888-1234"; `waDigits` adds the country code for WhatsApp). The three real US businesses open in English (`defaultLang: "en"`). The real Costa Rican clients (`COSTA_RICAN` in `registry.test.ts`: RYM, Chale's Garage, Snuvalys, Fénix, Tamarindo) and PLW's tourism demos (they sell trips to Costa Rica) keep Costa Rican data; `site-meta.ts` marks a site Costa Rican by its +506 number. Tamarindo sells to foreign tourists (`FOR_TOURISTS`): it opens in English and prices in US dollars as it charges ("US$600"), owner decision 2026-11-24. PLW's own sales line is 1-888-400-8759 (`PLW_WHATSAPP`). `templates/registry.test.ts` enforces all this per template.

## Backend

**Professional Latino Workers' Supabase project** (`src/lib/plw.ts`; env `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` in the root `.env`). Saved sites: PLW's `kike-sites` function (table `kike_sites`). Editor AI: `kike-ai` (the assistant greets in text only; the spoken greeting was removed 2026-11-09). Contact forms: `lead-intake`, through `submitLead(template.plwSiteId, …)`. Those functions live in the PLW repo (`supabase/functions/kike-*`, `docs/KIKECODE_WEBSITE_INTEGRATION.md`).

- `src/components/staff-gate.tsx` — the operator app needs a PLW staff member's personal 8-character code (no email or password, owner decision 2026-11-18), checked by PLW's `kike-staff-codes`, which returns a magic-link token the gate turns into a session. Admins hand out and switch off codes on `/equipo` (`pages/team.tsx`). `/share/:id`, `/preview/:token` and `/video/:id` stay public.
- A saved site is a draft until staff publish it from the editor: `/preview/:token` shows the draft (noindex, forms off) and, to an automated browser (`navigator.webdriver`, the kind site-cloning tools drive), a notice instead of the site; test previews with a browser that hides the flag, `/share/:id` and the client's domain show only the published version. Rollout and rollback: PLW's `docs/kikecode-lifecycle/README.md`.
- Client domains: the hand-built ones are mapped in `src/lib/domain-sites.ts`; any other non-localhost host is looked up as a saved site's `custom_domain` (`ClientDomainSite`) before the operator app renders; a domain serves only after its TXT proof and HTTPS check pass. Client domains are served by Netlify (`netlify.toml`, each domain a domain alias), not Bolt: Bolt's aliases redirect to the primary domain, which hides the hostname this lookup needs. A client site that is a static folder in `public/` (X'O Beauty Spa: `xobeautyspa.com` → `public/xo-beauty-spa/`) gets a host rule at the top of `public/_redirects` and an entry in `STATIC_DOMAINS` in the edge function, which otherwise serves it a `Disallow: /` robots.txt.
- `template.plwSiteId` is set only on a published site loaded from PLW, so forms in template previews, preview links and the editor never create leads, and say so. A form says "received" only when lead-intake answered `{ ok: true }`. A published site's phone is the client's PLW number once one is assigned (set server-side); the typed number moves to `brand.whatsapp`, which `whatsappLink` uses.
- Secretaria IA: `template.secretaria` (gallery "Con Secretaria IA" or the editor switch) turns on the section on the shared site (`sites/business/secretaria.tsx`) and on Tamarindo (`hasSecretariaSection` in `site-renderer.tsx`). On a draft's preview link it is the live demo, run by the Call Center project's `plw-secretary-converse` / `plw-tourism-voice` with the token sent as `kike-<token>` (3 conversations per link); once published it invites visitors to call or WhatsApp. PLW reads a draft from its public preview: the Spanish services titles, hero, FAQ, address and hours (Call Center `kikeDraft.ts`); so a tour operator's tours, with prices, are written into its services list on every save (`templates/tour-services.ts`). "Contáctenos" on previews goes to PLW's WhatsApp (`PLW_WHATSAPP`).
- The site assistant takes appointment **requests** (a preferred time) and never claims a booking: the site cannot see the business's calendar (`booking-copy.test.ts`).

## Commands

| Task | Command |
|---|---|
| Dev server (5173) | `npm run dev` |
| Build | `npm run build` → `dist/` (Bolt and Netlify publish it) |
| Typecheck | `npm run typecheck` |
| Tests (vitest) | `npm test` |
| Production smoke test (read-only) | `SMOKE_APP_URL=… SMOKE_SUPABASE_URL=… node scripts/smoke.mjs` |

Setup: `cp .env.example .env` and fill in the two PLW values, `npm install`, `npm run dev`. CI (`.github/workflows/ci.yml`) runs the pnpm frozen install, typecheck, tests and build on every push and PR.

## Gotchas

- Bolt installs with npm from `package.json`; Netlify installs with pnpm from `pnpm-lock.yaml`. After changing dependencies run `npx pnpm@10.17.1 install` so the lockfile matches, or the Netlify build fails.
- `minimumReleaseAge: 1440` in `pnpm-workspace.yaml` is intentional (supply-chain defense) — don't remove it. Don't re-add Replit's platform-binary overrides there (`"esbuild>@esbuild/darwin-arm64": "-"` etc.): they broke Windows, macOS and Bolt.
- `tsconfig.json` has `noUnusedLocals`/`noUnusedParameters`: dead code fails the typecheck.
- Template media lives in PLW's public `template-assets` bucket (`TEMPLATE_ASSETS`), not `public/` — Bolt drops large files.
- Scripts must work on Windows: no `export VAR=...`, no `rm -rf` in npm scripts. Save JSON as UTF-8 **without BOM** (Windows PowerShell 5.1 adds one by default).
