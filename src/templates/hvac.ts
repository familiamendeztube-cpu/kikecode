import { Wind, Snowflake, Flame, Wrench, Clock, ShieldCheck, ThumbsUp, Languages } from "lucide-react";
import type { BusinessTemplate } from "./types";
import { TEMPLATE_ASSETS } from "@/lib/plw";

const assets = `${TEMPLATE_ASSETS}/hvac`;

const hvac: BusinessTemplate = {
  slug: "hvac",
  industry: "Air Conditioning & Heating",
  industryEs: "Aire Acondicionado y Calefacción",
  websiteType: "Home Services Website",
  defaultServicesField: "AC repair, AC installation, Heating & heat pumps, Mini-split systems, Maintenance tune-ups, Thermostats",
  brand: {
    name: "PolarPeak HVAC",
    city: "Phoenix, AZ",
    phone: "(602) 555-0113",
    phoneHref: "tel:+16025550113",
    email: "hola@polarpeakhvac.com",
    address: "5850 W McDowell Rd, Phoenix, AZ 85035",
    heroIcon: Wind,
    palette: {
      primary: "#0EA5E9", primaryDark: "#0369a1", accent: "#EF4444",
      heroFrom: "#0a1622", heroVia: "#0f2436", heroTo: "#0a1622",
      heroGlow1: "rgba(14,165,233,0.55)", heroGlow2: "rgba(239,68,68,0.30)",
      heroIconFrom: "#0EA5E9", heroIconTo: "#0369a1",
      contactFrom: "#0EA5E9", contactTo: "#0369a1",
    },
  },
  serviceIcons: [Snowflake, Flame, Wrench],
  whyIcons: [Clock, ShieldCheck, ThumbsUp, Languages],
  content: {
    en: {
      nav: { services: "Services", why: "Why Us", process: "Process", testimonials: "Reviews", faq: "FAQ", contact: "Contact", call: "Call" },
      hero: {
        eyebrow: "Keeping Valley homes comfortable since 2009",
        title1: "Reliable Air Conditioning for",
        title2: "Homes & Businesses",
        subtitle: "AC repair, installs, heating and tune-ups for the Phoenix heat. Bilingual techs. Free estimates on new systems. Licensed & insured.",
        cta1: "Schedule Service", cta2: "Call Now",
        badges: ["24/7 Service", "Bilingual EN/ES", "Free System Quotes", "Licensed & Insured"],
        ratingTitle: "4.9 / 5", ratingSubtitle: "600+ comfortable homes",
        trustTitle: "EPA-Certified Techs", trustSubtitle: "Factory trained",
      },
      services: {
        title: "What We Do", blurb: "Cool through 110°F summers, warm on cold desert nights — comfort all year.",
        items: [
          { title: "AC Repair & Install", blurb: "Fast diagnostics, honest fixes, and energy-efficient new systems sized right." },
          { title: "Heating & Ductwork", blurb: "Heat pump and furnace repair, plus duct sealing and cleaning, ready before the first cold night." },
          { title: "Maintenance Tune-Ups", blurb: "Regular tune-ups against dust storms and monsoon grime that lower your power bill, prevent breakdowns and extend system life." },
        ],
      },
      why: {
        title: "Why Customers Trust Us",
        items: [
          { title: "Fast, 24/7 response", blurb: "We answer emergencies day or night, even on weekends." },
          { title: "Licensed & insured", blurb: "EPA 608-certified, factory-trained technicians, licensed and insured." },
          { title: "Up-front pricing", blurb: "You approve the price before any work begins." },
          { title: "Bilingual: English & Spanish", blurb: "Clear explanations in the language you prefer." },
        ],
      },
      process: {
        title: "How It Works",
        items: [
          { title: "Call or book online", blurb: "Tell us what's wrong or what you need installed." },
          { title: "Diagnosis & quote", blurb: "We find the issue and give a clear flat price." },
          { title: "We fix or install", blurb: "Quality parts, clean work, and a system that runs right." },
          { title: "Comfort confirmed", blurb: "We test everything and make sure you're comfortable." },
        ],
      },
      testimonials: {
        title: "What Customers Say",
        items: [
          { name: "Karla B.", role: "Homeowner in Maryvale", quote: "Our AC died in July — they came the same evening and had us cool again by night. Lifesavers." },
          { name: "Tomás R.", role: "Restaurant owner, South Phoenix", quote: "They replaced two rooftop units overnight so we never closed. Professional and fast." },
          { name: "Jessica M.", role: "Homeowner in Glendale", quote: "Honest tune-up, no upsell. Our power bill actually dropped after their visit." },
        ],
      },
      faq: {
        title: "Frequently Asked Questions",
        items: [
          { q: "How much does a service call cost?", a: "Our diagnostic fee is a flat $89 and is applied toward the repair if you move forward." },
          { q: "How much is a new AC system?", a: "Most full system installs run $6,000–$14,000 depending on size and efficiency. New-system quotes are free." },
          { q: "How often should I service my system?", a: "Twice a year — the AC in spring, before the 100-degree days, and the heating in fall, before the cold nights. Ask about our maintenance plan." },
          { q: "Do you offer emergency service?", a: "Yes. We offer 24/7 emergency service when your AC stops cooling or your heat goes out." },
        ],
      },
      contact: {
        title: "Schedule Your Service", blurb: "Tell us what you need. We respond fast — same day when possible.",
        name: "Your name", phone: "Phone", service: "Service needed", message: "Describe the issue",
        submit: "Send Request", success: "Thank you — we'll call you shortly to schedule.",
        pick: "— Pick a service —",
        services: ["AC repair", "AC installation", "Heating repair", "Maintenance tune-up", "Other"],
      },
      footer: { tagline: "Year-round comfort you can count on.", hours: "Open 24/7 · Mon–Sun", rights: "All rights reserved.", hoursLabel: "Hours" },
    },
    es: {
      nav: { services: "Servicios", why: "Por Qué", process: "Proceso", testimonials: "Reseñas", faq: "FAQ", contact: "Contacto", call: "Llame" },
      hero: {
        eyebrow: "Manteniendo hogares del Valle cómodos desde 2009",
        title1: "Aire Acondicionado Confiable para",
        title2: "Casas y Negocios",
        subtitle: "Reparación, instalación, calefacción y mantenimiento de aire acondicionado para el calor de Phoenix. Técnicos bilingües. Cotización gratis en equipos nuevos. Con licencia y seguro.",
        cta1: "Agendar Servicio", cta2: "Llame Ahora",
        badges: ["Servicio 24/7", "Bilingüe EN/ES", "Cotización Gratis", "Licencia y Seguro"],
        ratingTitle: "4.9 / 5", ratingSubtitle: "600+ hogares cómodos",
        trustTitle: "Técnicos Certificados EPA", trustSubtitle: "Entrenados de fábrica",
      },
      services: {
        title: "Lo Que Hacemos", blurb: "Fresco en veranos de 110°F, cálido en las noches frías del desierto — comodidad todo el año.",
        items: [
          { title: "Reparación e Instalación de Aire", blurb: "Diagnóstico rápido, arreglos honestos y equipos nuevos eficientes del tamaño correcto." },
          { title: "Calefacción y Ductos", blurb: "Reparación de bombas de calor y calefactores, más sellado y limpieza de ductos, listos antes de la primera noche fría." },
          { title: "Mantenimiento Preventivo", blurb: "Mantenimientos periódicos contra el polvo de las tormentas de arena y del monzón que bajan el recibo de la luz, evitan fallas y alargan la vida del equipo." },
        ],
      },
      why: {
        title: "Por Qué Confían en Nosotros",
        items: [
          { title: "Respuesta rápida 24/7", blurb: "Atendemos emergencias de día o de noche, incluso fines de semana." },
          { title: "Con licencia y seguro", blurb: "Técnicos con certificación EPA 608, entrenados de fábrica, con licencia y seguro." },
          { title: "Precio por adelantado", blurb: "Usted aprueba el precio antes de comenzar el trabajo." },
          { title: "Bilingüe: Inglés y Español", blurb: "Explicaciones claras en el idioma que prefiera." },
        ],
      },
      process: {
        title: "Cómo Funciona",
        items: [
          { title: "Llame o agende en línea", blurb: "Cuéntenos qué falla o qué necesita instalar." },
          { title: "Diagnóstico y cotización", blurb: "Encontramos el problema y damos un precio fijo claro." },
          { title: "Reparamos o instalamos", blurb: "Piezas de calidad, trabajo limpio y un equipo que funciona bien." },
          { title: "Comodidad confirmada", blurb: "Probamos todo y nos aseguramos de que esté cómodo." },
        ],
      },
      testimonials: {
        title: "Lo Que Dicen Los Clientes",
        items: [
          { name: "Karla B.", role: "Vecina de Maryvale", quote: "Nuestro aire se dañó en julio — vinieron esa misma tarde y para la noche teníamos aire otra vez." },
          { name: "Tomás R.", role: "Dueño de restaurante, South Phoenix", quote: "Reemplazaron dos unidades de techo de noche para que no cerráramos. Profesionales y rápidos." },
          { name: "Jessica M.", role: "Vecina de Glendale", quote: "Mantenimiento honesto, sin ventas de más. Hasta bajó nuestro recibo de la luz después de su visita." },
        ],
      },
      faq: {
        title: "Preguntas Frecuentes",
        items: [
          { q: "¿Cuánto cuesta una visita de servicio?", a: "Nuestro diagnóstico tiene un precio fijo de $89 y se rebaja de la reparación si decide continuar." },
          { q: "¿Cuánto cuesta un equipo nuevo?", a: "La mayoría de instalaciones completas cuestan entre $6,000 y $14,000 según el tamaño y la eficiencia. La cotización es gratis." },
          { q: "¿Cada cuánto debo dar mantenimiento?", a: "Dos veces al año — el aire en primavera, antes de los días de 100 grados, y la calefacción en otoño, antes de las noches frías. Pregunte por nuestro plan de mantenimiento." },
          { q: "¿Ofrecen servicio de emergencia?", a: "Sí. Ofrecemos servicio de emergencia 24/7 cuando su aire deja de enfriar o su calefacción no prende." },
        ],
      },
      contact: {
        title: "Agende Su Servicio", blurb: "Cuéntenos qué necesita. Respondemos rápido — el mismo día cuando es posible.",
        name: "Su nombre", phone: "Teléfono", service: "Servicio necesario", message: "Describa el problema",
        submit: "Enviar Solicitud", success: "Gracias — le llamaremos pronto para agendar.",
        pick: "— Elija un servicio —",
        services: ["Reparación de aire", "Instalación de aire", "Reparación de calefacción", "Mantenimiento", "Otro"],
      },
      footer: { tagline: "Comodidad todo el año en la que puede confiar.", hours: "Abierto 24/7 · Lun a dom", rights: "Todos los derechos reservados.", hoursLabel: "Horario" },
    },
  },
  category: "emergency",
  availability: { en: "Mon–Sun · 24/7", es: "Lun a dom · 24/7" },
  assistant: {
    name: "Sofía",
    en: "Hi! Thanks for contacting {business}. Is your AC acting up?",
    es: "¡Hola! Gracias por contactar a {business}. ¿Su aire acondicionado está fallando?",
    roleEn: "Comfort Advisor", roleEs: "Asesora de Climatización",
  },
  media: {
    hero: `${assets}/hero.jpg`,
    gallery: [`${assets}/gal3.jpg`, `${assets}/gal2.jpg`, `${assets}/gal4.jpg`, `${assets}/gal6.jpg`, `${assets}/gal5.jpg`, `${assets}/gal1.jpg`],
    teamPortrait: "",
  },
  offers: {
    en: [
      { icon: "Clock", title: "24/7 emergency service", blurb: "We're here when the heat won't wait." },
      { icon: "Banknote", title: "Free estimates", blurb: "Upfront pricing on new systems." },
      { icon: "ShieldCheck", title: "Licensed & insured", blurb: "Trained, background-checked techs." },
      { icon: "Languages", title: "Bilingual EN/ES", blurb: "We serve you in English or Spanish." },
    ],
    es: [
      { icon: "Clock", title: "Emergencia 24/7", blurb: "Estamos cuando el calor no espera." },
      { icon: "Banknote", title: "Cotización gratis", blurb: "Precios claros en equipos nuevos." },
      { icon: "ShieldCheck", title: "Con licencia y seguro", blurb: "Técnicos capacitados y verificados." },
      { icon: "Languages", title: "Bilingüe EN/ES", blurb: "Le atendemos en inglés o español." },
    ],
  },
  galleryCaptions: {
    en: ["Mini-split install", "Ventilation ducts", "Condenser maintenance", "Duct cleaning", "Clean coil", "New mini-split"],
    es: ["Instalación de mini-split", "Ductos de ventilación", "Mantenimiento de condensadoras", "Limpieza de ductos", "Serpentín limpio", "Mini-split nuevo"],
  },
};

export default hvac;
