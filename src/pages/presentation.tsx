import { useEffect, useMemo, useRef, useState } from "react";
import { useRoute } from "wouter";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, MessageCircle, Phone } from "lucide-react";
import NotFound from "@/pages/not-found";
import { StatusScreen } from "@/components/status-screen";
import { usePublishedSite, plwPreviewToken } from "@/lib/saved-site";
import { waLink, whatsappLink } from "@/sites/shared/whatsapp";
import { pick } from "@/lib/i18n";
import type { BusinessTemplate, Lang } from "@/templates/types";
import "./presentation.css";

gsap.registerPlugin(ScrollTrigger);

/*
  The animated presentation for a client's preview: one continuous, pinned,
  scroll-scrubbed story told with the business's own saved data. Everything
  animates transform/opacity only, is reversible (scrub), and degrades to a
  plain readable page under prefers-reduced-motion.
*/

type Variant = "handyman" | "appliance";

/*
  Word split that keeps real spaces: inline-block word spans separated by plain
  space text nodes (a space INSIDE an inline-block span collapses; between spans
  it renders). `splitWords` returns spans for animating; `joinWords` renders the
  same words with the spaces as real text nodes between them.
*/
function splitWords(text: string): { w: string; key: number }[] {
  return text.split(/\s+/).filter(Boolean).map((w, key) => ({ w, key }));
}
function joinWords(text: string, render: (w: string, key: number) => React.ReactNode): React.ReactNode[] {
  const words = splitWords(text);
  return words.flatMap(({ w, key }, i) => [
    i > 0 ? " " : null,
    render(w, key),
  ]);
}

type ChapterCopy = {
  hint: string;
  promiseTitle: string;
  promiseSub: string;
  servicesKicker: string;
  servicesTitle: string;
  workKicker: string;
  workTitle: string;
  howKicker: string;
  howTitle: string;
  guarKicker: string;
  guarSub: string;
  revKicker: string;
  areaKicker: string;
  areaTitle: (town: string) => string;
  closeKicker: string;
  closeTitle: string;
  closeSub: string;
  quoteCta: string;
  hoursLabel: string;
  whereLabel: string;
};

const COPY: Record<Lang, ChapterCopy> = {
  es: {
    hint: "Deslice para ver la presentación",
    promiseTitle: "Hable con el dueño",
    promiseSub: "Sin call centers ni intermediarios: usted habla directo con quien hace el trabajo.",
    servicesKicker: "Servicios",
    servicesTitle: "Lo que hacemos",
    workKicker: "Trabajos recientes",
    workTitle: "Trabajo real, bien hecho",
    howKicker: "Cómo funciona",
    howTitle: "Así de simple",
    guarKicker: "Garantía",
    guarSub: "Si algo no quedó bien, regresamos y lo arreglamos. Así de simple.",
    revKicker: "Reseñas",
    areaKicker: "Área de servicio",
    areaTitle: (town) => `${town} y alrededores`,
    closeKicker: "¿Listo para empezar?",
    closeTitle: "Cuéntenos qué necesita",
    closeSub: "Cotización clara y gratis, sin compromiso.",
    quoteCta: "Solicitar cotización",
    hoursLabel: "Horario",
    whereLabel: "Dónde",
  },
  en: {
    hint: "Scroll to see the presentation",
    promiseTitle: "Talk to the owner",
    promiseSub: "No call centers, no middlemen: you speak directly with the person doing the work.",
    servicesKicker: "Services",
    servicesTitle: "What we do",
    workKicker: "Recent work",
    workTitle: "Real work, done right",
    howKicker: "How it works",
    howTitle: "As simple as that",
    guarKicker: "Guarantee",
    guarSub: "If something isn't right, we come back and make it right. That simple.",
    revKicker: "Reviews",
    areaKicker: "Service area",
    areaTitle: (town) => `${town} and nearby`,
    closeKicker: "Ready to start?",
    closeTitle: "Tell us what you need",
    closeSub: "A clear, free quote — no commitment.",
    quoteCta: "Request a quote",
    hoursLabel: "Hours",
    whereLabel: "Where",
  },
};

