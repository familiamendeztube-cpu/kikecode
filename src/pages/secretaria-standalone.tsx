import { useRoute } from "wouter";
import { useEffect } from "react";
import type { CSSProperties } from "react";
import { ArrowLeft, ArrowDown, Bot, CalendarCheck, Clock, Languages, MessageCircle, MessageSquareText, Phone } from "lucide-react";
import NotFound from "@/pages/not-found";
import { StatusScreen } from "@/components/status-screen";
import { SECRETARIA_LANGUAGES, SecretariaCard } from "@/sites/shared/secretaria-card";
import { secretaryToken } from "@/sites/shared/secretary-converse";
import { PRESS } from "@/sites/business/ui";
import { usePublishedSite } from "@/lib/saved-site";
import type { BusinessTemplate } from "@/templates/types";

/** Clean strings the Secretaria card may show (from overrides.tourismDemo.secretary). */
function secretaryNames(template: BusinessTemplate): { name: string; type: string } {
  const s = template.tourismDemo?.secretary;
  const name = typeof s?.businessName === "string" ? s.businessName.replace(/[<>]/g, "").trim().slice(0, 60) : "";
  const type = typeof s?.businessType === "string" ? s.businessType.replace(/[<>]/g, "").trim().slice(0, 60) : "";
  return { name: name || template.brand.name, type: type || template.category || "" };
}

/** What the full Secretaria IA does: PLW's product, as the live demo agent shows it. */
const FEATURES = [
  { icon: MessageSquareText, title: "Responde con la información de su negocio", blurb: "Servicios, ubicación y preguntas frecuentes, sin inventar nada." },
  { icon: Languages, title: SECRETARIA_LANGUAGES.es, blurb: "Atiende a cada cliente en su idioma." },
  { icon: CalendarCheck, title: "Toma solicitudes de cita y pedidos", blurb: "También fuera de horario; usted confirma después." },
];

/** Colors per page. Two previews match their animated presentations; the rest keep PLW's green and gold. */
type Look = { ink: string; ink2: string; accent: string; onAccent: string };
const DEFAULT_LOOK: Look = { ink: "#0A1F13", ink2: "#11291b", accent: "#E8B04B", onAccent: "#1C241E" };
const LOOKS: Record<string, Look> = {
  // Aguilar Handyman Services (public/demos/aguilar-handyman.html)
  d60849897b97441fbb37f8bceec7a2f7b9d0a8e6c8664c39ac520a69ef6ec475: { ink: "#0e0d0c", ink2: "#171513", accent: "#e0662f", onAccent: "#ffffff" },
  // Bello Appliance Repair (public/demos/bello-appliance.html)
  bf081e50407c4db890152fdd964511462a09d8535c3b40d485f049751673493c: { ink: "#07121c", ink2: "#0c1c2a", accent: "#5cd0ff", onAccent: "#03121d" },
};

const STYLES = `
.sx-zoom{animation:sx-zoom 22s ease-out both}
@keyframes sx-zoom{from{transform:scale(1.14)}to{transform:scale(1)}}
.sx-up{opacity:0;transform:translateY(22px);animation:sx-up .9s cubic-bezier(.2,.7,.1,1) forwards}
@keyframes sx-up{to{opacity:1;transform:none}}
.sx-reveal{opacity:0;transform:translateY(34px);transition:opacity .9s cubic-bezier(.2,.7,.1,1),transform .9s cubic-bezier(.2,.7,.1,1)}
.sx-reveal.sx-in{opacity:1;transform:none}
.sx-track{animation:sx-marquee 46s linear infinite}
@keyframes sx-marquee{to{transform:translateX(-50%)}}
.sx-dot{animation:sx-pulse 1.8s ease-in-out infinite}
@keyframes sx-pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.35;transform:scale(.7)}}
.sx-bob{animation:sx-bob 2.2s ease-in-out infinite}
@keyframes sx-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(6px)}}
@media (prefers-reduced-motion:reduce){.sx-zoom,.sx-track,.sx-dot,.sx-bob{animation:none}.sx-up,.sx-reveal{opacity:1;transform:none;animation:none;transition:none}}
`;

