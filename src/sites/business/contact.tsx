import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Check, ArrowRight, MessageCircle, CheckCircle2, Send, Music2, Facebook, Instagram } from "lucide-react";
import { leadOutcomeMessage, previewNotice, useLeadForm } from "@/sites/shared/lead-form";
import { whatsappLink, WhatsAppButton } from "@/sites/shared/whatsapp";
import { pick } from "@/lib/i18n";
import { SecHead, Text, type SiteProps } from "./ui";
import { categoryExtraField } from "./data";
import { Tiles } from "./effects";

/* PROJECT SELECTOR — the visitor picks what they need; the template recommends. */
export function ProjectSelector({ template, lang }: SiteProps) {
  const [sel, setSel] = useState<number | null>(null);
  const ps = template.projectSelector;
  if (!ps?.options.length) return null;
  return (
    <section id="selector" className="pad p2">
      <div className="wrap">
        <SecHead kicker={pick(lang, "Find your fit", "Encuentre su opción")} title={ps.title[lang]} lede={ps.blurb[lang]} />
        <div className="tabs" role="group" aria-label={ps.title[lang]} data-reveal="">
          {ps.options.map((o, i) => (
            <button key={o.en} type="button" aria-pressed={sel === i} onClick={() => setSel(i)}>{o[lang]}</button>
          ))}
        </div>
        {sel !== null && (
          <div className="note pick-note" aria-live="polite">
            <b><CheckCircle2 aria-hidden="true" /> {ps.options[sel]![lang]}</b>
            <p>{ps.recommendation[lang]}</p>
            <a href="#contact" className="btn">{pick(lang, "Request a quote", "Solicite una cotización")} <ArrowRight /></a>
          </div>
        )}
      </div>
    </section>
  );
}

/* INDUSTRY BAND — food: order by WhatsApp. */
export function FoodBand({ template, brand, lang }: SiteProps) {
  if (template.category !== "food") return null;
  return (
    <section className="band dk">
      <div className="wrap">
        <div>
          <h2 className="disp">{pick(lang, "Hungry? Order in seconds", "¿Con hambre? Pida en segundos")}</h2>
          <p>{pick(lang, "Message us on WhatsApp to order for pickup or delivery.", "Escríbanos por WhatsApp para pedir, recoger o recibir a domicilio.")}</p>
        </div>
        <WhatsAppButton href={whatsappLink(brand, pick(lang, `Hi ${brand.name}! I'd like to place an order.`, `¡Hola ${brand.name}! Quisiera hacer un pedido.`))} className="btn wa">
          <MessageCircle /> {pick(lang, "Order on WhatsApp", "Ordenar por WhatsApp")}
        </WhatsAppButton>
      </div>
    </section>
  );
}

/* INDUSTRY BAND — emergency trades: reach the business now (no promise of response times). */
export function EmergencyBand({ template, brand, lang }: SiteProps) {
  if (template.category !== "emergency") return null;
  return (
    <section className="band hot">
      <div className="wrap">
        <div>
          <h2 className="disp">{pick(lang, "Need help urgently?", "¿Necesita ayuda urgente?")}</h2>
          <p>{pick(lang, "Call or message us now and tell us what happened.", "Llámenos o escríbanos ahora y cuéntenos qué pasó.")}</p>
        </div>
        <a href={brand.phoneHref} className="btn"><Phone /> {brand.phone}</a>
      </div>
    </section>
  );
}

type Step = 0 | 1 | 2;

/* CONTACT — the request in three short steps on a light card: what, the details, who.
   Every value is kept in state, so stepping back loses nothing. */
