import { useContext, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Phone, ArrowRight, Play, Pause, X, Check, MessageCircle, Clapperboard } from "lucide-react";
import type { Lang } from "@/templates/types";
import { ChangePhotoButton } from "@/editor/editable";
import { pick } from "@/lib/i18n";
import { IconSwap } from "@/components/icon-swap";
import { whatsappLink, WhatsAppButton } from "@/sites/shared/whatsapp";
import { SiteImage, SiteRoot, Text, Sample, isSampleContent, type SiteProps } from "./ui";
import { resolveFacts, TRUST_SIGNALS } from "./data";
import { useHeroShader, shaderCanRead } from "./hero-shader";
import { scrollToHash } from "./motion";
import { CountUp } from "./effects";

/* Play/pause for a muted looping video. Never autoplays for someone who asked the
   OS to minimize motion; decided before first paint, so it never starts and stops. */
export function useLoopingVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoPlaying, setVideoPlaying] = useState(
    () => !(typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches),
  );
  const toggleVideo = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) void v.play();
    else v.pause();
  };
  return { videoRef, videoPlaying, setVideoPlaying, toggleVideo };
}

export function VideoToggle({ playing, onClick, lang }: { playing: boolean; onClick: () => void; lang: Lang }) {
  return (
    <button type="button" onClick={onClick} className="round-btn" aria-label={playing ? pick(lang, "Pause video", "Pausar video") : pick(lang, "Play video", "Reproducir video")}>
      <IconSwap swapped={playing} from={<Play className="translate-x-px" />} to={<Pause />} />
    </button>
  );
}

/* TOP BAR — the template's availability line, until the page scrolls. */
export function AvailabilityBar({ template, brand, lang }: SiteProps) {
  const availability = template.availability;
  if (!availability) return null;
  return (
    <a href="#contact" className="storm">
      <span className="dot" aria-hidden="true" />
      <strong>{pick(lang, "Send us a request online, any time", "Envíenos su solicitud en línea, a cualquier hora")}</strong>
      {/* Up to a tablet the top bar shows the line only: the phone bar has the number. */}
      <span className="mono">{availability[lang]} · {brand.phone}</span>
    </a>
  );
}