/** The two designed variants; both fall back to the owner-voice copy above. */
const VARIANTS: Partial<Record<Variant, Partial<Record<Lang, { promiseTitle: string; promiseSub: string }>>>> = {
  appliance: {
    es: { promiseTitle: "Técnicos bilingües", promiseSub: "Le explicamos todo en español o inglés — y le damos un precio claro antes de empezar." },
    en: { promiseTitle: "Bilingual technicians", promiseSub: "We explain everything in English or Spanish — and give you a clear price before we start." },
  },
};

const SERVICES_EXTRA: Record<Lang, { sketch: string }> = {
  es: { sketch: "Deslice para ver cada servicio" },
  en: { sketch: "Scroll through each service" },
};
void SERVICES_EXTRA;

/** chapters from the record: services, gallery, steps, reviews, areas */
function useChapters(template: BusinessTemplate, lang: Lang) {
  return useMemo(() => {
    const t = template.content[lang];
    const services = t.services.items.map((s) => s.title);
    const gallery = (template.media?.gallery ?? []).slice(0, 6);
    const captions = template.galleryCaptions?.[lang] ?? [];
    const steps = t.process.items.slice(0, 4);
    const reviews = t.testimonials.items.slice(0, 4);
    const areas = template.facts?.areasEs
      ? template.facts[`areas${lang === "es" ? "Es" : "En"}` as const] ?? template.facts.areasEn ?? []
      : [template.brand.city.split(",")[0]!.trim()];
    return { services, gallery, captions, steps, reviews, areas, t };
  }, [template, lang]);
}

/* Preload the record's photos so a pinned panel never pops in half-loaded. */
function usePreload(urls: string[]) {
  useEffect(() => {
    if (!urls.length) return;
    const img = new Image();
    let i = 0;
    const loadNext = () => {
      if (i >= urls.length) return;
      img.src = urls[i++];
    };
    img.onload = img.onerror = loadNext;
    loadNext();
  }, [urls.join("|")]); // eslint-disable-line react-hooks/exhaustive-deps
}