export function Contact({ template, brand, t, lang }: SiteProps) {
  const extraField = categoryExtraField(template.category ?? "trades");
  const lead = useLeadForm(template.plwSiteId, lang);
  const outcome = leadOutcomeMessage(lead.state, lang, brand.phone);
  const [step, setStep] = useState<Step>(0);
  const [v, setV] = useState({ service: "", extra: "", message: "", name: "", phone: "" });
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => setV((cur) => ({ ...cur, [k]: e.target.value }));
  const steps = [pick(lang, "Service", "Servicio"), pick(lang, "Details", "Detalles"), pick(lang, "Contact", "Contacto")];
  const icon = { "aria-hidden": true } as const;
  const sent = lead.state.status === "sent";
  return (
    <section id="contact" className="pad dk notch">
      <div className="wrap book-grid">
        <div className="book-copy" data-reveal="">
          <div className="kicker mono"><Text path={["content", lang, "nav", "contact"]} value={t.nav.contact} /></div>
          <h2 className="disp"><Text path={["content", lang, "contact", "title"]} value={t.contact.title} /></h2>
          <Text as="p" path={["content", lang, "contact", "blurb"]} value={t.contact.blurb} className="lede" multiline />
          <ul className="checks">
            <li><Phone {...icon} /><a href={brand.phoneHref}>{brand.phone}</a></li>
            {brand.phoneAlt && <li><Phone {...icon} /><a href={brand.phoneAltHref ?? `tel:${brand.phoneAlt.replace(/[^\d+]/g, "")}`}>{brand.phoneAlt}</a></li>}
            <li><Mail {...icon} /><Email email={brand.email} /></li>
            <li><MapPin {...icon} />{brand.address}</li>
            <li><Clock {...icon} />{template.availability ? template.availability[lang] : t.footer.hours}</li>
          </ul>
        </div>

        <form
          className="form lt"
          data-reveal="2"
          noValidate={step < 2}
          onSubmit={async (e) => {
            e.preventDefault();
            // Enter in an earlier step moves on; only the last step sends.
            if (step < 2) return setStep((step + 1) as Step);
            await lead.submit({
              form: "contact",
              name: v.name.trim(),
              phone: v.phone.trim(),
              service: v.service,
              message: [v.extra.trim() && extraField ? `${extraField[lang]}: ${v.extra.trim()}` : "", v.message.trim()].filter(Boolean).join("\n"),
            });
          }}
        >
          {sent ? (
            <div role="status">
              <div className="done-mark"><Check aria-hidden="true" /></div>
              <h3 className="disp h3">{t.contact.success}</h3>
            </div>
          ) : (
            <>
              <ol className="prog mono" style={{ ["--n" as never]: 3 }}>
                {steps.map((s, i) => <li key={s} data-done={i < step ? "" : undefined} aria-current={i === step ? "step" : undefined}>{s}</li>)}
              </ol>
              {step === 0 && (
                <fieldset className="step" key="s0">
                  <legend className="disp">{t.contact.service}</legend>
                  <div className="opts">
                    {t.contact.services.map((s, i) => (
                      <div className="opt" key={s}>
                        <input type="radio" name="service" id={`svc-${i}`} value={s} checked={v.service === s} onChange={set("service")} />
                        <label htmlFor={`svc-${i}`}>{s}</label>
                      </div>
                    ))}
                  </div>
                </fieldset>
              )}
              {step === 1 && (
                <fieldset className="step" key="s1">
                  <legend className="disp">{pick(lang, "Tell us a little more", "Cuéntenos un poco más")}</legend>
                  <div className="fields">
                    {extraField && (
                      <div className="field full">
                        <label htmlFor="c-extra">{extraField[lang]}</label>
                        <input id="c-extra" name="extra" type={extraField.type} value={v.extra} onChange={set("extra")} />
                      </div>
                    )}
                    <div className="field full">
                      <label htmlFor="c-msg">{t.contact.message}</label>
                      <textarea id="c-msg" name="message" value={v.message} onChange={set("message")} />
                    </div>
                  </div>
                </fieldset>
              )}
              {step === 2 && (
                <fieldset className="step" key="s2">
                  <legend className="disp">{pick(lang, "How do we reach you?", "¿Cómo le contactamos?")}</legend>
                  <div className="fields">
                    <div className="field">
                      <label htmlFor="c-name">{t.contact.name}</label>
                      <input id="c-name" name="name" required autoComplete="name" value={v.name} onChange={set("name")} />
                    </div>
                    <div className="field">
                      <label htmlFor="c-phone">{t.contact.phone}</label>
                      <input id="c-phone" name="phone" type="tel" required autoComplete="tel" value={v.phone} onChange={set("phone")} />
                    </div>
                  </div>
                  {(v.service || v.extra) && (
                    <dl className="summary">
                      {v.service && <div><dt>{steps[0]}</dt><dd>{v.service}</dd></div>}
                      {v.extra && extraField && <div><dt>{extraField[lang]}</dt><dd>{v.extra}</dd></div>}
                    </dl>
                  )}
                </fieldset>
              )}
              <div className="form-nav">
                {step > 0 ? <button type="button" className="back" onClick={() => setStep((step - 1) as Step)}>{pick(lang, "Back", "Atrás")}</button> : <span />}
                <button type="submit" className="btn" disabled={lead.sending} aria-busy={lead.sending}>
                  {step < 2 ? <>{pick(lang, "Next", "Siguiente")} <ArrowRight /></> : lead.sending ? pick(lang, "Sending…", "Enviando…") : <>{t.contact.submit} <Send /></>}
                </button>
              </div>
              {outcome && <p role={lead.state.status === "failed" ? "alert" : "status"} className={`form-msg ${lead.state.status === "failed" ? "bad" : "warn"}`}>{outcome}</p>}
            </>
          )}
          {lead.isPreview && <p className="notice">{previewNotice(lang)}</p>}
        </form>
      </div>
    </section>
  );
}

