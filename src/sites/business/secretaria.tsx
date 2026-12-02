import { Bot, Check, Link2, MessageCircle, Phone } from "lucide-react";
import { pick } from "@/lib/i18n";
import { SECRETARIA_LANGUAGES, SecretariaCard } from "@/sites/shared/secretaria-card";
import { secretaryToken } from "@/sites/shared/secretary-converse";
import { whatsappLink, WhatsAppButton } from "@/sites/shared/whatsapp";
import type { SiteProps } from "./ui";

/**
 * SECRETARIA IA — on a site whose template has it on (`secretaria`). Where it is shown decides
 * the card: a draft's preview link (`draftToken`) gets the live demo PLW runs (3 conversations
 * per link); the published site invites visitors to call or write; the editor and the gallery,
 * which have no link to count conversations against, say where to try it.
 */
export function SecretariaSection({ template, brand, lang, draftToken }: SiteProps & { draftToken?: string | null }) {
  if (!template.secretaria) return null;
  const published = !!template.plwSiteId && !draftToken;
  const features = published
    ? [
      pick(lang, "Answers any time, with the business's own information", "Le atiende a cualquier hora, con la información del negocio"),
      SECRETARIA_LANGUAGES[lang],
      pick(lang, "Takes your appointment or order request; the team confirms it", "Recibe su solicitud de cita o pedido; el equipo se la confirma"),
    ]
    : [
      pick(lang, "Answers with your business's information", "Responde con la información de su negocio"),
      SECRETARIA_LANGUAGES[lang],
      pick(lang, "Takes appointment and order requests, after hours too", "Toma solicitudes de cita y pedidos, también fuera de horario"),
    ];

  return (
    <section id="secretaria" className="pad p2">
      <div className="wrap split">
        <div data-reveal="">
          <div className="kicker mono">{pick(lang, "AI Secretary", "Secretaria IA")}</div>
          <h2 className="disp h2">
            {published
              ? pick(lang, "Call us, any time", "Llámenos a cualquier hora")
              : pick(lang, "A receptionist who looks after your customers", "Una recepcionista que atiende a sus clientes")}
          </h2>
          <p className="lede sec-p">
            {published
              ? pick(lang, `${brand.name}'s AI receptionist answers your call or message.`, `La recepcionista con IA de ${brand.name} atiende su llamada o mensaje.`)
              : pick(lang, `Try her: talk to her as a customer of ${brand.name} would.`, `Pruébela: hable con ella como lo haría un cliente de ${brand.name}.`)}
          </p>
          <ul className="checks">
            {features.map((f) => <li key={f}><Check aria-hidden="true" />{f}</li>)}
          </ul>
        </div>

        <div data-reveal="2">
          {draftToken ? (
            <SecretariaCard
              previewToken={secretaryToken(draftToken)}
              businessName={brand.name}
              businessType={template.category ?? ""}
              standaloneLink={`/preview/${draftToken}/secretaria`}
            />
          ) : published ? (
            <div className="sec-card lt">
              <div className="asst-who">
                <span className="avatar" aria-hidden="true"><Bot /></span>
                <div>
                  <b>{pick(lang, "AI receptionist", "Recepcionista con IA")}</b>
                  <small>{brand.name}</small>
                </div>
              </div>
              <div className="sec-act">
                {/* The number shows: on a computer a tel: link does nothing, so the visitor reads it. */}
                <a href={brand.phoneHref} className="btn"><Phone /> {pick(lang, "Call", "Llamar al")} {brand.phone}</a>
                <WhatsAppButton
                  href={whatsappLink(brand, pick(lang, `Hi ${brand.name}! I have a question.`, `¡Hola ${brand.name}! Tengo una consulta.`))}
                  className="btn wa"
                >
                  <MessageCircle /> WhatsApp
                </WhatsAppButton>
              </div>
            </div>
          ) : (
            <div className="sec-card staff">
              <p className="sec-title"><Bot aria-hidden="true" /> {pick(lang, "The AI Secretary goes here", "Aquí va la Secretaria IA")}</p>
              <p>
                {pick(
                  lang,
                  "Save the draft and open its preview link: your client talks to her there (3 conversations per link). Once published, this card invites visitors to call.",
                  "Guarde el borrador y abra su enlace de vista previa: ahí su cliente habla con ella (3 conversaciones por enlace). Ya publicado, esta tarjeta invita a llamar.",
                )}
              </p>
              <p className="mono muted"><Link2 aria-hidden="true" /> {pick(lang, "Shown only to staff, never to visitors.", "Solo lo ve el personal, nunca los visitantes.")}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