/*
  Every scroll-driven effect on the page, wired once into a gsap.context so a
  language switch or unmount cleans up after itself. Lenis (the smooth scroller)
  feeds ScrollTrigger's update. Transform/opacity only; scrubbed everywhere, so
  the story runs backwards when the visitor scrolls up.
*/
function usePresentationMotion(
  root: React.RefObject<HTMLElement | null>,
  reduce: boolean,
  lang: Lang,
  variant: Variant,
) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (reduce) return;

    let lenis: import("lenis").default | null = null;
    let cancelled = false;
    const tick = (time: number) => { lenis?.raf(time * 1000); };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    void import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      lenis = new Lenis({ lerp: 0.11, allowNestedScroll: true });
      lenis.on("scroll", ScrollTrigger.update);
    });

    const ctx = gsap.context((self) => {
      const q = (sel: string) => gsap.utils.toArray<HTMLElement>(sel, el);

      /* 1 — opening: the name writes on FIRST; then the photo unmasks from
         behind it (starts as a thin strip centered, opens to full-bleed). The
         letters must be legible before the photo arrives, never overlapped. */
      self.add(() => {
        const letters = q("[data-open-title] .ltr");
        const mask = el.querySelector<HTMLElement>("[data-openmask]");
        const img = el.querySelector<HTMLElement>("[data-openimg]");
        if (letters.length) {
          gsap.fromTo(letters,
            { opacity: 0, y: 42 },
            { opacity: 1, y: 0, duration: 0.7, stagger: 0.045, ease: "power3.out", delay: 0.15 });
        }
        if (mask && img) {
          gsap.set(mask, { zIndex: 0 });
          gsap.set(el.querySelector("[data-open-title]"), { zIndex: 2 });
          gsap.fromTo(mask,
            { clipPath: "inset(44% 42% 44% 42% round 12px)", opacity: 0 },
            { clipPath: "inset(0% 0% 0% 0% round 0px)", opacity: 1, duration: 1.4, ease: "power2.inOut", delay: 1.1 });
          gsap.fromTo(img, { scale: 1.28 }, { scale: 1, duration: 1.4, ease: "power2.inOut", delay: 1.1 });
          gsap.to(img, { scale: 1.15, ease: "none",
            scrollTrigger: { trigger: el.querySelector("[data-ch='open']"), start: "top top", end: "bottom top", scrub: 0.6 } });
        }
      });

      /* generic fades: short rise, once, at 85% visibility */
      q("[data-fade]").forEach((n) => {
        gsap.fromTo(n, { opacity: 0, y: 26 },
          { opacity: 1, y: 0, duration: 0.65, ease: "power2.out",
            scrollTrigger: { trigger: n, start: "top 88%", once: true } });
      });

      /* 2 — the promise's words slide apart as the section scrolls through */
      q("[data-split]").forEach((h) => {
        const words = h.querySelectorAll(".w");
        if (!words.length) return;
        gsap.fromTo(words, { opacity: 0, x: (i) => (i % 2 ? 70 : -70) },
          { opacity: 1, x: 0, stagger: 0.08, ease: "power2.out",
            scrollTrigger: { trigger: h, start: "top 80%", end: "top 30%", scrub: 0.6 } });
      });

      /* 3 — services: a flex ROW of 100vw panels, slid left under a pin. The
         tween uses function values + invalidateOnRefresh so a resize re-reads
         the true panel count and viewport width. */
      const track = el.querySelector<HTMLElement>("[data-svctrack]");
      const panels = q(".pres-svc");
      const horizontal = window.matchMedia("(min-width: 760px)").matches;
      let servicesTween: gsap.core.Tween | null = null;
      if (track && panels.length > 1 && horizontal) {
        servicesTween = gsap.to(track, {
          x: () => -(panels.length - 1) * window.innerWidth,
          ease: "none",
          scrollTrigger: {
            trigger: track.parentElement,
            start: "top top",
            end: () => `+=${(panels.length - 1) * window.innerWidth}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
      }
      /* each panel's photo develops from sketch (grayscale) into color, driven
         by that panel's position INSIDE the horizontal track (containerAnimation:
         a vertical trigger never fires for panels off to the side) */
      panels.forEach((panel) => {
        const color = panel.querySelector<HTMLElement>("[data-svccolor]");
        if (!color) return;
        if (servicesTween) {
          gsap.fromTo(color, { opacity: 0 }, { opacity: 1, ease: "none",
            scrollTrigger: {
              trigger: panel,
              containerAnimation: servicesTween,
              start: "left 78%",
              end: "left 30%",
              scrub: 0.6,
            } });
        } else {
          // Vertical stack (mobile): the panel scrolls through normally.
          gsap.fromTo(color, { opacity: 0 }, { opacity: 1, ease: "none",
            scrollTrigger: { trigger: panel, start: "top 70%", end: "top 15%", scrub: 0.6 } });
        }
      });
      void variant; // the frost particles are pure CSS; the variant only gates them in JSX

      /* 4 — recent work: stacked cards peel away */
      const cards = q("[data-card]");
      if (cards.length > 1) {
        cards.forEach((card, i) => {
          if (i === cards.length - 1) return;
          gsap.to(card, {
            yPercent: -12 * (cards.length - i),
            rotate: i % 2 ? 2.5 : -2.5,
            transformOrigin: "center top",
            ease: "none",
            scrollTrigger: { trigger: card.closest("[data-stack]"), start: `${i * 22}% top`, end: `${i * 22 + 60}% top`, scrub: 0.6 },
          });
        });
        gsap.fromTo(cards, { y: 60 * Math.min(3, cards.length - 1) * -1 }, { y: 0, ease: "none",
          scrollTrigger: { trigger: cards[0].closest("[data-stack]"), start: "top bottom", end: "top top", scrub: 0.6 } });
      }

      /* 5 — the process line draws itself, then each step rises */
      q("[data-draw]").forEach((node) => {
        const path = node as unknown as SVGPathElement;
        const svg = path.ownerSVGElement;
        if (!svg) return;
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, { strokeDashoffset: 0, ease: "none",
          scrollTrigger: { trigger: svg, start: "top 80%", end: "top 25%", scrub: 0.6 } });
      });

      /* 6 — a light sweep across the guarantee */
      q("[data-sweep]").forEach((bar) => {
        gsap.fromTo(bar, { xPercent: -140 }, { xPercent: 340, ease: "power1.inOut",
          scrollTrigger: { trigger: bar.closest(".pres-guar"), start: "top 65%", end: "center 40%", scrub: 0.6 } });
      });

      /* 7 — reviews: pinned, one quote at a time, its words fading in sequence */
      const stack = el.querySelector<HTMLElement>("[data-revstack]");
      const quotes = q("[data-revquote]");
      if (stack && quotes.length > 1) {
        // Stack the quotes in one grid cell (JS only: without it they read in flow).
        gsap.set(quotes, { gridArea: "1 / 1", justifySelf: "start" });
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el.querySelector("[data-ch='rev']"),
            start: "top top",
            end: `+=${quotes.length * 80}%`,
            pin: true,
            scrub: 0.6,
          },
        });
        quotes.forEach((fig, i) => {
          const words = fig.querySelectorAll(".w");
          tl.fromTo(fig, { opacity: 0 }, { opacity: 1, duration: 0.45 }, i === 0 ? 0 : undefined);
          if (words.length) tl.fromTo(words, { opacity: 0.12 }, { opacity: 1, stagger: 0.05, duration: 0.7 }, "<");
          if (i < quotes.length - 1) tl.to(fig, { opacity: 0, duration: 0.35 }, "+=0.7");
        });
      } else {
        quotes.forEach((fig) => {
          const words = fig.querySelectorAll(".w");
          gsap.fromTo(fig, { opacity: 0 }, { opacity: 1, duration: 0.6,
            scrollTrigger: { trigger: fig, start: "top 75%", once: true } });
          if (words.length) {
            gsap.fromTo(words, { opacity: 0.12 }, { opacity: 1, stagger: 0.05, duration: 0.5,
              scrollTrigger: { trigger: fig, start: "top 75%", once: true } });
          }
        });
      }

      /* 8 — the area's towns light up one by one */
      q("[data-town]").forEach((town) => {
        gsap.fromTo(town, { opacity: 0.14, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.4, ease: "power2.out",
          scrollTrigger: { trigger: town, start: "top 90%", once: true } });
      });

      /* the thin progress line, scaleY'd by total page progress */
      const prog = el.querySelector<HTMLElement>("[data-prog]");
      if (prog) {
        gsap.set(prog, { scaleY: 0, transformOrigin: "top" });
        ScrollTrigger.create({
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (st) => gsap.set(prog, { scaleY: st.progress }),
        });
      }
    }, el);

    /* Re-measure after fonts and photos arrive: pinned distances depend on them. */
    const refresh = () => ScrollTrigger.refresh();
    if (document.readyState !== "complete") window.addEventListener("load", refresh, { once: true });
    const t = window.setTimeout(refresh, 1200);
    // Photos arriving late change panel/stack heights: refresh as each loads.
    el.querySelectorAll("img").forEach((img) => {
      if (!img.complete) img.addEventListener("load", refresh, { once: true });
    });
    if (document.fonts?.ready) void document.fonts.ready.then(refresh);

    return () => {
      cancelled = true;
      window.clearTimeout(t);
      window.removeEventListener("load", refresh);
      gsap.ticker.remove(tick);
      lenis?.destroy();
      ctx.revert();
    };
  }, [root, reduce, lang, variant]);
}

/* Frost drift over the AC panels (appliance variant only). */

export default function Presentation() {
  const [, params] = useRoute("/preview/:token/presentacion");
  const token = params?.token ?? "";
  const site = usePublishedSite({ preview: token });
  const [lang, setLang] = useState<Lang>("es");
  const root = useRef<HTMLElement | null>(null);
  const reduce = useMemo(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );

  useEffect(() => {
    const robots = Object.assign(document.createElement("meta"), { name: "robots", content: "noindex, nofollow" });
    document.head.append(robots);
    return () => robots.remove();
  }, []);

  if (!token || site?.status === "notfound") return <NotFound />;
  if (site?.status === "disabled") {
    return <StatusScreen title="Esta presentación ya no está disponible" detail="This presentation is no longer available." />;
  }
  if (!site) return <StatusScreen kind="loading" title="Cargando… / Loading…" />;
  if (site.status === "error") {
    return <StatusScreen kind="error" title="No se pudo cargar la presentación / Could not load this presentation" detail={site.message} />;
  }

  const template = site.template;
  const variant: Variant = template.slug === "hvac" ? "appliance" : "handyman";
  return (
    <PresentationBody
      template={template}
      variant={variant}
      token={token}
      lang={lang}
      setLang={setLang}
      root={root}
      reduce={reduce}
    />
  );
}

function PresentationBody({
  template, variant, token, lang, setLang, root, reduce,
}: {
  template: BusinessTemplate;
  variant: Variant;
  token: string;
  lang: Lang;
  setLang: (l: Lang) => void;
  root: React.RefObject<HTMLElement | null>;
  reduce: boolean;
}) {
  const { brand } = template;
  const c = COPY[lang];
  const v = VARIANTS[variant]?.[lang];
  const chapters = useChapters(template, lang);
  const palette = template.brand.palette;
  const plwToken = plwPreviewToken({ preview: token });

  // CSS custom properties from the record's own palette; AC/appliance variant is navy+icy blue.
  const colors = variant === "appliance"
    ? { bg: "#071826", surface: "#0B2239", acc: palette.primary, paper: "#EAF6FD" }
    : { bg: "#0a0b0d", surface: "#14161a", acc: palette.primary, paper: palette.accent.startsWith("#") ? palette.accent : "#f4f1ea" };
  const accent = variant === "appliance" ? (palette.heroIconTo || "#70D6F9") : palette.primary;

  const photoUrls = useMemo(
    () => [template.media?.hero, ...chapters.gallery, template.media?.teamPortrait].filter((u): u is string => !!u),
    [template.media, chapters.gallery],
  );
  usePreload(photoUrls);
  usePresentationMotion(root, reduce, lang, variant);

  // Guard: a record with no photos at all still reads as a page.
  const hero = template.media?.hero || photoUrls[0] || "";

  return (
    <div
      ref={root as React.RefObject<HTMLDivElement>}
      className="pres"
      style={{
        ["--bg" as never]: colors.bg,
        ["--surface" as never]: colors.surface,
        ["--acc" as never]: accent,
        ["--paper" as never]: colors.paper,
        ["--pv" as never]: "0px",
      }}
    >
      <div className="pres-grain" aria-hidden="true" />
      <div className="pres-vig" aria-hidden="true" />
      <div className="pres-prog" aria-hidden="true"><b data-prog /></div>

      <header className="pres-head">
        <b>{brand.name}</b>
        <div className="pres-head-r">
          <button type="button" className="pres-lang" onClick={() => setLang(lang === "es" ? "en" : "es")}>
            {lang === "es" ? "EN" : "ES"}
          </button>
          <a className="tel" href={brand.phoneHref}>{brand.phone}</a>
        </div>
      </header>

      <main>
        {/* 1 — OPENING: name writes on letter by letter, photo reveals through a mask */}
        <section className="pres-open" data-ch="open">
          <div className="pres-open-inner">
            {hero && (
              <div className="pres-open-photo" data-openmask>
                <img src={hero} alt="" data-openimg fetchPriority="high" />
              </div>
            )}
            <h1 className="pres-open-title" data-open-title aria-label={brand.name}>
              {brand.name.split("").map((ch, i) => (
                <span key={`${ch}-${i}`} className="ltr" aria-hidden="true">{ch === " " ? "\u00A0" : ch}</span>
              ))}
            </h1>
            <p className="pres-open-sub" data-fade>
              {template.content[lang].hero.eyebrow}
            </p>
            <p className="pres-open-hint" data-fade>
              {c.hint} <ArrowDown style={{ display: "inline", width: 12, height: 12, verticalAlign: "middle" }} />
            </p>
          </div>
        </section>

        {/* 2 — THE PROMISE: giant type that splits apart on scroll */}
        <section className="pres-promise" data-ch="promise">
          <div>
            <p className="kicker" data-fade>{pick(lang, "Our promise", "Nuestra promesa")}</p>
            <h2 data-split>{joinWords(v?.promiseTitle ?? c.promiseTitle, (w, key) => (
              <span key={key} className="w">{w}</span>
            ))}</h2>
            <p data-fade>{v?.promiseSub ?? c.promiseSub}</p>
          </div>
        </section>

        {/* 3 — SERVICES: pinned horizontal panels, each photo developing from sketch to color */}
        <section className="pres-svc-wrap" data-ch="services">
          <div className="pres-svc-track" data-svctrack>
            {chapters.services.map((title, i) => (
              <article className="pres-svc" key={`${title}-${i}`}>
                <div className="pres-svc-photo">
                  <img src={chapters.gallery[i % Math.max(chapters.gallery.length, 1)] ?? hero} alt="" loading={i === 0 ? "eager" : "lazy"} />
                  <div className="color" data-svccolor><img src={chapters.gallery[i % Math.max(chapters.gallery.length, 1)] ?? hero} alt="" loading="lazy" /></div>
                </div>
                {variant === "appliance" && i < 2 && <Frost />}
                <div className="pres-svc-info">
                  <div className="pres-svc-txt">
                    <p className="kicker" data-fade>{c.servicesKicker}</p>
                    <h3>{title}</h3>
                    <p>{template.content[lang].services.items[i]?.blurb}</p>
                  </div>
                  <div className="pres-svc-num">{String(i + 1).padStart(2, "0")}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 4 — RECENT WORK: stacked cards peel away */}
        <section className="pres-work" data-ch="work">
          <div className="pres-work-head">
            <p className="kicker" data-fade>{c.workKicker}</p>
            <h2 className="serif" data-fade>{c.workTitle}</h2>
          </div>
          <div className="pres-stack" data-stack>
            {chapters.gallery.slice(0, 4).map((src, i) => (
              <figure className="pres-card" key={`${src}-${i}`} data-card={i}>
                <img src={src} alt="" loading="lazy" />
                {chapters.captions[i] && <figcaption>{chapters.captions[i]}</figcaption>}
              </figure>
            ))}
          </div>
        </section>

        {/* 5 — HOW IT WORKS: a line draws itself through the four steps */}
        <section className="pres-how" data-ch="how">
          <div className="pres-how-inner">
            <p className="kicker" style={{ textAlign: "center" }} data-fade>{c.howKicker}</p>
            <h2 data-fade>{c.howTitle}</h2>
            <svg className="pres-how-line" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">
              <path className="rail" d="M0 30 H1000" strokeWidth="2" fill="none" />
              <path className="draw" data-draw d="M0 30 H1000" strokeWidth="3" fill="none" />
            </svg>
            <div className="pres-steps">
              {chapters.steps.map((s, i) => (
                <div className="pres-step" key={`${s.title}-${i}`} data-fade>
                  <i>{String(i + 1).padStart(2, "0")}</i>
                  <b>{s.title}</b>
                  <span>{s.blurb}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6 — GUARANTEE with a light sweep */}
        <section className="pres-guar" data-ch="guar">
          <div>
            <p className="kicker" data-fade>{c.guarKicker}</p>
            <h2 data-fade>
              {template.facts
                ? pick(lang, template.facts.guaranteeEn.title, template.facts.guaranteeEs.title)
                : pick(lang, "Work guaranteed", "Trabajo garantizado")}
              <span className="sweep" aria-hidden="true"><i data-sweep /></span>
            </h2>
            <p data-fade>
              {template.facts
                ? pick(lang, template.facts.guaranteeEn.blurb, template.facts.guaranteeEs.blurb)
                : c.guarSub}
            </p>
          </div>
        </section>

        {/* 7 — REVIEWS: pinned; one quote at a time, its words fading in sequence */}
        <section className="pres-rev" data-ch="rev">
          <div data-revstack>
            <p className="kicker" data-fade>{c.revKicker}</p>
            {chapters.reviews.map((r, i) => (
              <figure key={`${r.name}-${i}`} data-revquote style={{ margin: 0 }}>
                <blockquote>
                  {joinWords(r.quote, (w, key) => <span key={key} className="w">{w}</span>)}
                </blockquote>
                <figcaption>{r.name} <span>· {r.role}</span></figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* 8 — SERVICE AREA: stylized map, names light up */}
        <section className="pres-area" data-ch="area">
          <div className="pres-area-inner">
            <div className="pres-map" aria-hidden="true">
              <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
                <path className="rail" d="M-10 220 C 80 200 140 160 200 150 S 330 90 420 70" stroke="rgba(244,241,234,0.12)" strokeWidth="1.5" fill="none" />
                <path className="rail" d="M120 -10 C 150 80 180 120 200 150 S 240 250 260 320" stroke="rgba(244,241,234,0.12)" strokeWidth="1.5" fill="none" />
              </svg>
              <span className="ring" style={{ width: 90, height: 90 }} />
              <span className="ring" style={{ width: 170, height: 170 }} />
              <span className="ring" style={{ width: 250, height: 250 }} />
              <span className="pin" />
            </div>
            <div>
              <p className="kicker" data-fade>{c.areaKicker}</p>
              <h2 data-fade>{c.areaTitle(brand.city.split(",")[0]!.trim())}</h2>
              <ul className="pres-towns">
                {chapters.areas.map((town, i) => (
                  <li key={`${town}-${i}`} data-town>{town}</li>
                ))}
              </ul>
              <address className="addr" style={{ fontStyle: "normal" }} data-fade>{brand.address}</address>
            </div>
          </div>
        </section>

        {/* 9 — CLOSING CTA + preview conversion footer */}
        <section className="pres-close" data-ch="close">
          <div>
            <p className="kicker" data-fade>{c.closeKicker}</p>
            <h2 data-fade>{c.closeTitle}</h2>
            <p className="sub" data-fade>{c.closeSub}</p>
            <div className="pres-cta">
              <a className="tel" href={brand.phoneHref}><Phone style={{ width: 20, height: 20 }} /> {brand.phone}</a>
              <a className="ghost" target="_blank" rel="noopener noreferrer" href={whatsappLink(brand, pick(lang, `Hi ${brand.name}! I have a question.`, `¡Hola ${brand.name}! Tengo una consulta.`))}>
                <MessageCircle style={{ width: 18, height: 18 }} /> WhatsApp
              </a>
              <a className="ghost" target="_blank" rel="noopener noreferrer" href={waLink("18884008759", pick(lang, `Hello! I saw the ${brand.name} website and I'd like a quote.`, `¡Hola! Vi el sitio web de ${brand.name} y quiero una cotización.`))}>
                {c.quoteCta}
              </a>
            </div>
            <div className="meta">
              <span>{c.hoursLabel}: {template.availability?.[lang] ?? template.content[lang].footer.hours}</span>
              <span>{c.whereLabel}: {brand.city}</span>
            </div>
          </div>
        </section>
      </main>

      {plwToken === null && (
        <div data-preview-banner className="sticky bottom-0 z-[70] flex items-center justify-center gap-2 bg-amber-400 px-4 py-1.5 text-center text-xs font-semibold text-slate-900">
          Vista previa: este sitio todavía no está publicado. · Preview: this site is not published yet.
        </div>
      )}
      <PreviewConversionAsk token={token} businessName={brand.name} />
    </div>
  );
}

/** Frost drift over the AC panels (appliance variant only). */
function Frost() {
  const flakes = useMemo(() => Array.from({ length: 14 }, (_, i) => ({
    left: `${(i * 37 + 11) % 100}%`,
    size: 3 + ((i * 13) % 7),
    dur: 7 + ((i * 5) % 9),
    delay: -(i * 1.7),
  })), []);
  return (
    <div className="pres-frost" aria-hidden="true">
      {flakes.map((f, i) => (
        <i key={i} style={{ left: f.left, width: f.size, height: f.size, animationDuration: `${f.dur}s`, animationDelay: `${f.delay}s` }} />
      ))}
    </div>
  );
}

/* The same conversion footer the preview page ends with: the owner reading this
   presentation is exactly the person it is for. */
function PreviewConversionAsk({ token, businessName }: { token: string; businessName: string }) {
  const wa = (text: string) => waLink("18884008759", text);
  return (
    <section className="text-white pb-28 lg:pb-16 pt-16 bg-slate-950" style={{ background: "var(--bg)" }}>
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 className="text-2xl sm:text-3xl tracking-tight font-editorial font-medium sm:text-4xl">
          ¿Le gusta este diseño para su negocio?
        </h2>
        <p className="mt-1 text-white/60 text-sm">Like this design for your business?</p>
        <p className="mt-4 text-white/80 max-w-xl mx-auto">
          Esto es una vista previa de su sitio web. Contáctenos para publicarlo o
          hacerle cambios. <span className="text-white/50">This is a preview of your website — contact us to publish it or make changes.</span>
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={wa(`¡Hola! Me gustó el sitio web de "${businessName}" que me envió. Sí lo quiero. 🎉`)}
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 font-bold px-6 py-4 rounded-full text-white shadow-xl"
            style={{ backgroundColor: "#25D366" }}
          >
            Sí, quiero este sitio
          </a>
          <a
            href={`/preview/${token}`}
            className="inline-flex items-center justify-center gap-2 font-bold px-6 py-4 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white"
          >
            Ver el sitio web
          </a>
        </div>
      </div>
    </section>
  );
}
