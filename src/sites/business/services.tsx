import { useEffect, useRef, useState } from "react";
import { Check, ShieldCheck, Award, Phone, ArrowLeft, ArrowRight } from "lucide-react";
import { pick } from "@/lib/i18n";
import { SiteImage, SecHead, Text, Sample, type SiteProps } from "./ui";
import { OFFER_ICONS, resolveFacts } from "./data";

const two = (n: number) => String(n).padStart(2, "0");

/* SERVICES — the list, and beside it the photo of the row in focus (the row
   at the middle of the screen, or under the pointer). On a phone each row
   carries its own photo instead. */
export function Services({ template, p, t, lang }: SiteProps) {
  const media = template.media;
  const items = t.services.items;
  const [focus, setOn] = useState(0);
  const on = Math.min(focus, items.length - 1); // the editor can remove the row in focus
  const rows = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setOn(Number((e.target as HTMLElement).dataset.i));
    }, { rootMargin: "-48% 0px -48% 0px" });
    rows.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, [items.length]);
  const photo = (i: number) => media?.gallery[i] ?? media?.hero;
  return (
    <section id="services" className="pad">
      <div className="wrap">
        <SecHead
          kicker={t.nav.services} kickerPath={["content", lang, "nav", "services"]}
          title={t.services.title} titlePath={["content", lang, "services", "title"]}
          lede={t.services.blurb} ledePath={["content", lang, "services", "blurb"]}
        />
        <div className={`svc-grid${media ? "" : " solo"}`}>
          {media && (
            <div className="svc-media" aria-hidden="true">
              <div className="stick">
                {items.map((s, i) => <SiteImage key={s.title} src={photo(i)} alt="" palette={p} lang={lang} className="" dataOn={i === on} />)}
                <span className="tag mono">{two(on + 1)} / {two(items.length)}</span>
              </div>
            </div>
          )}
          <ol className="svc-list">
            {items.map((s, i) => (
              <li key={s.title} className="svc-row" data-i={i} data-on={i === on ? "" : undefined} ref={(el) => { rows.current[i] = el; }}>
                <a href="#contact" onPointerEnter={() => setOn(i)} onFocus={() => setOn(i)}>
                  <span className="n">{two(i + 1)}</span>
                  <h3 className="disp">{s.title}</h3>
                  <p>{s.blurb}</p>
                  {media && <span className="thumb"><SiteImage src={photo(i)} alt="" palette={p} lang={lang} className="" /></span>}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* WHAT WE OFFER */
export function Offers({ template, lang }: SiteProps) {
  const offers = template.offers?.[lang];
  if (!offers?.length) return null;
  return (
    <section id="offers" className="pad p2">
      <div className="wrap">
        <SecHead kicker={pick(lang, "What we offer", "Lo que ofrecemos")} title={pick(lang, "Everything you need", "Todo lo que necesita")} />
        {/* Four sit in one row of four; any other count in rows of three. */}
        <div className="cards" style={{ ["--n" as never]: offers.length === 4 ? 4 : 3 }}>
          {offers.map((o, i) => {
            const Icon = OFFER_ICONS[o.icon] ?? Check;
            return (
              <div key={o.title} className="card" data-reveal={String((i % 3) + 1)}>
                <span className="ico"><Icon aria-hidden="true" /></span>
                <h3 className="disp">{o.title}</h3>
                <p>{o.blurb}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* WHY — the heading stays while the reasons scroll past it. */
export function Why({ t, lang }: SiteProps) {
  if (!t.why.items.length) return null;
  return (
    <section id="why" className="pad p2">
      <div className="wrap side-grid">
        <div className="side-head" data-reveal="">
          <div className="kicker mono"><Text path={["content", lang, "nav", "why"]} value={t.nav.why} /></div>
          <h2 className="disp"><Text path={["content", lang, "why", "title"]} value={t.why.title} /></h2>
        </div>
        <div className="side-list">
          <ol className="tl">
            {t.why.items.map((w) => (
              <li key={w.title} data-reveal=""><b>{w.title}</b><span>{w.blurb}</span></li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* PROCESS — a line draws itself across the steps as they scroll in (motion.ts). */
export function Process({ t, lang }: SiteProps) {
  const steps = t.process.items;
  if (!steps.length) return null;
  return (
    <section id="process" className="pad dk notch">
      <div className="wrap">
        <SecHead
          kicker={t.nav.process} kickerPath={["content", lang, "nav", "process"]}
          title={t.process.title} titlePath={["content", lang, "process", "title"]}
          lede={t.process.blurb}
        />
        <svg className="proc-line" viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true">
          <path data-draw="" pathLength={1} d="M0 64 C 180 64 220 18 400 18 S 620 64 760 50 S 900 14 1000 14" />
        </svg>
        <ol className="steps" style={{ ["--n" as never]: Math.min(steps.length, 4) }}>
          {steps.map((s, i) => (
            <li key={s.title} data-reveal={String((i % 4) + 1)}>
              <span className="when mono">{pick(lang, "Step", "Paso")} {two(i + 1)}</span>
              <h3 className="disp">{s.title}</h3>
              <p>{s.blurb}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* PROMISE — the guarantee, and a template's own credentials under it (the default
   list repeats the chips near the top of the page word for word). */
export function Guarantee({ template, brand, lang }: SiteProps) {
  const data = resolveFacts(template);
  if (!data) return null;
  const g = pick(lang, data.guaranteeEn, data.guaranteeEs);
  const certs = template.facts?.certsEn ? pick(lang, data.certsEn, data.certsEs) : [];
  return (
    <section id="promise" className="pad">
      <div className="wrap">
        <div className="guar-grid">
          <div data-reveal="">
            <div className="kicker mono">{pick(lang, "Our promise", "Nuestra promesa")}</div>
            <h2 className="disp">{g.title}</h2>
            <p className="lede">{g.blurb}</p>
            <Sample template={template} lang={lang} />
            <a href={brand.phoneHref} className="btn solid"><Phone /> {brand.phone}</a>
          </div>
          <div className="guar-mark" aria-hidden="true"><ShieldCheck /></div>
        </div>
        {certs.length > 0 && (
          <ul className="certs" aria-label={pick(lang, "What you can count on", "Con lo que puede contar")} data-reveal="">
            {certs.map((c) => <li key={c}><Award aria-hidden="true" />{c}</li>)}
          </ul>
        )}
      </div>
    </section>
  );
}

/*
  REVIEWS — only the reviews in the site's content, as written, one at a time.
  No rating, platform, date, avatar or "verified" mark is ever added: the site
  has no source for any of them. A generic template's reviews (and any the AI
  wrote) are samples, tagged as such until staff confirm them with the business.
*/
export function Testimonials({ template, t, lang }: SiteProps) {
  const items = t.testimonials.items;
  const [on, setOn] = useState(0);
  if (!items.length) return null;
  const i = Math.min(on, items.length - 1);
  const step = (by: number) => setOn((i + by + items.length) % items.length);
  return (
    <section id="testimonials" className="pad">
      <div className="wrap rev-grid">
        <div className="rev-side" data-reveal="">
          <div className="kicker mono"><Text path={["content", lang, "nav", "testimonials"]} value={t.nav.testimonials} /></div>
          <h2 className="disp"><Text path={["content", lang, "testimonials", "title"]} value={t.testimonials.title} /></h2>
          <Sample template={template} lang={lang} />
        </div>
        <div className="rev-stage" data-reveal="2">
          {items.map((r, k) => (
            <figure key={`${r.name}-${k}`} className="quote" data-on={k === i ? "" : undefined} aria-hidden={k !== i}>
              <blockquote>{r.quote}</blockquote>
              <figcaption><b>{r.name}</b>{r.role && <span className="muted">{r.role}</span>}</figcaption>
            </figure>
          ))}
          {items.length > 1 && (
            <div className="rev-ctl">
              <button type="button" onClick={() => step(-1)} aria-label={pick(lang, "Previous review", "Reseña anterior")}><ArrowLeft /></button>
              <button type="button" onClick={() => step(1)} aria-label={pick(lang, "Next review", "Reseña siguiente")}><ArrowRight /></button>
              <span className="count mono" aria-live="polite">{two(i + 1)} / {two(items.length)}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* SERVICE AREA — a drawn map (not a real one: rings around the business's town) and the list. */
export function ServiceAreas({ template, brand, lang }: SiteProps) {
  // Only a template's own places: the default list fits no real town.
  const data = resolveFacts(template);
  if (!data || !template.facts?.areasEs) return null;
  const town = brand.city.split(",")[0]!.trim();
  return (
    <section id="areas" className="pad p2">
      <div className="wrap area-grid">
        <div className="map" aria-hidden="true" data-reveal="">
          <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
            {Array.from({ length: 13 }, (_, k) => <line key={`v${k}`} className="grid-l" x1={k * 33} y1="0" x2={k * 33} y2="300" />)}
            {Array.from({ length: 10 }, (_, k) => <line key={`h${k}`} className="grid-l" x1="0" y1={k * 33} x2="400" y2={k * 33} />)}
            <path className="road" d="M-10 220 C 80 200 140 160 200 150 S 330 90 420 70" />
            <path className="road" d="M120 -10 C 150 80 180 120 200 150 S 240 250 260 320" />
            {[50, 95, 140].map((r) => <circle key={r} className="ring" cx="200" cy="150" r={r} />)}
          </svg>
          <div className="pin"><span>{town}</span></div>
        </div>
        <div className="area-copy" data-reveal="2">
          <div>
            <div className="kicker mono">{pick(lang, "Service area", "Área de servicio")}</div>
            <h2 className="disp">{pick(lang, `${town} and nearby`, `${town} y alrededores`)}</h2>
          </div>
          <ul className="towns">
            {pick(lang, data.areasEn, data.areasEs).map((c) => <li key={c}>{c}</li>)}
          </ul>
          <p className="muted">{pick(lang, "Not on the list? Call and ask.", "¿No está en la lista? Llámenos y pregunte.")}</p>
          <address>{brand.address}</address>
        </div>
      </div>
    </section>
  );
}

/* FAQ — one open at a time (a shared `name`); index.css animates the height. */
export function Faq({ t, lang }: SiteProps) {
  if (!t.faq.items.length) return null;
  return (
    <section id="faq" className="pad">
      <div className="wrap side-grid">
        <div className="side-head" data-reveal="">
          <div className="kicker mono"><Text path={["content", lang, "nav", "faq"]} value={t.nav.faq} /></div>
          <h2 className="disp"><Text path={["content", lang, "faq", "title"]} value={t.faq.title} /></h2>
        </div>
        <div className="side-list faq" data-reveal="2">
          {t.faq.items.map((it, i) => (
            <details key={it.q} name="faq" open={i === 0}>
              <summary>{it.q}<i aria-hidden="true" /></summary>
              <p className="ans">{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
