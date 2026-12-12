import { useEffect, useState } from "react";
import { useRoute } from "wouter";
import { MessageCircle, Check, Clapperboard, Pencil, Eye } from "lucide-react";
import NotFound from "@/pages/not-found";
import { StatusScreen } from "@/components/status-screen";
import { SiteRenderer } from "@/sites/site-renderer";
import { PLW_WHATSAPP, waLink, WhatsAppButton } from "@/sites/shared/whatsapp";
import { usePublishedSite, plwPreviewToken } from "@/lib/saved-site";
import { PRESS } from "@/sites/business/ui";
import { Sparks } from "@/sites/shared/sparks";

/**
 * A site's current draft, for the client to review (/preview/:token). The
 * token is unguessable and staff can replace it; the page is never indexed and
 * its forms say they are a preview (the site renders without a site id).
 */
export default function Preview() {
  const [, params] = useRoute("/preview/:token");
  const token = params?.token ?? "";
  const site = usePublishedSite({ preview: token });
  useNoIndex();

  // One-click "clone this site" tools drive an automated browser; a person's never is.
  if (isAutomatedBrowser()) {
    return <StatusScreen title="Esta vista previa se abre en un navegador normal" detail="This preview opens in a regular browser, not an automated one." />;
  }
  if (!token || site?.status === "notfound") return <NotFound />;
  if (site?.status === "disabled") {
    return <StatusScreen title="Esta vista previa ya no está disponible" detail="This preview is no longer available." />;
  }
  if (!site) return <StatusScreen kind="loading" title="Cargando vista previa… / Loading preview…" />;
  if (site.status === "error") {
    return <StatusScreen kind="error" title="No se pudo cargar la vista previa / Could not load this preview" detail={site.message} />;
  }
  // PLW samples are demos, not unpublished sites: they carry their own demo notice in the header.
  const plwToken = plwPreviewToken({ preview: token });
  return (
    <>
      {plwToken === null && (
        // data-preview-banner: a site with a fixed header (Tamarindo) measures it to sit below.
        <div data-preview-banner className="sticky top-0 z-[70] flex items-center justify-center gap-2 bg-amber-400 px-4 py-1.5 text-center text-xs font-semibold text-slate-900">
          <Eye className="h-3.5 w-3.5 shrink-0" />
          Vista previa: este sitio todavía no está publicado. · Preview: this site is not published yet.
        </div>
      )}
      {/* A PLW sample's page has its own Secretaria; a Kike draft's shows it when the site has it on. */}
      <SiteRenderer template={site.template} previewToken={plwToken} draftToken={plwToken === null ? token : null} />
      {plwToken === null && <PresentationEntry token={token} />}<ShareConversionAsk businessName={site.template.brand.name} plw={plwToken !== null} />
    </>
  );
}

/** A floating button into the animated presentation (plw demos carry their own header;
 *  kike drafts sit below the sticky banner, offset by its measured height). */
function PresentationEntry({ token }: { token: string }) {
  return (
    <a
      href={`/preview/${token}/presentacion`}
      data-presentation-entry
      className="fixed z-[65] flex items-center gap-2 rounded-full bg-[#d9622b] px-5 py-3 text-sm font-bold text-white shadow-2xl transition-transform hover:scale-[1.03] active:scale-[0.97]"
      style={{ bottom: "calc(18px + env(safe-area-inset-bottom))", left: "50%", transform: "translateX(-50%)" }}
    >
      <Clapperboard className="h-4 w-4" />
      Ver presentación animada · View animated presentation
    </a>
  );
}

/**
 * Headless Chrome, Playwright, Puppeteer and Selenium set navigator.webdriver.
 * A deterrent, not a lock: a screenshot of the preview still works.
 */
function isAutomatedBrowser(): boolean {
  return navigator.webdriver === true || /HeadlessChrome/.test(navigator.userAgent);
}

/**
 * Keep drafts out of search engines (kike-sites also sends X-Robots-Tag on the
 * data) and the token out of Referer headers: the page's path is the token.
 * The edge function sets both as headers on Netlify; this covers any host.
 */
function useNoIndex() {
  useEffect(() => {
    const robots = Object.assign(document.createElement("meta"), { name: "robots", content: "noindex, nofollow" });
    const referrer = Object.assign(document.createElement("meta"), { name: "referrer", content: "no-referrer" });
    document.head.append(robots, referrer);
    return () => { robots.remove(); referrer.remove(); };
  }, []);
}

/* Client-facing conversion ask shown only on previews. Addresses the business
   owner who received the link: every button opens a chat with PLW's WhatsApp
   (owner decision 2026-11-24). Sits below the site so it never disturbs it. */
function ShareConversionAsk({ businessName, plw }: { businessName: string; plw: boolean }) {
  const wa = (text: string) => waLink(PLW_WHATSAPP, text);
  const [burst, setBurst] = useState(0);
  const ghost = `inline-flex items-center justify-center gap-2 font-bold px-6 py-4 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white ${PRESS}`;
  return (
    // PLW demos: the demo site's own colors and headline font, so the page reads as one design.
    <section className={`text-white pb-28 lg:pb-16 pt-16 ${plw ? "bg-[#050C08] border-t border-white/10" : "bg-slate-950"}`}>
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 className={`text-2xl sm:text-3xl tracking-tight ${plw ? "font-editorial font-medium sm:text-4xl" : "font-extrabold"}`}>
          ¿Le gusta este diseño para su negocio?
        </h2>
        <p className="mt-1 text-white/60 text-sm">Like this design for your business?</p>
        <p className="mt-4 text-white/80 max-w-xl mx-auto">
          Esto es una vista previa de su sitio web. Contáctenos para publicarlo o
          hacerle cambios. <span className="text-white/50">This is a preview of your website — contact us to publish it or make changes.</span>
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          {/* The click bubbles up here to throw the sparks (WhatsAppButton takes no onClick). */}
          <span className="relative inline-flex flex-col" onClick={() => setBurst((b) => b + 1)}>
            {burst > 0 && <Sparks key={burst} />}
            <WhatsAppButton
              href={wa(`¡Hola! Me gustó el sitio web de "${businessName}" que me envió. Sí lo quiero. 🎉`)}
              className={`inline-flex items-center justify-center gap-2 font-bold px-6 py-4 rounded-full text-white shadow-xl ${PRESS}`}
            >
              <Check className="w-5 h-5" /> Sí, quiero este sitio
            </WhatsAppButton>
          </span>
          <a
            href={wa(`¡Hola! Vi el sitio web de "${businessName}". Me gustaría pedir algunos cambios:`)}
            target="_blank" rel="noopener noreferrer"
            className={ghost}
          >
            <Pencil className="w-5 h-5" /> Pedir cambios
          </a>
          <a
            href={wa(`¡Hola! Tengo una pregunta sobre el sitio web de "${businessName}".`)}
            target="_blank" rel="noopener noreferrer"
            className={ghost}
          >
            <MessageCircle className="w-5 h-5" /> Hablar por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
