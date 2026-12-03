import { Fence, Hammer, Wrench, Square, Clock, Languages, ShieldCheck, ThumbsUp } from "lucide-react";
import type { BusinessTemplate } from "./types";
import { TEMPLATE_ASSETS } from "@/lib/plw";

const assets = `${TEMPLATE_ASSETS}/fencing`;

const fencing: BusinessTemplate = {
  slug: "fencing",
  industry: "Fencing",
  industryEs: "Cercas",
  websiteType: "Construction Website",
  defaultServicesField: "Wood fencing, Vinyl fencing, Chain-link, Gates & automation, Fence repair",
  brand: {
    name: "BorderLine Fence Co.",
    city: "San Antonio, TX",
    phone: "(210) 555-0119",
    phoneHref: "tel:+12105550119",
    email: "hola@borderlinefence.com",
    address: "3418 Culebra Rd, San Antonio, TX 78228",
    heroIcon: Fence,
    palette: {
      primary: "#9A3412", primaryDark: "#7c2d12", accent: "#0F766E",
      heroFrom: "#1c1410", heroVia: "#2a1c14", heroTo: "#1c1410",
      heroGlow1: "rgba(154,52,18,0.55)", heroGlow2: "rgba(15,118,110,0.30)",
      heroIconFrom: "#9A3412", heroIconTo: "#0F766E",
      contactFrom: "#9A3412", contactTo: "#7c2d12",
    },
  },
  serviceIcons: [Hammer, Wrench, Square],
  whyIcons: [Clock, Languages, ShieldCheck, ThumbsUp],
  content: {
    en: {
      nav: { services: "Services", why: "Why Us", process: "Process", testimonials: "Reviews", faq: "FAQ", contact: "Contact", call: "Call" },
      hero: {
        eyebrow: "Built to last, priced to fit",
        title1: "Quality Fences for",
        title2: "Homes, Ranches & Businesses",
        subtitle: "Wood, vinyl, chain-link, and custom gates — installed and repaired. Bilingual team. Free estimates. Licensed & insured.",
        cta1: "Get Free Estimate", cta2: "Call Now",
        badges: ["Built to Last", "Bilingual EN/ES", "Free Estimates", "Licensed & Insured"],
        ratingTitle: "4.9 / 5", ratingSubtitle: "450+ fences installed",
        trustTitle: "Licensed & Insured", trustSubtitle: "Workmanship warranty",
      },
      services: {
        title: "What We Build", blurb: "Every material, every property line.",
        items: [
          { title: "Wood & Vinyl Fences", blurb: "Privacy, picket, and ranch styles built straight, plumb, and to last." },
          { title: "Gates & Automation",  blurb: "Walk gates, double driveway gates, and automatic openers installed right." },
          { title: "Repairs & Chain-Link", blurb: "Storm damage, leaning posts, and durable chain-link for any budget." },
        ],
      },
      why: {
        title: "Why Customers Trust Us",
        items: [
          { title: "Quality materials",            blurb: "Quality wood, vinyl, and galvanized hardware that lasts." },
          { title: "Bilingual: English & Spanish", blurb: "Clear communication that respects you." },
          { title: "Licensed & insured",           blurb: "Your property is fully protected." },
          { title: "Workmanship warranty",         blurb: "We stand behind every post we set." },
        ],
      },
      process: {
        title: "How It Works",
        items: [
          { title: "Call or message us",   blurb: "Tell us about your project — we listen first." },
          { title: "Free on-site estimate", blurb: "We measure, mark the line, and quote in writing." },
          { title: "We build it right",    blurb: "Proper footings, level rails, clean lines." },
          { title: "Final walk-through",   blurb: "You approve when every panel is perfect." },
        ],
      },
      testimonials: {
        title: "What Customers Say",
        items: [
          { name: "Mauricio R.",   role: "Homeowner, West Side",              quote: "Our new cedar privacy fence looks amazing and went up in two days. Straight as an arrow." },
          { name: "Patricia L.",   role: "Ranch owner, Somerset",             quote: "They fenced 40 acres for us — fair price, solid work, and great communication throughout." },
          { name: "Mark S.",       role: "Business owner, Leon Valley",       quote: "Installed a secure gate with an automatic opener. Clean install and works flawlessly." },
        ],
      },
      faq: {
        title: "Frequently Asked Questions",
        items: [
          { q: "How much does a new fence cost?", a: "It depends on material and length — most residential fences run $25–$60 per linear foot. We give free written estimates." },
          { q: "How long does installation take?", a: "Most residential fences are completed in 1–3 days, depending on length and terrain." },
          { q: "Do you repair existing fences?",   a: "Yes — we fix leaning posts, broken panels, storm damage, and replace gates and hardware." },
          { q: "Are you licensed and insured?",    a: "Yes — we are licensed and insured, and every install is backed by a workmanship warranty." },
        ],
      },
      contact: {
        title: "Request a Free Estimate", blurb: "Tell us about your project. We respond within 1 business day.",
        name: "Your name", phone: "Phone", service: "Service needed", message: "Tell us about your fence project",
        submit: "Send Request", success: "Thank you — we'll call you within 1 business day.",
        pick: "— Pick a service —",
        services: ["Wood fencing", "Vinyl fencing", "Chain-link", "Gates & automation", "Other"],
      },
      footer: { tagline: "Built-to-last fencing across the region.", hours: "Mon–Sat · 7:00 a.m.–7:00 p.m.", rights: "All rights reserved.", hoursLabel: "Hours" },
    },
    es: {
      nav: { services: "Servicios", why: "Por Qué", process: "Proceso", testimonials: "Reseñas", faq: "Preguntas", contact: "Contacto", call: "Llame" },
      hero: {
        eyebrow: "Hechas para durar, a un precio justo",
        title1: "Cercas de Calidad para",
        title2: "Casas, Ranchos y Negocios",
        subtitle: "Madera, vinil, malla ciclón y portones a la medida — instalación y reparación. Equipo bilingüe. Cotización gratis. Con licencia y seguro.",
        cta1: "Cotización Gratis", cta2: "Llame Ahora",
        badges: ["Hechas para Durar", "Bilingüe EN/ES", "Cotización Gratis", "Licencia y Seguro"],
        ratingTitle: "4.9 / 5", ratingSubtitle: "450+ cercas instaladas",
        trustTitle: "Licencia y Seguro", trustSubtitle: "Garantía de trabajo",
      },
      services: {
        title: "Lo Que Construimos", blurb: "Todo material, cada lindero.",
        items: [
          { title: "Cercas de Madera y Vinil", blurb: "Estilos de privacidad, de estacas y de rancho, construidas rectas, a plomo y para durar." },
          { title: "Portones y Automatización", blurb: "Portones peatonales, portones dobles para la entrada del garaje y motores eléctricos bien instalados." },
          { title: "Reparaciones y Malla",      blurb: "Daños por tormenta, postes inclinados y malla ciclón resistente para todo presupuesto." },
        ],
      },
      why: {
        title: "Por Qué Confían en Nosotros",
        items: [
          { title: "Materiales de calidad",       blurb: "Madera de calidad, vinil y herrajes galvanizados que duran." },
          { title: "Bilingüe: Inglés y Español",  blurb: "Comunicación clara que lo respeta." },
          { title: "Licencia y seguro",           blurb: "Su propiedad está totalmente protegida." },
          { title: "Garantía de trabajo",         blurb: "Respaldamos cada poste que colocamos." },
        ],
      },
      process: {
        title: "Cómo Funciona",
        items: [
          { title: "Llámenos o escríbanos",            blurb: "Cuéntenos sobre su proyecto — escuchamos primero." },
          { title: "Cotización gratis en su propiedad", blurb: "Medimos, marcamos el lindero y cotizamos por escrito." },
          { title: "Lo construimos bien",              blurb: "Bases correctas, rieles nivelados, líneas limpias." },
          { title: "Revisión final",                   blurb: "Usted aprueba cuando cada panel está perfecto." },
        ],
      },
      testimonials: {
        title: "Lo Que Dicen Los Clientes",
        items: [
          { name: "Mauricio R.",  role: "Dueño de casa, West Side",             quote: "La cerca nueva de cedro se ve increíble y la levantaron en dos días. Recta como una flecha." },
          { name: "Patricia L.",  role: "Dueña de rancho, Somerset",            quote: "Nos cercaron 40 acres — precio justo, trabajo sólido y excelente comunicación." },
          { name: "Mark S.",      role: "Dueño de negocio, Leon Valley",        quote: "Instalaron un portón seguro con motor automático. Instalación limpia y funciona perfecto." },
        ],
      },
      faq: {
        title: "Preguntas Frecuentes",
        items: [
          { q: "¿Cuánto cuesta una cerca nueva?",   a: "Depende del material y el largo — la mayoría de cercas residenciales cuestan entre $25 y $60 por pie lineal. Damos cotizaciones gratis por escrito." },
          { q: "¿Cuánto tarda la instalación?",     a: "La mayoría de cercas residenciales se terminan en 1–3 días, según el largo y el terreno." },
          { q: "¿Reparan cercas existentes?",       a: "Sí — arreglamos postes inclinados, paneles rotos, daños por tormenta, y cambiamos portones y herrajes." },
          { q: "¿Tienen licencia y seguro?",        a: "Sí — tenemos licencia y seguro, y cada instalación incluye garantía de trabajo." },
        ],
      },
      contact: {
        title: "Pida una Cotización Gratis", blurb: "Cuéntenos sobre su proyecto. Respondemos en 1 día hábil.",
        name: "Su nombre", phone: "Teléfono", service: "Servicio necesario", message: "Cuéntenos sobre su proyecto de cerca",
        submit: "Enviar Solicitud", success: "Gracias — le llamaremos en 1 día hábil.",
        pick: "— Elija un servicio —",
        services: ["Cerca de madera", "Cerca de vinil", "Malla ciclón", "Portones y automatización", "Otro"],
      },
      footer: { tagline: "Cercas hechas para durar en toda la región.", hours: "Lun a sáb · 7:00 a. m. – 7:00 p. m.", rights: "Todos los derechos reservados.", hoursLabel: "Horario" },
    },
  },
  availability: { en: "Mon–Sat · 7:00 a.m.–6:00 p.m.", es: "Lun a sáb · 7:00 a. m. – 6:00 p. m." },
  assistant: {
    name: "Sofía",
    en: "Hi! Thanks for contacting {business}. What kind of fence are you planning?",
    es: "¡Hola! Gracias por contactar a {business}. ¿Qué tipo de cerca está planeando?",
    roleEn: "Fencing Advisor", roleEs: "Asesora de Cercas",
  },
  media: {
    hero: `${assets}/hero.jpg`,
    gallery: [`${assets}/gal3.jpg`, `${assets}/gal2.jpg`, `${assets}/gal1.jpg`],
    teamPortrait: "",
  },
  offers: {
    en: [
      { icon: "BadgeCheck", title: "Custom-built to fit", blurb: "Designed for your yard and style." },
      { icon: "ShieldCheck", title: "Licensed & insured", blurb: "Quality posts set to last." },
      { icon: "Banknote", title: "Free estimates", blurb: "Clear quotes, no pressure." },
      { icon: "Languages", title: "Bilingual EN/ES", blurb: "We serve you in your language." },
    ],
    es: [
      { icon: "BadgeCheck", title: "Hecho a su medida", blurb: "Diseñado para su patio y estilo." },
      { icon: "ShieldCheck", title: "Licencia y seguro", blurb: "Postes de calidad para durar." },
      { icon: "Banknote", title: "Cotización gratis", blurb: "Cotizaciones claras, sin presión." },
      { icon: "Languages", title: "Bilingüe EN/ES", blurb: "Le atendemos en su idioma." },
    ],
  },
  galleryCaptions: {
    en: ["Painted wood fence", "Home with a wood railing", "Chain-link fencing"],
    es: ["Cerca de madera pintada", "Casa con baranda de madera", "Cerca de malla ciclón"],
  },
};

export default fencing;
