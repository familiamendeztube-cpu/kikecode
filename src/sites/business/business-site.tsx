import { useEffect, useMemo, useState } from "react";
import type { BusinessTemplate, Lang } from "@/templates/types";
import { usePreviewBannerHeight } from "@/sites/shared/preview-banner";
import { readablePalette, SiteRoot, type SiteProps } from "./ui";
import { siteTheme } from "./theme";
import { useSiteMotion } from "./motion";
import { AvailabilityBar, SiteHeader, Hero, Statement } from "./hero";
import { AssistantStrip, FloatingAssistant } from "./assistant";
import { VideoGallery, InAction, Transformation, Gallery, ClientTrust, Heritage } from "./media";
import { InventorySection, FinancingBand, FloatingWhatsApp } from "./inventory";
import { Services, Offers, Why, Process, Guarantee, Testimonials, ServiceAreas, Faq } from "./services";
import { ProjectSelector, FoodBand, EmergencyBand, Contact, Footer, MobileActionBar } from "./contact";
import { SecretariaSection } from "./secretaria";
import "./site.css";
import { BuildScene } from "./altamar";

/** Archivo (its width axis draws the display face) and IBM Plex Mono for the kickers. */
const FONTS = "https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=IBM+Plex+Mono:wght@400;500&display=swap";

/** The shared site for every template without its own `siteVariant`. Each
 *  section takes the same props and renders nothing when the template has no
 *  data for it, so the page is just the section order. `draftToken`: the
 *  preview link's token, on a draft's preview page only (the Secretaria demo). */
export default function BusinessSite({ template, draftToken }: { template: BusinessTemplate; draftToken?: string | null }) {
  // Sites open in Spanish; only a template set to English opens in English.
  const startLang: Lang = template.lockedLang ?? template.defaultLang ?? "es";
  const [lang, setLang] = useState<Lang>(startLang);
  useEffect(() => {
    setLang(startLang);
  }, [template.slug, startLang]);
  // Screen readers and the browser's translate prompt read <html lang>.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const [root, setRoot] = useState<HTMLDivElement | null>(null);
  useSiteMotion(root);
  const banner = usePreviewBannerHeight();
  const { brand, assistant } = template;
  // The design's tokens from the brand's colors, each moved just far enough to read (theme.ts).
  const style = useMemo(() => ({ ...siteTheme(brand.palette), ["--pv" as never]: `${banner}px` }), [brand.palette, banner]);
  const site: SiteProps = { template, brand, p: readablePalette(brand.palette), t: template.content[lang], lang, draftToken };

  return (
    <div ref={setRoot} className={`bz${template.availability ? " has-bar" : ""}`} style={style}>
      <link rel="stylesheet" href={FONTS} precedence="default" />
      <SiteRoot.Provider value={root}>
        <AvailabilityBar {...site} />
        <SiteHeader {...site} setLang={setLang} />
        <main>
          {/* The hero holds still while the statement slides up over it. */}
          {template.slug === "altamar" ? <BuildScene site={site} /> : (
          <div className="hero-wrap">
            <Hero {...site} />
            <Statement {...site} />
          </div>
          )}
          <AssistantStrip {...site} />
          {template.inventory && <InventorySection inv={template.inventory} lang={lang} p={site.p} brand={brand} />}
          <FinancingBand {...site} />
          <Services {...site} />
          <Offers {...site} />
          <VideoGallery {...site} />
          <Transformation {...site} />
          <Gallery {...site} />
          <InAction {...site} />
          <Process {...site} />
          <Why {...site} />
          <Guarantee {...site} />
          <ClientTrust {...site} />
          <Heritage {...site} />
          <SecretariaSection {...site} draftToken={draftToken} />
          <Testimonials {...site} />
          <ServiceAreas {...site} />
          {template.slug === "altamar" && <BuildScene site={site} home />}
          <ProjectSelector {...site} />
          <Faq {...site} />
          <FoodBand {...site} />
          <EmergencyBand {...site} />
          <Contact {...site} />
        </main>
        <Footer {...site} />
        <FloatingWhatsApp {...site} />
        <MobileActionBar {...site} />
        {assistant && <FloatingAssistant
          assistant={assistant}
          brandName={brand.name}
          phone={brand.phone}
          phoneHref={brand.phoneHref}
          lang={lang}
          services={site.t.services.items.map((s) => s.title)}
          siteId={template.plwSiteId}
        />}
      </SiteRoot.Provider>
    </div>
  );
}
