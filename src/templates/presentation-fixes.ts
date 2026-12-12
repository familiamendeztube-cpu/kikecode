import type { BusinessTemplate, TemplateFacts } from "./types";

/*
  Real-business corrections for previews: staff confirmed them with the owner,
  so a saved record shows the business's own service area instead of its
  template's invented suburb list (the handyman template ships Houston
  neighborhoods; Aguilar Handyman is in Westminster, California).

  Names only the owner confirmed — nothing invented. Applied where sites load
  (lib/saved-site.ts), so the preview page and the presentation both show them.
  registry.test.ts keeps the id list checked.
*/

const AGUILAR_AREAS = [
  "Westminster", "Santa Ana", "Garden Grove", "Huntington Beach",
  "Fountain Valley", "Anaheim", "Costa Mesa", "Stanton",
];

const BELLO_AREAS = ["Miami", "Hialeah", "Doral", "Kendall"];

/** Service areas staff confirmed, by site id (kike_sites.id). */
const AREA_FIXES: Record<string, string[]> = {
  // Aguilar Handyman Services — Orange County cities from its FAQ (verified with the owner).
  d60849897b97441fbb37f8bceec7a2f7b9d0a8e6c8664c39ac520a69ef6ec475: AGUILAR_AREAS,
  // Bello Appliance — Miami plus the suburbs its FAQ names.
  bf081e50407c4db890152fdd964511462a09d8535c3b40d485f049751673493c: BELLO_AREAS,
};

/** A template whose service area is the business's own confirmed list, when one exists. */
export function applyConfirmedAreas(template: BusinessTemplate, siteId: string | undefined): BusinessTemplate {
  const areas = siteId ? AREA_FIXES[siteId] : undefined;
  if (!areas) return template;
  const facts: TemplateFacts = template.facts ?? {
    stats: [],
    certsEn: [], certsEs: [],
    guaranteeEn: { title: "", blurb: "" },
    guaranteeEs: { title: "", blurb: "" },
  };
  return { ...template, facts: { ...facts, areasEn: areas, areasEs: areas } };
}