/** The standalone Secretaria IA presentation for a preview link: a PLW sample's or a Kike draft's. */
export default function SecretariaStandalone() {
  const [, params] = useRoute("/preview/:token/secretaria");
  const token = params?.token ?? "";
  const site = usePublishedSite({ preview: token });
  const status = site?.status;

  useEffect(() => {
    const robots = Object.assign(document.createElement("meta"), { name: "robots", content: "noindex, nofollow" });
    document.head.append(robots);
    return () => robots.remove();
  }, []);

  // Sections fade up as they scroll into view.
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".sx-reveal"));
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("sx-in")); return; }
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add("sx-in"); io.unobserve(e.target); }
    }, { rootMargin: "0px 0px -12% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [status]);

  if (!token) return <NotFound />;
  if (site?.status === "notfound") return <NotFound />;
  if (site?.status === "disabled") {
    return <StatusScreen title="Esta presentación ya no está disponible" detail="This presentation is no longer available." />;
  }
  if (!site) return <StatusScreen kind="loading" title="Cargando… / Loading…" />;
  if (site.status === "error") {
    return <StatusScreen kind="error" title="No se pudo cargar la presentación / Could not load this presentation" detail={site.message} />;
  }
  const t = site.template;
  const { name, type } = secretaryNames(t);
  const look = LOOKS[token.toLowerCase()] ?? DEFAULT_LOOK;
  const media = t.media;
  const hero = media?.heroPoster || media?.hero || "";
  const gallery = (media?.gallery ?? []).filter((src) => typeof src === "string" && src.length > 0);
  const photos = [...gallery, ...(hero ? [hero] : [])];
  const team = media?.teamPortrait || gallery[0] || hero;
  const city = t.brand.city;
  const vars = { "--ink": look.ink, "--ink2": look.ink2, "--acc": look.accent, "--on": look.onAccent } as CSSProperties;
  const strip = photos.length >= 3 ? [...photos, ...photos] : [];

  return (
    <div className="min-h-dvh overflow-x-hidden antialiased text-white" style={{ ...vars, background: look.ink, fontFamily: "'Inter', system-ui, sans-serif" }}>
      <style>{STYLES}</style>

      {/* Hero: the business's own photo, slowly settling in. */}
      <header className="relative isolate flex min-h-[88svh] flex-col overflow-hidden">
        {hero ? (
          <img src={hero} alt="" aria-hidden decoding="async" className="sx-zoom absolute inset-0 -z-20 size-full object-cover" style={{ objectPosition: media?.heroFocus || "50% 50%" }} />
        ) : (
          <div aria-hidden className="absolute -right-40 -top-40 -z-20 size-[36rem] rounded-full blur-3xl" style={{ background: look.accent, opacity: 0.15 }} />
        )}
        <div aria-hidden className="absolute inset-0 -z-10" style={{ background: `linear-gradient(180deg, ${look.ink}cc 0%, ${look.ink}66 38%, ${look.ink}e6 78%, ${look.ink} 100%)` }} />
        <div aria-hidden className="absolute inset-0 -z-10" style={{ background: `radial-gradient(60% 50% at 15% 85%, ${look.accent}33, transparent 70%)` }} />

        <div className="relative mx-auto flex w-full max-w-6xl items-center justify-between px-4 pt-5 sm:px-6">
          <a href={`/preview/${token}`} className={`-ml-3 flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-sm text-white/80 backdrop-blur hover:bg-white/10 hover:text-white ${PRESS}`}>
            <ArrowLeft className="size-4" /> Ver el sitio web
          </a>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/30 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white/85 backdrop-blur">
            <span className="sx-dot size-2 rounded-full" style={{ background: look.accent }} /> Demo en vivo
          </span>
        </div>

        <div className="relative mx-auto mt-auto w-full max-w-6xl px-4 pb-14 pt-24 sm:px-6 sm:pb-20">
          <p className="sx-up inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/25 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] backdrop-blur" style={{ color: look.accent, animationDelay: ".15s" }}>
            <Bot className="size-3.5" /> Secretaria IA{city ? ` · ${city}` : ""}
          </p>
          <p className="sx-up mt-6 text-lg text-white/80 sm:text-xl" style={{ animationDelay: ".3s" }}>Conozca a la recepcionista de</p>
          <h1 className="sx-up mt-1 max-w-4xl font-editorial text-5xl leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl" style={{ animationDelay: ".42s" }}>{name}</h1>
          <p className="sx-up mt-6 max-w-xl text-lg leading-relaxed text-white/80" style={{ animationDelay: ".6s" }}>
            Contesta, responde con la información de su negocio y toma citas, de día o de noche, en el idioma de cada cliente.
          </p>
          <div className="sx-up mt-8 flex flex-wrap items-center gap-3" style={{ animationDelay: ".75s" }}>
            <a href="#probar" className={`inline-flex h-12 items-center gap-2 rounded-full px-6 font-semibold shadow-lg ${PRESS}`} style={{ background: look.accent, color: look.onAccent, boxShadow: `0 12px 40px -12px ${look.accent}` }}>
              Probar ahora <ArrowDown className="sx-bob size-4" />
            </a>
            <span className="text-sm text-white/60">Hable con ella como lo haría uno de sus clientes.</span>
          </div>

          <dl className="sx-up mt-12 grid max-w-3xl grid-cols-3 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 backdrop-blur" style={{ animationDelay: ".9s" }}>
            {[
              { icon: Clock, k: "24/7", v: "Siempre contesta" },
              { icon: Languages, k: "Multilingüe", v: "Español, English y más" },
              { icon: CalendarCheck, k: "Citas", v: "Usted confirma después" },
            ].map((s) => (
              <div key={s.k} className="bg-black/35 px-4 py-4 sm:px-5">
                <dt className="flex items-center gap-2 font-editorial text-xl sm:text-2xl"><s.icon className="size-4 shrink-0" style={{ color: look.accent }} aria-hidden />{s.k}</dt>
                <dd className="mt-1 text-xs text-white/65 sm:text-sm">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      {/* The live demo, framed like a device, beside what it does. */}
      <section id="probar" className="relative scroll-mt-6 py-20 sm:py-28" style={{ background: `linear-gradient(180deg, ${look.ink}, ${look.ink2})` }}>
        <div aria-hidden className="pointer-events-none absolute left-1/4 top-24 size-[30rem] rounded-full blur-3xl" style={{ background: look.accent, opacity: 0.12 }} />
        <div className="relative mx-auto grid max-w-6xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr] [&>*]:min-w-0">
          <div className="sx-reveal">
            <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: look.accent }}>Pruébela ahora</p>
            <h2 className="mt-3 font-editorial text-3xl tracking-tight sm:text-4xl">Así la escucharán quienes llamen a {name}.</h2>
            <div className="relative mt-8 rounded-[2rem] p-2" style={{ background: `linear-gradient(145deg, ${look.accent}66, rgba(255,255,255,.08) 40%, rgba(255,255,255,.04))`, boxShadow: `0 40px 120px -40px ${look.accent}88` }}>
              <div className="rounded-[1.6rem] text-[#1C241E]">
                <SecretariaCard previewToken={secretaryToken(token)} businessName={name} businessType={type} />
              </div>
            </div>
          </div>

          <aside className="lg:pt-24">
            <h2 className="sx-reveal font-editorial text-2xl tracking-tight sm:text-3xl">Lo que hace su secretaria</h2>
            <ul className="mt-6 space-y-4">
              {FEATURES.map((f, i) => {
                const img = gallery[i] || (i === 0 ? hero : "");
                return (
                  <li key={f.title} className="sx-reveal flex items-center gap-4 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-3 pr-5" style={{ transitionDelay: `${i * 0.1}s` }}>
                    {img ? (
                      <div className="relative size-20 shrink-0 overflow-hidden rounded-xl sm:size-24">
                        <img src={img} alt="" aria-hidden loading="lazy" decoding="async" className="size-full object-cover" />
                        <span className="absolute bottom-1.5 left-1.5 grid size-7 place-items-center rounded-full" style={{ background: look.accent, color: look.onAccent }}>
                          <f.icon className="size-3.5" aria-hidden />
                        </span>
                      </div>
                    ) : (
                      <span className="grid size-12 shrink-0 place-items-center rounded-full" style={{ background: `${look.accent}22`, color: look.accent }}>
                        <f.icon className="size-5" aria-hidden />
                      </span>
                    )}
                    <div>
                      <p className="font-semibold leading-snug">{f.title}</p>
                      <p className="mt-1 text-sm text-white/65">{f.blurb}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </aside>
        </div>
      </section>

      {/* The business's own work, rolling past: what she already knows about. */}
      {strip.length > 0 && (
        <section className="py-16 sm:py-20" style={{ background: look.ink2 }}>
          <div className="sx-reveal mx-auto max-w-6xl px-4 sm:px-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: look.accent }}>Lo que ella ya conoce</p>
            <h2 className="mt-3 max-w-2xl font-editorial text-3xl tracking-tight sm:text-4xl">Los servicios, la zona y el trabajo de {name}.</h2>
          </div>
          <div className="mt-10 overflow-hidden" aria-hidden>
            <div className="sx-track flex w-max gap-4 pl-4">
              {strip.map((src, i) => (
                <img key={`${src}-${i}`} src={src} alt="" loading="lazy" decoding="async" className="h-52 w-72 shrink-0 rounded-2xl object-cover sm:h-64 sm:w-96" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* How it works, over the team's photo. */}
      <section className="relative isolate overflow-hidden py-24 sm:py-32">
        {team && <img src={team} alt="" aria-hidden loading="lazy" decoding="async" className="absolute inset-0 -z-20 size-full object-cover" />}
        <div aria-hidden className="absolute inset-0 -z-10" style={{ background: `linear-gradient(90deg, ${look.ink} 0%, ${look.ink}e6 45%, ${look.ink}99 100%)` }} />
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="sx-reveal max-w-xl font-editorial text-3xl tracking-tight sm:text-5xl">Así funciona</h2>
          <ol className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { title: "Su cliente llama o escribe", blurb: "A cualquier hora del día o de la noche." },
              { title: "La secretaria contesta", blurb: `Con los servicios, la zona y las preguntas frecuentes de ${name}, sin inventar nada.` },
              { title: "Usted recibe la solicitud", blurb: "La cita o el pedido le llega listo para confirmar." },
            ].map((s, i) => (
              <li key={s.title} className="sx-reveal rounded-2xl border border-white/10 bg-black/35 p-6 backdrop-blur" style={{ transitionDelay: `${i * 0.12}s` }}>
                <span className="font-editorial text-4xl" style={{ color: look.accent }}>0{i + 1}</span>
                <p className="mt-4 text-lg font-semibold leading-snug">{s.title}</p>
                <p className="mt-2 text-sm text-white/70">{s.blurb}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* PLW. */}
      <section className="px-4 pb-16 pt-4 sm:px-6" style={{ background: look.ink }}>
        <div className="sx-reveal relative isolate mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 px-6 py-14 sm:px-12 sm:py-16">
          {(gallery[1] || hero) && <img src={gallery[1] || hero} alt="" aria-hidden loading="lazy" decoding="async" className="absolute inset-0 -z-20 size-full object-cover" />}
          <div aria-hidden className="absolute inset-0 -z-10" style={{ background: `linear-gradient(120deg, ${look.ink}f2 30%, ${look.ink}b3 70%, ${look.accent}55)` }} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: look.accent }}>Professional Latino Workers</p>
          <h2 className="mt-3 max-w-2xl font-editorial text-3xl tracking-tight sm:text-5xl">¿Quiere una secretaria así para su negocio?</h2>
          <p className="mt-4 max-w-xl text-white/75">Contáctenos en Professional Latino Workers.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="tel:+18884008759" className={`inline-flex h-12 items-center gap-2 rounded-full px-6 font-semibold ${PRESS}`} style={{ background: look.accent, color: look.onAccent }}>
              <Phone className="size-4" /> 1-888-400-8759
            </a>
            <a href="https://wa.me/18884008759" target="_blank" rel="noopener noreferrer" className={`inline-flex h-12 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 font-semibold text-white backdrop-blur hover:bg-white/15 ${PRESS}`}>
              <MessageCircle className="size-4" /> WhatsApp
            </a>
          </div>
        </div>
        <p className="mx-auto mt-8 max-w-6xl text-center text-xs text-white/40">Demostración preparada para {name} por Professional Latino Workers.</p>
      </section>
    </div>
  );
}
