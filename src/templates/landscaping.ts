import { Leaf, Sprout, TreePine, Flower2, Clock, ShieldCheck, Languages, Sparkles } from "lucide-react";
import type { BusinessTemplate } from "./types";
import { TEMPLATE_ASSETS } from "@/lib/plw";

const assets = `${TEMPLATE_ASSETS}/landscaping`;

const landscaping: BusinessTemplate = {
  slug: "landscaping",
  industry: "Landscaping & Gardening",
  industryEs: "Jardinería",
  websiteType: "Landscaping Website",
  defaultServicesField: "Lawn mowing, Tree trimming, Garden design, Sprinkler repair, Mulching, Sod installation, Cleanups",
  brand: {
    name: "Verde Landscaping",
    city: "San Diego, CA",
    phone: "(619) 555-0103",
    phoneHref: "tel:+16195550103",
    email: "hola@verdelandscaping.com",
    address: "2195 Logan Ave, San Diego, CA 92113",
    heroIcon: Leaf,
    palette: {
      primary: "#89A84F", primaryDark: "#5e7a30", accent: "#507F70",
      heroFrom: "#1a2e1a", heroVia: "#264328", heroTo: "#0f1f10",
      heroGlow1: "rgba(137,168,79,0.55)", heroGlow2: "rgba(80,127,112,0.4)",
      heroIconFrom: "#89A84F", heroIconTo: "#507F70",
      contactFrom: "#89A84F", contactTo: "#507F70",
    },
  },
  serviceIcons: [Sprout, TreePine, Flower2],
  whyIcons: [Clock, Languages, ShieldCheck, Sparkles],
  content: {
    en: {
      nav: { services: "Services", why: "Why Us", process: "Process", testimonials: "Reviews", faq: "FAQ", contact: "Contact", call: "Call" },
      hero: {
        eyebrow: "Caring for San Diego yards since 2008",
        title1: "Beautiful Gardens,",
        title2: "Healthy Plants, Happy Neighbors",
        subtitle: "Weekly maintenance, landscape design, water-wise irrigation. Bilingual crews. Free estimates. Eco-friendly options.",
        cta1: "Free Estimate", cta2: "Call Now",
        badges: ["Weekly Service", "Bilingual EN/ES", "Eco-Friendly", "Licensed & Insured"],
        ratingTitle: "4.9 / 5", ratingSubtitle: "350+ homes served",
        trustTitle: "Insured Crew", trustSubtitle: "Licensed & insured",
      },
      services: {
        title: "What We Do", blurb: "From weekly mowing to full landscape design.",
        items: [
          { title: "Lawn & Garden Care", blurb: "Mowing, edging, weeding, fertilizing. Your yard always looks its best." },
          { title: "Trees & Hedges",     blurb: "Trimming, pruning, removal. Safe, clean work that protects healthy growth." },
          { title: "Design & Install",   blurb: "New beds, sod, mulch, drip irrigation. We transform the yard you have." },
        ],
      },
      why: {
        title: "Why Homeowners Pick Us",
        items: [
          { title: "On-time weekly service",       blurb: "Same crew, same day, every week." },
          { title: "Bilingual: English & Spanish", blurb: "Easy communication that respects you." },
          { title: "Licensed & insured",           blurb: "Your property is fully protected." },
          { title: "Free, honest estimates",       blurb: "Quote in writing. No surprises." },
        ],
      },
      process: {
        title: "How It Works",
        items: [
          { title: "Tell us about your yard",   blurb: "Send a photo or address. We'll have a look." },
          { title: "Free walk-through quote",   blurb: "Honest written estimate within 1–2 days." },
          { title: "Set a weekly day",          blurb: "Same crew on the same day every week." },
          { title: "Enjoy a beautiful yard",    blurb: "We handle it. You sit outside and relax." },
        ],
      },
      testimonials: {
        title: "What Neighbors Say",
        items: [
          { name: "Patricia M.", role: "Homeowner in Chula Vista",            quote: "Best lawn on the block. They never miss a week and the yard looks magazine-perfect." },
          { name: "Roberto S.",  role: "Condo board member in Mission Valley", quote: "We hired them for our entire condo complex. Reliable, professional, fair pricing." },
          { name: "Emily W.",    role: "New homeowner in Clairemont",         quote: "Redesigned our front yard for less than half what other quotes were. Stunning result." },
        ],
      },
      faq: {
        title: "Frequently Asked Questions",
        items: [
          { q: "What does weekly service cost?", a: "Most yards $40–$95 per visit depending on size. We give a flat written quote before starting." },
          { q: "What's included weekly?",        a: "Mow, edge, blow, basic weeding. Fertilizer, mulch, and trimming are scheduled separately." },
          { q: "Are you insured?",               a: "Yes — we're a licensed California landscape contractor, our crew is covered by workers' comp, and we carry liability insurance." },
          { q: "Do you offer one-time cleanups?", a: "Yes. Cleanups before the winter rains, after a windstorm, and when you move out, quoted on-site." },
        ],
      },
      contact: {
        title: "Get a Free Estimate", blurb: "Tell us about your yard. We respond within 1 business day.",
        name: "Your name", phone: "Phone", service: "Service needed", message: "Tell us about your yard",
        submit: "Send Request", success: "Thank you — we'll call you within 1 business day.",
        pick: "— Pick a service —",
        services: ["Weekly maintenance", "Tree / hedge work", "Design & install", "Irrigation / sprinklers", "One-time cleanup"],
      },
      footer: { tagline: "Caring for yards across San Diego and the South Bay.", hours: "Mon–Sat · 7:00 a.m.–6:00 p.m.", rights: "All rights reserved.", hoursLabel: "Hours" },
    },
    es: {
      nav: { services: "Servicios", why: "Por Qué", process: "Proceso", testimonials: "Reseñas", faq: "Preguntas", contact: "Contacto", call: "Llame" },
      hero: {
        eyebrow: "Cuidando jardines en San Diego desde 2008",
        title1: "Jardines Hermosos,",
        title2: "Plantas Sanas, Vecinos Felices",
        subtitle: "Mantenimiento semanal, diseño, riego que ahorra agua. Cuadrillas bilingües. Cotización gratis. Opciones ecológicas.",
        cta1: "Cotización Gratis", cta2: "Llame Ahora",
        badges: ["Servicio Semanal", "Bilingüe EN/ES", "Ecológico", "Licencia y Seguro"],
        ratingTitle: "4.9 / 5", ratingSubtitle: "350+ casas atendidas",
        trustTitle: "Personal Asegurado", trustSubtitle: "Con licencia y seguro",
      },
      services: {
        title: "Lo Que Hacemos", blurb: "Desde el corte semanal hasta el diseño completo.",
        items: [
          { title: "Cuidado de Césped y Jardín", blurb: "Corte, orillado, deshierbe, fertilizante. Su jardín siempre se ve bien." },
          { title: "Árboles y Setos",            blurb: "Poda, recorte, remoción. Trabajo seguro que protege el crecimiento sano." },
          { title: "Diseño e Instalación",       blurb: "Jardineras nuevas, pasto en rollo, mulch, riego por goteo. Transformamos el jardín que ya tiene." },
        ],
      },
      why: {
        title: "Por Qué Nos Eligen",
        items: [
          { title: "Servicio semanal puntual",      blurb: "Mismo equipo, mismo día, cada semana." },
          { title: "Bilingüe: inglés y español",    blurb: "Comunicación clara que lo respeta." },
          { title: "Con licencia y seguro",         blurb: "Su propiedad está totalmente protegida." },
          { title: "Cotizaciones gratis y honestas", blurb: "Cotización por escrito. Sin sorpresas." },
        ],
      },
      process: {
        title: "Cómo Funciona",
        items: [
          { title: "Cuéntenos sobre su jardín",     blurb: "Mándenos una foto o la dirección. Lo revisamos." },
          { title: "Cotización gratis por escrito", blurb: "Cotización honesta en 1–2 días." },
          { title: "Elija un día de la semana",     blurb: "Mismo equipo, mismo día cada semana." },
          { title: "Disfrute su jardín",            blurb: "Nosotros nos encargamos. Usted relájese." },
        ],
      },
      testimonials: {
        title: "Lo Que Dicen Los Vecinos",
        items: [
          { name: "Patricia M.", role: "Vecina de Chula Vista",                          quote: "El mejor césped de la cuadra. Nunca fallan una semana y el jardín se ve de revista." },
          { name: "Roberto S.",  role: "Junta directiva de condominio en Mission Valley", quote: "Los contratamos para todo el condominio. Confiables, profesionales, precio justo." },
          { name: "Emily W.",    role: "Nueva propietaria en Clairemont",                quote: "Rediseñaron el jardín del frente por menos de la mitad que otras cotizaciones. Resultado increíble." },
        ],
      },
      faq: {
        title: "Preguntas Frecuentes",
        items: [
          { q: "¿Cuánto cuesta el servicio semanal?", a: "La mayoría de jardines entre $40 y $95 por visita según el tamaño. Cotización fija por escrito antes de empezar." },
          { q: "¿Qué incluye el servicio semanal?",   a: "Corte, orillado, soplado, deshierbe básico. Fertilizante, mulch y poda se programan aparte." },
          { q: "¿Tienen seguro?",                     a: "Sí — somos contratistas de jardinería con licencia en California, nuestro personal tiene seguro de compensación laboral y tenemos seguro de responsabilidad civil." },
          { q: "¿Hacen limpiezas de una sola vez?",   a: "Sí. Limpiezas antes de las lluvias de invierno, después de un ventarrón y al desocupar una casa — cotizadas en sitio." },
        ],
      },
      contact: {
        title: "Reciba una Cotización Gratis", blurb: "Cuéntenos sobre su jardín. Respondemos en 1 día hábil.",
        name: "Su nombre", phone: "Teléfono", service: "Servicio que necesita", message: "Cuéntenos sobre su jardín",
        submit: "Enviar Solicitud", success: "Gracias — le llamamos en 1 día hábil.",
        pick: "— Elija un servicio —",
        services: ["Mantenimiento semanal", "Árboles / setos", "Diseño e instalación", "Riego / aspersores", "Limpieza de una sola vez"],
      },
      footer: { tagline: "Cuidando jardines en San Diego y el South Bay.", hours: "Lun a sáb · 7:00 a. m. – 6:00 p. m.", rights: "Todos los derechos reservados.", hoursLabel: "Horario" },
    },
  },
  facts: {
    stats: [
      { value: "15+", labelEn: "Years caring for gardens", labelEs: "Años cuidando jardines" },
      { value: "600+", labelEn: "Weekly routes", labelEs: "Rutas semanales" },
      { value: "4.9★", labelEn: "Google rating", labelEs: "Calificación en Google" },
      { value: "30+", labelEn: "Crew members", labelEs: "Miembros del equipo" },
    ],
    areasEn: ["Barrio Logan", "Logan Heights", "Golden Hill", "City Heights", "North Park", "Mission Valley", "Clairemont", "National City", "Chula Vista", "Bonita", "Lemon Grove", "La Mesa"],
    areasEs: ["Barrio Logan", "Logan Heights", "Golden Hill", "City Heights", "North Park", "Mission Valley", "Clairemont", "National City", "Chula Vista", "Bonita", "Lemon Grove", "La Mesa"],
    certsEn: ["Licensed & Insured", "Water-Saving Irrigation", "Certified Arborist on Staff", "Professional-Grade Equipment", "Liability Insurance", "California Native Plant Designs"],
    certsEs: ["Con licencia y seguro", "Riego que ahorra agua", "Arbolista certificado en el equipo", "Equipo profesional", "Seguro de responsabilidad civil", "Diseños con plantas nativas de California"],
    guaranteeEn: { title: "Green-up guarantee", blurb: "If your lawn doesn't visibly improve in 30 days, the next month of service is on us. Period." },
    guaranteeEs: { title: "Garantía de jardín verde", blurb: "Si su césped no mejora visiblemente en 30 días, el próximo mes va por nuestra cuenta. Punto." },
  },
  availability: { en: "Open 7 days · Weekly maintenance routes", es: "Abierto los 7 días · Rutas de mantenimiento semanales" },
  assistant: {
    name: "Carmen",
    en: "Hi! I'm Carmen at {business}. We're here 24/7 — book a free yard walk-through anytime.",
    es: "¡Hola! Soy Carmen de {business}. Estamos 24/7 — agende un recorrido gratis por su jardín cuando guste.",
    roleEn: "Route coordinator", roleEs: "Coordinadora de rutas",
  },
  media: {
    hero: `${assets}/hero.jpg`,
    video: `${assets}/brand-film.mp4`,
    gallery: [`${assets}/gal1.jpg`, `${assets}/action2.jpg`, `${assets}/gal3.jpg`, `${assets}/action1.jpg`, `${assets}/gal2.jpg`, `${assets}/gal4.jpg`],
    teamPortrait: `${assets}/team.jpg`,
  },
  offers: {
    en: [
      { icon: "Clock",       title: "24/7 booking",         blurb: "Set up routes online or by phone any hour." },
      { icon: "Leaf",        title: "Eco-friendly crews",   blurb: "Electric mowers, organic fertilizers on request." },
      { icon: "Banknote",    title: "Flat monthly plans",   blurb: "Weekly maintenance starts at $160/month." },
      { icon: "ShieldCheck", title: "Insured crew",         blurb: "Licensed landscaping crew, fully insured." },
      { icon: "Languages",   title: "Bilingual EN/ES",      blurb: "Bilingual crews on every route." },
      { icon: "Sparkles",    title: "Free design consult",  blurb: "Drought-tolerant redesigns from $2,500." },
    ],
    es: [
      { icon: "Clock",       title: "Reservas 24/7",         blurb: "Programe rutas en línea o por teléfono a cualquier hora." },
      { icon: "Leaf",        title: "Cuadrillas ecológicas", blurb: "Podadoras eléctricas, fertilizantes orgánicos si los pide." },
      { icon: "Banknote",    title: "Planes mensuales fijos",blurb: "Mantenimiento semanal desde $160 al mes." },
      { icon: "ShieldCheck", title: "Personal asegurado",    blurb: "Cuadrilla de jardinería con licencia y seguro." },
      { icon: "Languages",   title: "Bilingüe EN/ES",        blurb: "Cuadrillas bilingües en cada ruta." },
      { icon: "Sparkles",    title: "Consulta de diseño gratis", blurb: "Rediseños resistentes a la sequía desde $2,500." },
    ],
  },
  galleryCaptions: {
    en: ["Weekly lawn mowing", "Hedge trim & shape", "New stone paths & beds", "Lawn care on the route", "Seasonal flower planting", "Finished garden path"],
    es: ["Corte de césped semanal", "Poda y forma de setos", "Caminos de piedra y jardineras nuevas", "Mantenimiento de césped en ruta", "Siembra de flores de temporada", "Camino de jardín terminado"],
  },
};

export default landscaping;
