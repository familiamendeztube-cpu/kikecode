import type { BusinessTemplate, TemplateFacts } from "./types";

/*
  Real-business corrections for previews: staff confirmed them with the owner,
  so a saved record shows the business's own service area instead of its
  template's invented suburb list (the handyman template ships Houston
  neighborhoods; Aguilar Handyman is in Westminster, California).

  Names only the owner confirmed — nothing invented. Applied where sites load
  (lib/saved-site.ts), so the preview page and the presentation both show them.
  Keyed by the record's own id (kike_sites.id — NOT its preview token). The test
  pins the list; update it together with this file.
*/

const AGUILAR_AREAS = [
  "Westminster", "Santa Ana", "Garden Grove", "Huntington Beach",
  "Fountain Valley", "Anaheim", "Costa Mesa", "Stanton",
];

const BELLO_AREAS = ["Miami", "Hialeah", "Doral", "Kendall"];

/** Service areas staff confirmed, by site id (kike_sites.id). */
const AREA_FIXES: Record<string, string[]> = {
  // Aguilar Handyman Services — Orange County cities from its FAQ (verified with the owner).
  "32ec73ed-e6af-47db-823d-70490c8956c1": AGUILAR_AREAS,
  // Bello Appliance — Miami plus the suburbs its FAQ names.
  "85a9661e-e57d-42bd-b229-673b75cf5b94": BELLO_AREAS,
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