/** An email address that wraps after its @ in a narrow column, not inside the name. */
function Email({ email }: { email: string }) {
  const at = email.indexOf("@") + 1;
  return <a href={`mailto:${email}`}>{email.slice(0, at)}<wbr />{email.slice(at)}</a>;
}

/* The WhatsApp greeting the closing band and the phone bar start with. Neutral,
   so it fits a barbershop or a bakery as well as a roofer. */
function hello(brand: SiteProps["brand"], lang: SiteProps["lang"]): string {
  return pick(lang, `Hi ${brand.name}! I have a question.`, `¡Hola ${brand.name}! Tengo una consulta.`);
}

/* CLOSING CTA — the last ask, at the top of the footer: call or message. */
export function ClosingCta({ brand, lang }: SiteProps) {
  return (
    <div className="foot-cta">
      <h2 className="disp" data-reveal="">{pick(lang, "Questions? ", "¿Tiene preguntas? ")}<a href="#contact">{pick(lang, "Talk to us.", "Hablemos.")}</a></h2>
      <div className="act" data-reveal="2">
        {/* The number shows: on a computer a tel: link does nothing, so the visitor reads it. */}
        <a href={brand.phoneHref} className="btn"><Phone /> {pick(lang, "Call", "Llamar al")} {brand.phone}</a>
        <WhatsAppButton href={whatsappLink(brand, hello(brand, lang))} className="btn wa"><MessageCircle /> WhatsApp</WhatsAppButton>
      </div>
    </div>
  );
}

/* FOOTER — the closing ask, the columns, and a field of tiles that lift under the pointer. */
export function Footer(props: SiteProps) {
  const { template, brand, t, lang } = props;
  const HeroIcon = brand.heroIcon;
  const socials = [
    { href: brand.socials?.tiktok, label: "TikTok", Icon: Music2 },
    { href: brand.socials?.facebook, label: "Facebook", Icon: Facebook },
    { href: brand.socials?.instagram, label: "Instagram", Icon: Instagram },
  ].filter((s) => s.href);
  return (
    <footer className="foot dk">
      <div className="wrap">
        <ClosingCta {...props} />
        <div className="foot-cols">
          <div>
            <div className="brand">
              {brand.logo ? <img src={brand.logo} alt="" /> : <span className="mark-icon"><HeroIcon aria-hidden="true" /></span>}
              {brand.name}
            </div>
            <p className="muted">{t.footer.tagline}</p>
            {socials.length > 0 && (
              <ul className="socials">
                {socials.map(({ href, label, Icon }) => (
                  <li key={label}><a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="square-btn"><Icon /></a></li>
                ))}
              </ul>
            )}
          </div>
          <div>
            <h3 className="mono">{t.nav.services}</h3>
            <ul>{t.services.items.map((s) => <li key={s.title}><a href="#services">{s.title}</a></li>)}</ul>
          </div>
          <div>
            <h3 className="mono">{t.nav.contact}</h3>
            <ul>
              <li><a href={brand.phoneHref}>{brand.phone}</a></li>
              {brand.phoneAlt && <li><a href={brand.phoneAltHref ?? `tel:${brand.phoneAlt.replace(/[^\d+]/g, "")}`}>{brand.phoneAlt}</a></li>}
              <li><Email email={brand.email} /></li>
              <li>{brand.address}</li>
            </ul>
          </div>
          <div>
            <h3 className="mono">{t.footer.hoursLabel}</h3>
            <p>{template.availability ? template.availability[lang] : t.footer.hours}</p>
          </div>
        </div>
      </div>
      <Tiles />
      <div className="wrap legal">
        <span>© {new Date().getFullYear()} {brand.name.replace(/\.$/, "")}. {t.footer.rights}</span>
        <span>{brand.city}</span>
      </div>
    </footer>
  );
}

/* PHONE BAR — narrow screens, once the hero is behind: call, WhatsApp, the form. */
export function MobileActionBar({ brand, t, lang }: SiteProps) {
  return (
    <div className="callbar">
      <a href={brand.phoneHref} className="btn"><Phone /> {pick(lang, "Call", "Llamar")}</a>
      <WhatsAppButton href={whatsappLink(brand, hello(brand, lang))} className="btn wa"><MessageCircle /> WhatsApp</WhatsAppButton>
      {/* "Quote" fits a roofer, not a barbershop or a bakery: the form's own name fits all. */}
      <a href="#contact" className="btn solid"><Send /> {t.nav.contact}</a>
    </div>
  );
}
