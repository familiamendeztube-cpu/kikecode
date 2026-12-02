import { useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Phone, ArrowRight, Play, X, ChevronLeft, ChevronRight, Check } from "lucide-react";
import type { Lang } from "@/templates/types";
import { pick } from "@/lib/i18n";
import { useReturnFocus } from "@/sites/shared/return-focus";
import { SiteImage, SecHead, Sample, type SiteProps } from "./ui";
import { useLoopingVideo, VideoToggle } from "./hero";

const two = (n: number) => String(n).padStart(2, "0");

/* VIDEO GALLERY — click-to-play portrait videos (no autoplay, preload none: fast on a phone). */
export function VideoGallery({ template, lang }: SiteProps) {
  const vg = template.videoGallery;
  if (!vg?.items.length) return null;
  const cta = vg.ctaLabel ? vg.ctaLabel[lang] : pick(lang, "Get a similar project", "Quiero un proyecto así");
  return (
    <section id="videos" className="pad dk notch">
      <div className="wrap">
        <SecHead kicker={vg.eyebrow ? vg.eyebrow[lang] : pick(lang, "Real work, on video", "Trabajo real, en video")} title={vg.title[lang]} lede={vg.blurb[lang]} />
        <div className="cards vids">
          {vg.items.map((v, i) => <VideoCard key={v.src} src={v.src} poster={v.poster} title={v.title[lang]} caption={v.caption[lang]} cta={cta} reveal={String((i % 3) + 1)} />)}
        </div>
      </div>
    </section>
  );
}

function VideoCard({ src, poster, title, caption, cta, reveal }: { src: string; poster?: string; title: string; caption: string; cta: string; reveal: string }) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);
  return (
    <figure className="vid" data-reveal={reveal}>
      <div className="ph">
        <video
          ref={ref} src={src} poster={poster} playsInline controls={playing} preload="none"
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)}
        />
        {!playing && (
          <button type="button" className="play" onClick={() => { void ref.current?.play(); }} aria-label={title}>
            <span><Play /></span>
          </button>
        )}
      </div>
      <figcaption>
        <h3 className="disp">{title}</h3>
        <p className="muted">{caption}</p>
        <a href="#contact" className="link">{cta} <ArrowRight /></a>
      </figcaption>
    </figure>
  );
}

/* IN ACTION — a full-bleed film or photo that settles as it scrolls in, and words
   sliding up over it. A template's brand film plays here. Without one, a generic
   template shows its last gallery photo under generic promises (tagged as samples);
   a real business, which never made them, gets the film only. */
export function InAction({ template, brand, p, lang }: SiteProps) {
  const media = template.media;
  const { videoRef, videoPlaying, setVideoPlaying, toggleVideo } = useLoopingVideo();
  const photo = !media?.video && !template.realBusiness && media && media.gallery.length >= 2 ? media.gallery[media.gallery.length - 1] : undefined;
  if (!media?.video && !photo) return null;
  return (
    <div className="crew-wrap">
      <figure className="bleed" data-zoom="">
        {media?.video ? (
          <video
            ref={videoRef} src={media.video} poster={media.hero} autoPlay={videoPlaying} muted loop playsInline preload="metadata"
            onPlay={() => setVideoPlaying(true)} onPause={() => setVideoPlaying(false)}
            aria-label={pick(lang, `${brand.name} brand film`, `Video de ${brand.name}`)}
          />
        ) : (
          <SiteImage src={photo} alt={pick(lang, `${brand.name} on the job`, `${brand.name} trabajando`)} palette={p} lang={lang} className="" />
        )}
        <figcaption className="mono"><span>{brand.name}</span><span>{brand.city}</span></figcaption>
        {media?.video && <VideoToggle playing={videoPlaying} onClick={toggleVideo} lang={lang} />}
      </figure>
      <section className="st2">
        <div className="wrap grid12">
          {template.realBusiness ? (
            <h2 className="disp" data-reveal="">
              {pick(lang, `A behind-the-scenes look at how ${brand.name} works, job after job.`, `Un vistazo a cómo trabaja ${brand.name}, trabajo tras trabajo.`)}
            </h2>
          ) : (
            <h2 className="disp" data-reveal="">
              {pick(lang,
                "From the first hello to the last detail: careful prep, quality materials, and everything left clean.",
                "Del primer saludo al último detalle: preparación cuidadosa, buenos materiales y todo limpio al terminar.")}
            </h2>
          )}
          <div className="row" data-reveal="2">
            {!template.realBusiness && (
              <ul className="checks">
                {pick(lang,
                  ["Upfront pricing, no surprises", "Photos and updates as the work gets done", "Clear from start to finish"],
                  ["Precios claros, sin sorpresas", "Fotos y avisos mientras avanza el trabajo", "Claro de principio a fin"]).map((li) => (
                  <li key={li}><Check aria-hidden="true" />{li}</li>
                ))}
              </ul>
            )}
            <a href={brand.phoneHref} className="btn solid"><Phone /> {brand.phone}</a>
            {!template.realBusiness && <Sample template={template} lang={lang} />}
          </div>
        </div>
      </section>
    </div>
  );
}