/* NAV — the section links inline on a wide screen; below that, a full-screen menu. */
export function SiteHeader({ template, brand, t, lang, setLang }: SiteProps & { setLang: (lang: Lang) => void }) {
  const HeroIcon = brand.heroIcon;
  const root = useContext(SiteRoot);
  const [menuOpen, setMenuOpen] = useState(false);
  const goTo = useRef<string | null>(null);
  // Each only when its section renders.
  const links = [
    template.inventory && { href: "#inventory", label: pick(lang, "Inventory", "Inventario") },
    { href: "#services", label: t.nav.services },
    template.videoGallery && { href: "#videos", label: "Videos" },
    !!template.media?.gallery.length && { href: "#gallery", label: pick(lang, "Work", "Trabajos") },
    t.process.items.length > 0 && { href: "#process", label: t.nav.process },
    t.testimonials.items.length > 0 && { href: "#testimonials", label: t.nav.testimonials },
    { href: "#faq", label: t.nav.faq },
  ].filter((l): l is { href: string; label: string } => !!l);
  const langButton = !template.lockedLang && (
    <button type="button" className="square-btn mono" onClick={() => setLang(lang === "en" ? "es" : "en")} aria-label={pick(lang, "Ver en español", "View in English")}>
      {lang === "en" ? "ES" : "EN"}
    </button>
  );
  return (
    <header className="nav">
      <div className="wrap">
        {/* A long business name truncates rather than push the buttons off a phone screen. */}
        <a href="#top" className="mark">
          {brand.logo ? <img src={brand.logo} alt="" /> : <span className="mark-icon"><HeroIcon /></span>}
          <div><b>{brand.name}</b><span>{brand.city}</span></div>
        </a>
        <nav aria-label={pick(lang, "Sections", "Secciones")}>
          <ul className="nav-links">
            {links.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
          </ul>
        </nav>
        {langButton}
        <a href={brand.phoneHref} className="tel">{brand.phone}<span className="sr-only"> · {t.nav.call}</span></a>
        <a href="#contact" className="btn nav-cta">{t.nav.contact}</a>
        <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
          <Dialog.Trigger className="square-btn burger" aria-label={pick(lang, "Menu", "Menú")}><i /></Dialog.Trigger>
          {/* Into the site's root, so the menu takes the site's colors and type. */}
          <Dialog.Portal container={root}>
            <Dialog.Content
              className="menu"
              aria-describedby={undefined}
              onCloseAutoFocus={(e) => {
                // A chosen link scrolls once the menu has let go of the page.
                const target = goTo.current;
                if (!target) return;
                goTo.current = null;
                e.preventDefault();
                requestAnimationFrame(() => scrollToHash(target));
              }}
            >
              <div className="menu-top">
                <Dialog.Title>{brand.name}</Dialog.Title>
                <Dialog.Close className="square-btn" aria-label={pick(lang, "Close menu", "Cerrar menú")}><X /></Dialog.Close>
              </div>
              <ol>
                {[...links, { href: "#contact", label: t.nav.contact }].map((l) => (
                  <li key={l.href}>
                    <a href={l.href} onClick={(e) => { e.preventDefault(); goTo.current = l.href; setMenuOpen(false); }}>{l.label}</a>
                  </li>
                ))}
              </ol>
              <div className="menu-cta">
                <a href={brand.phoneHref} className="btn"><Phone /> {brand.phone}</a>
                <WhatsAppButton href={whatsappLink(brand, pick(lang, `Hi ${brand.name}! I have a question.`, `¡Hola ${brand.name}! Tengo una consulta.`))} className="btn wa">
                  <MessageCircle /> WhatsApp
                </WhatsAppButton>
                {langButton}
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  );
}

/** The headline's size by its length, so a long one still fits the first screen. */
function titleSize(text: string): string {
  const n = text.length;
  return n <= 40 ? "h1-xl" : n <= 50 ? "h1-l" : n <= 60 ? "h1-m" : "h1-s";
}

/* HERO — the photo (redrawn by the shader where it can) or the looping film, full screen. */
export function Hero({ template, brand, p, t, lang, draftToken }: SiteProps) {
  const media = template.media;
  const HeroIcon = brand.heroIcon;
  const stage = useRef<HTMLElement | null>(null);
  const canvas = useRef<HTMLCanvasElement | null>(null);
  const img = useRef<HTMLImageElement | null>(null);
  const { videoRef, videoPlaying, setVideoPlaying, toggleVideo } = useLoopingVideo();
  const photo = media?.heroVideo ? undefined : media?.hero;
  const shade = shaderCanRead(photo);
  useHeroShader(stage, canvas, img, { src: shade ? photo : undefined, focus: media?.heroFocus, haze: p.accent, dark: p.heroFrom });
  const h = t.hero;
  return (
    <section id="top" className="hero" ref={stage}>
      <div className="hero-media">
        {media?.heroVideo ? (
          <video
            ref={videoRef}
            src={media.heroVideo}
            poster={media.heroPoster ?? media.hero}
            autoPlay={videoPlaying}
            muted loop playsInline preload="metadata"
            onPlay={() => setVideoPlaying(true)}
            onPause={() => setVideoPlaying(false)}
            aria-label={pick(lang, `${brand.name} film`, `Video de ${brand.name}`)}
          />
        ) : photo ? (
          <>
            <SiteImage
              src={photo} alt={brand.name} palette={p} lang={lang} loading="eager" position={media?.heroFocus}
              className="" imgRef={(el) => { img.current = el; }} crossOrigin={shade ? "anonymous" : undefined}
            />
            {/* A new photo (the editor) gets a fresh canvas and WebGL context. */}
            {shade && <canvas key={photo} ref={canvas} aria-hidden="true" />}
          </>
        ) : (
          <div className="hero-icon" style={{ background: `linear-gradient(135deg, ${p.heroFrom}, ${p.heroTo})` }}><HeroIcon /></div>
        )}
      </div>
      <div className="hero-tool">
        {photo && <ChangePhotoButton path={["media", "hero"]} />}
        {media?.heroVideo && <VideoToggle playing={videoPlaying} onClick={toggleVideo} lang={lang} />}
      </div>
      <div className="hero-copy">
        <div className="wrap">
          <div>
            {brand.logo && <img src={brand.logo} alt="" className="hero-logo" data-in="1" />}
            <div className="eyebrow mono" data-in="1"><Text path={["content", lang, "hero", "eyebrow"]} value={h.eyebrow} /></div>
            <h1 className={`disp ${titleSize(`${h.title1} ${h.title2}`)}`} data-in="2">
              <Text path={["content", lang, "hero", "title1"]} value={h.title1} />{" "}
              <em><Text path={["content", lang, "hero", "title2"]} value={h.title2} /></em>
            </h1>
          </div>
          <div className="hero-side" data-in="3">
            <Text as="p" path={["content", lang, "footer", "tagline"]} value={t.footer.tagline} multiline />
            <div className="hero-cta">
              <a href={template.inventory ? "#inventory" : "#contact"} className="btn">{h.cta1} <ArrowRight /></a>
              <a href={brand.phoneHref} className="btn ghost"><Phone /> {brand.phone}</a>
              {template.videoGallery && <a href="#videos" className="btn ghost"><Play /> {pick(lang, "Watch videos", "Ver videos")}</a>}
              {draftToken && <a href={`/preview/${draftToken}/presentacion`} className="btn ghost"><Clapperboard /> {pick(lang, "View animated presentation", "Ver presentación animada")}</a>}
            </div>
          </div>
          {h.badges.length > 0 && (
            <div className="proof mono" data-in="4">
              {h.badges.map((b) => <span key={b}><Check aria-hidden="true" />{b}</span>)}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* STATEMENT — who the business is, sliding up over the hero: its own words, how to
   reach it, its team, and its figures. The hero's two trust lines and figures are
   claims, tagged as samples on a generic template until staff confirm them. */
export function Statement({ template, brand, p, t, lang }: SiteProps) {
  const h = t.hero;
  const portrait = template.media?.teamPortrait;
  // Only a template's own figures: the default words repeat the chips under them.
  const stats = template.facts?.stats && resolveFacts(template)?.stats;
  const claims = [h.trustTitle && [h.trustTitle, h.trustSubtitle], h.ratingTitle && [h.ratingTitle, h.ratingSubtitle]]
    .filter((c): c is string[] => !!c);
  // Generic promises: a real business never made them.
  const chips = !template.realBusiness;
  return (
    <section className={`statement${portrait ? "" : " no-photo"}`} aria-label={brand.name}>
      <div className="wrap grid12">
        <h2 className="disp" data-reveal=""><Text path={["content", lang, "hero", "subtitle"]} value={h.subtitle} multiline /></h2>
        <div className="who" data-reveal="2">
          <ul className="rows">
            <li><span>{pick(lang, "Phone", "Teléfono")}</span><a href={brand.phoneHref}>{brand.phone}</a></li>
            {brand.phoneAlt && <li><span>{pick(lang, "Also", "También")}</span><a href={brand.phoneAltHref ?? `tel:${brand.phoneAlt.replace(/[^\d+]/g, "")}`}>{brand.phoneAlt}</a></li>}
            <li><span>{t.footer.hoursLabel}</span><span>{template.availability?.[lang] ?? t.footer.hours}</span></li>
            <li><span>{pick(lang, "Where", "Dónde")}</span><span>{brand.address}</span></li>
            {claims.map(([title, sub]) => <li key={title}><span>{title}</span><span>{sub}</span></li>)}
          </ul>
          {claims.length > 0 && <Sample template={template} lang={lang} />}
        </div>
        {portrait && (
          <figure data-reveal="3">
            <div className="ph" data-mask=""><SiteImage src={portrait} alt={pick(lang, `The ${brand.name} team`, `El equipo de ${brand.name}`)} palette={p} lang={lang} className="" /></div>
            <figcaption className="cap"><span>{pick(lang, "The team", "El equipo")}</span><span className="muted">{brand.city}</span></figcaption>
          </figure>
        )}
        {stats && (
          <div className="stats" style={{ ["--n" as never]: Math.min(stats.length, 4) }} data-reveal="">
            {stats.map((s) => (
              <div key={s.labelEn}>
                <b><CountUp value={pick(lang, s.value, s.valueEs || s.value)} /></b>
                <span>{pick(lang, s.labelEn, s.labelEs)}</span>
              </div>
            ))}
          </div>
        )}
        {(chips || (stats && isSampleContent(template))) && (
          <ul className="chips" data-reveal="">
            {isSampleContent(template) && <li className="sample-li"><Sample template={template} lang={lang} /></li>}
            {chips && TRUST_SIGNALS.map((s) => <li key={s.en}><s.Icon aria-hidden="true" />{s[lang]}</li>)}
          </ul>
        )}
      </div>
    </section>
  );
}
