import { Building2 } from "lucide-react";
import type { BusinessTemplate } from "./types";
import construction from "./construction";

// Keep the standard construction form and editable service fields.
const { en, es } = construction.content;
const altamar: BusinessTemplate = {
  ...construction,
  slug: "altamar",
  industry: "Construction in Motion",
  industryEs: "Construcción en movimiento",
  websiteType: "Architectural construction portfolio",
  brand: {
    ...construction.brand, name: "Altamar Construction", heroIcon: Building2,
    city: "Miami, FL", address: "2140 Biscayne Blvd, Miami, FL 33137",
    email: "hello@altamar.example", phone: "(305) 555-0148", phoneHref: "tel:+13055550148",
    palette: {
      ...construction.brand.palette, primary: "#225451", primaryDark: "#10282b",
      accent: "#f1bc78", heroFrom: "#112c33", heroVia: "#20525a", heroTo: "#a77852",
      contactFrom: "#0f2c32", contactTo: "#225451", heroIconFrom: "#225451", heroIconTo: "#112c33",
    },
  },
  content: {
    en: {
      ...en,
      hero: { ...en.hero, eyebrow: "Residential & commercial construction",
        title1: "From the ground", title2: "to the skyline.",
        subtitle: "See a tower rise above the bay and a home take shape by the water. Explore the work, then tell us what you want to build.",
        cta1: "Discuss your project", cta2: "Call us" },
      footer: { ...en.footer, tagline: "Custom homes, renovations and commercial construction." },
    },
    es: {
      ...es,
      hero: { ...es.hero, eyebrow: "Construcción residencial y comercial",
        title1: "De los cimientos", title2: "al horizonte.",
        subtitle: "Vea cómo se levanta una torre sobre la bahía y cómo toma forma una casa junto al agua. Cuéntenos qué le gustaría construir.",
        cta1: "Hablemos de su proyecto", cta2: "Llámenos" },
      footer: { ...es.footer, tagline: "Casas a la medida, remodelaciones y construcción comercial." },
    },
  },
};
export default altamar;