/* TRANSFORMATION — before, during, after: a picker and the stage it switches. */
export function Transformation({ template, lang }: SiteProps) {
  const tr = template.transformation;
  const [on, setOn] = useState(0);
  if (!tr?.steps.length) return null;
  const i = Math.min(on, tr.steps.length - 1);
  const cur = tr.steps[i]!;
  return (
    <section id="transformation" className="pad dk notch">
      <div className="wrap">
        <SecHead kicker={pick(lang, "The transformation", "La transformación")} title={tr.title[lang]} lede={tr.blurb[lang]} />
        <div className="viz">
          <div className="viz-stage" data-reveal="">
            {tr.steps.map((s, k) => <img key={s.src} src={s.src} alt={k === i ? s.label[lang] : ""} data-on={k === i ? "" : undefined} loading="lazy" />)}
            {/* Re-mounted on each switch, so the light sweeps across once more. */}
            <span key={i} className="sweep" data-go="" aria-hidden="true" />
            <span className="badge mono">{two(i + 1)} / {two(tr.steps.length)} · {cur.phase[lang]}</span>
          </div>
          <div className="viz-panel" data-reveal="2">
            <div className="tabs" role="group" aria-label={pick(lang, "Stage", "Etapa")}>
              {tr.steps.map((s, k) => (
                <button key={s.src} type="button" aria-pressed={k === i} onClick={() => setOn(k)}>{s.phase[lang]}</button>
              ))}
            </div>
            <h3 className="disp" aria-live="polite">{cur.label[lang]}</h3>
            <p>{cur.caption[lang]}</p>
            <a href="#contact" className="btn">{pick(lang, "Get a similar project", "Quiero un proyecto así")} <ArrowRight /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* RECENT WORK — a staggered, editorial gallery; a photo opens full size. */
export function Gallery({ template, p, lang }: SiteProps) {
  const [open, setOpen] = useState<number | null>(null);
  const media = template.media;
  const captions = template.galleryCaptions?.[lang] ?? [];
  if (!media?.gallery.length) return null;
  return (
    <section id="gallery" className="pad">
      <div className="wrap">
        <SecHead kicker={pick(lang, "Recent work", "Trabajos recientes")} title={pick(lang, "Real projects, real results", "Proyectos reales, resultados reales")} />
        <div className="jobs-grid">
          {media.gallery.map((src, i) => (
            <figure key={src} className="job" data-reveal="">
              <button type="button" onClick={() => setOpen(i)} aria-label={pick(lang, `Enlarge photo ${i + 1}`, `Ampliar foto ${i + 1}`) + (captions[i] ? `: ${captions[i]}` : "")}>
                <div className="ph" data-mask=""><SiteImage src={src} alt={captions[i] ?? ""} palette={p} lang={lang} className="" /></div>
                {captions[i] && <h3>{captions[i]}</h3>}
                <div className="meta mono">{two(i + 1)} / {two(media.gallery.length)}</div>
              </button>
            </figure>
          ))}
        </div>
      </div>
      <Lightbox photos={media.gallery} captions={captions} index={open} onIndex={setOpen} lang={lang} />
    </section>
  );
}

/* LIGHTBOX — a gallery photo full size. Arrows, ←/→ and a swipe step through the
   photos without animating (people flip through many in a row); opening fades and grows
   from 95% and closing is quicker than opening. A click beside the photo or Esc closes it. */
function Lightbox({ photos, captions, index, onIndex, lang }: {
  photos: string[];
  captions: string[];
  index: number | null;
  onIndex: (i: number | null) => void;
  lang: Lang;
}) {
  const focus = useReturnFocus();
  const swipe = useRef({ x: 0, moved: false });
  const n = photos.length;
  const step = (by: number) => { if (index !== null) onIndex((index + by + n) % n); };
  const control = "absolute grid place-items-center w-11 h-11 rounded-full bg-white/10 text-white hover:bg-white/20 active:scale-95 transition-[background-color,scale] duration-150 focus-visible:outline-2 focus-visible:outline-white";
  return (
    <Dialog.Root open={index !== null} onOpenChange={(o) => { if (!o) onIndex(null); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:duration-200 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:duration-150" />
        <Dialog.Content
          {...focus}
          aria-describedby={undefined}
          onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
          onPointerDown={(e) => { swipe.current = { x: e.clientX, moved: false }; }}
          onPointerUp={(e) => {
            const dx = e.clientX - swipe.current.x;
            if (Math.abs(dx) > 50) { swipe.current.moved = true; step(dx < 0 ? 1 : -1); }
          }}
          onClick={(e) => { if (e.target === e.currentTarget && !swipe.current.moved) onIndex(null); }}
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-3 px-4 py-16 sm:px-20 outline-none ease-out data-[state=open]:animate-in data-[state=open]:fade-in-0 motion-safe:data-[state=open]:zoom-in-95 data-[state=open]:duration-200 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 motion-safe:data-[state=closed]:zoom-out-95 data-[state=closed]:duration-150"
        >
          {index !== null && (
            <>
              <Dialog.Title className="sr-only">{captions[index] || pick(lang, "Photo", "Foto")} · {index + 1} / {n}</Dialog.Title>
              <img
                src={photos[index]}
                alt={captions[index] ?? ""}
                draggable={false}
                className="w-auto h-auto max-w-full max-h-[calc(100dvh-9rem)] rounded-sm shadow-2xl select-none"
              />
              <p className="text-sm text-white/80 text-center">
                <span className="tabular-nums">{index + 1} / {n}</span>
                {captions[index] && <> · {captions[index]}</>}
              </p>
              <Dialog.Close className={`${control} top-4 right-4`} aria-label={pick(lang, "Close", "Cerrar")}>
                <X className="w-5 h-5" />
              </Dialog.Close>
              {n > 1 && (
                <>
                  <button type="button" onClick={() => step(-1)} aria-label={pick(lang, "Previous photo", "Foto anterior")} className={`${control} left-3 sm:left-6 top-1/2 -translate-y-1/2`}>
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button type="button" onClick={() => step(1)} aria-label={pick(lang, "Next photo", "Foto siguiente")} className={`${control} right-3 sm:right-6 top-1/2 -translate-y-1/2`}>
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/* CLIENT TRUST — real people, no celebrity claims. */
export function ClientTrust({ template, p, lang }: SiteProps) {
  const ct = template.clientTrust;
  if (!ct?.images.length) return null;
  return (
    <section id="trust" className="pad p2">
      <div className="wrap">
        <SecHead kicker={pick(lang, "Real people", "Personas reales")} title={ct.title[lang]} lede={ct.blurb[lang]} />
        <div className="pair">
          {ct.images.map((img, i) => (
            <figure key={img.src} data-reveal={String((i % 2) + 1)}>
              <div className="ph" data-mask=""><SiteImage src={img.src} alt={img.caption[lang]} palette={p} lang={lang} className="" /></div>
              <figcaption className="cap"><span>{img.caption[lang]}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* HERITAGE — the country and the business's history. */
export function Heritage({ template, p, lang }: SiteProps) {
  const h = template.heritage;
  if (!h?.images.length) return null;
  const history = h.history?.milestones.length ? h.history : null;
  return (
    <section id="heritage" className="pad">
      <div className="wrap">
        <SecHead kicker={pick(lang, "Our roots", "Nuestras raíces")} title={h.title[lang]} lede={h.blurb[lang]} />
        <div className="jobs-grid">
          {h.images.map((img) => (
            <figure key={img.src} className="job" data-reveal="">
              <div className="ph" data-mask=""><SiteImage src={img.src} alt={img[lang]} palette={p} lang={lang} className="" /></div>
              <h3>{img[lang]}</h3>
            </figure>
          ))}
        </div>
        {history && (
          <div className="side-grid history">
            <div className="side-head" data-reveal="">
              <h3 className="disp h3">{history.title[lang]}</h3>
            </div>
            <div className="side-list">
              <ol className="tl">
                {history.milestones.map((m, i) => (
                  <li key={m.year.en + i} data-reveal="">
                    <p className="yr">{m.year[lang]}</p>
                    <b>{m.title[lang]}</b>
                    <span>{m.text[lang]}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
