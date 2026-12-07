import { KestraCard } from "./kestra";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bot, Eye } from "lucide-react";
import { TEMPLATES } from "@/templates";
import { AltamarCover } from "@/sites/business/altamar";
import { Layout } from "@/components/layout";
import { pick } from "@/lib/i18n";
import { useOperatorLang } from "@/lib/operator-lang";

export default function Templates() {
  const { lang } = useOperatorLang();
  // "Con Secretaria IA": the templates whose sites can carry the Secretaria section, opened with it on.
  const [category, setCategory] = useState<"all" | "secretaria">("all");
  const withSecretaria = category === "secretaria";
  return (
    <Layout>
      <div className="mb-8">
        <h1 className="font-display text-3xl sm:text-4xl tracking-tight mb-2">
          <span className="text-gradient">{pick(lang, "Website Templates", "Plantillas de sitios web")}</span>
        </h1>
        <p className="text-muted-foreground max-w-2xl">
          {pick(
            lang,
            <>
              Dozens of state-of-the-art bilingual templates built for the businesses Latino entrepreneurs in the US actually
              run. Preview live, then click <strong className="text-foreground">Customize</strong> to fill in a client's
              details, tune the copy, and save a draft with its preview link.
            </>,
            <>
              Decenas de plantillas bilingües de primer nivel, hechas para los negocios que de verdad tienen los
              emprendedores latinos en Estados Unidos. Véalas en vivo y luego haga clic en{" "}
              <strong className="text-foreground">Personalizar</strong> para llenar los datos del cliente, ajustar los
              textos y crear un enlace de vista previa.
            </>,
          )}
        </p>
      </div>

      <div role="tablist" className="mb-6 inline-flex rounded-xl border border-border/60 bg-card/40 p-1 text-sm font-semibold">
        {([
          ["all", pick(lang, "All templates", "Todas las plantillas")],
          ["secretaria", pick(lang, "With AI Secretary", "Con Secretaria IA")],
        ] as const).map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={category === key}
            onClick={() => setCategory(key)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 transition-colors ${category === key ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
            data-testid={`tab-${key}`}
          >
            {key === "secretaria" && <Bot className="w-4 h-4" />} {label}
          </button>
        ))}
      </div>
      {withSecretaria && (
        <p className="mb-6 -mt-2 max-w-2xl text-sm text-muted-foreground">
          {pick(
            lang,
            "These sites come with the AI Secretary section: on the preview link your client talks to her (3 conversations per link), and once published it invites visitors to call. You can turn it off in the editor.",
            "Estos sitios vienen con la sección de la Secretaria IA: en el enlace de vista previa su cliente habla con ella (3 conversaciones por enlace) y, ya publicado, invita a llamar. Puede quitarla en el editor.",
          )}
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{!withSecretaria && <KestraCard />}
        {/* The samples first; the real businesses that open in English (kept as they are) last. */}
        {[...TEMPLATES]
          // The Secretaria section lives in the shared site, for the Spanish-first samples.
          .filter((t) => !withSecretaria || (!t.siteVariant && t.defaultLang !== "en"))
          .sort((a, b) => Number(a.defaultLang === "en") - Number(b.defaultLang === "en")).map((t) => {
          const Icon = t.brand.heroIcon;
          const p = t.brand.palette;
          const href = `/templates/${t.slug}/preview${withSecretaria ? "?secretaria=1" : ""}`;
          const customizeHref = `/templates/${t.slug}/preview?customize=1${withSecretaria ? "&secretaria=1" : ""}`;
          return (
            <div
              key={t.slug}
              className="group relative rounded-2xl border border-border/60 bg-card/40 backdrop-blur overflow-hidden flex flex-col transition-all hover:border-primary/50 hover:shadow-[0_0_30px_rgba(255,0,255,0.12)]"
            >
              <div className="aspect-[5/3] relative overflow-hidden bg-slate-900">
                {t.slug === "altamar" && !t.media?.hero ? <AltamarCover /> : t.media?.hero ? (
                  <img src={t.media.hero} alt={pick(lang, t.industry, t.industryEs)} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                ) : (
                  <div className="absolute inset-0 grid place-items-center" style={{ background: `linear-gradient(135deg, ${p.heroIconFrom}, ${p.heroIconTo})` }}>
                    <Icon className="w-16 h-16 text-white/95 drop-shadow-2xl" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2">
                  <div className="w-9 h-9 rounded-lg grid place-items-center text-white shadow-lg" style={{ backgroundColor: p.primary }}>
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <div className="text-white text-sm font-bold drop-shadow">{t.brand.name}</div>
                </div>
              </div>

              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 z-10"
                aria-label={pick(lang, `Preview ${t.brand.name}`, `Vista previa de ${t.brand.name}`)}
              />

              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-display text-lg tracking-tight mb-1">{pick(lang, t.industry, t.industryEs)}</h3>
                <p className="text-xs text-muted-foreground/80 mb-3">
                  <span className="font-semibold text-foreground/70">{pick(lang, "Spanish:", "En inglés:")}</span>{" "}
                  {pick(lang, t.industryEs, t.industry)}
                </p>
                <p className="text-sm text-muted-foreground mb-5 line-clamp-2">{t.content[t.lockedLang ?? lang].hero.subtitle}</p>

                <div className="mt-auto grid grid-cols-2 gap-2 relative z-20">
                  <Button asChild size="sm" className="w-full font-bold bg-primary hover:bg-primary/90">
                    <a href={href} target="_blank" rel="noopener noreferrer">
                      <Eye className="w-3.5 h-3.5 mr-1.5" /> {pick(lang, "View Live", "Ver en vivo")}
                    </a>
                  </Button>
                  <Button asChild size="sm" variant="outline" className="w-full font-medium">
                    <a href={customizeHref} target="_blank" rel="noopener noreferrer">
                      {pick(lang, "Customize", "Personalizar")} <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-10 rounded-2xl border border-border/40 bg-background/40 p-5 text-sm text-muted-foreground">
        {pick(
          lang,
          <>
            <span className="font-semibold text-foreground">How it works:</span>{" "}
            <strong>View Live</strong> opens the template with placeholder business data so you can see exactly what your customer will get.{" "}
            <strong>Customize</strong> opens the same live preview with the editor drawer already open — fill in the client's name, phone, photos, tune the copy with AI, then hit <em>Save draft &amp; get preview link</em> to get a link you can text or email to the client.
          </>,
          <>
            <span className="font-semibold text-foreground">Cómo funciona:</span>{" "}
            <strong>Ver en vivo</strong> abre la plantilla con datos de ejemplo para que vea exactamente lo que recibirá su cliente.{" "}
            <strong>Personalizar</strong> abre la misma vista previa con el editor ya abierto: llene el nombre, el teléfono y las fotos del cliente, ajuste los textos con IA y luego pulse <em>Guardar borrador y obtener enlace de vista previa</em> para obtener un enlace que puede enviarle al cliente por mensaje o correo.
          </>,
        )}
      </div>
    </Layout>
  );
}
