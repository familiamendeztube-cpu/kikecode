import { AppWindow, Frame, Sparkles, MapPin, ShieldCheck, Clock, Languages } from "lucide-react";
import type { BusinessTemplate } from "./types";
import { TEMPLATE_ASSETS } from "@/lib/plw";

const assets = `${TEMPLATE_ASSETS}/glass`;

const glass: BusinessTemplate = {
  slug: "glass",
  industry: "Glass, Windows & Mirrors",
  industryEs: "Vidrios, Ventanas y Espejos",
  websiteType: "Glass & Mirror Company Website",
  defaultServicesField:
    "Window installation, Window replacement, Custom mirrors, Glass shower enclosures, Glass doors, Glass railings, Storefront glass, Tabletops, Glass repair",
  brand: {
    name: "VidrioClaro",
    city: "Chicago, IL",
    phone: "(312) 555-0129",
    phoneHref: "tel:+13125550129",
    email: "info@vidrioclaro.com",
    address: "2156 S Halsted St, Chicago, IL 60608",
    heroIcon: AppWindow,
    palette: {
      primary: "#0891B2", primaryDark: "#155e75", accent: "#22D3EE",
      heroFrom: "#04121a", heroVia: "#062a35", heroTo: "#04121a",
      heroGlow1: "rgba(8,145,178,0.55)", heroGlow2: "rgba(34,211,238,0.30)",
      heroIconFrom: "#0891B2", heroIconTo: "#155e75",
      contactFrom: "#0891B2", contactTo: "#155e75",
    },
  },
  serviceIcons: [AppWindow, Frame, Sparkles],
  whyIcons: [MapPin, ShieldCheck, Clock, Languages],
  content: {
    en: {
      nav: { services: "Services", why: "Why Us", process: "Process", testimonials: "Reviews", faq: "FAQ", contact: "Contact", call: "Call" },
      hero: {
        eyebrow: "Glass, windows & mirrors — all of Chicagoland",
        title1: "Glass Done Right,",
        title2: "Anywhere in Chicagoland",
        subtitle: "Windows, mirrors, glass doors, shower enclosures and railings — designed, made and installed. Based in Chicago, we serve the city and the suburbs. Bilingual, honest, on time.",
        cta1: "Get a Free Quote", cta2: "WhatsApp Us",
        badges: ["City & suburbs", "Windows & mirrors", "Custom glass design", "Bilingual EN/ES"],
        ratingTitle: "5.0 / 5", ratingSubtitle: "Homes & businesses served",
        trustTitle: "We cover all of Chicagoland", trustSubtitle: "City to the suburbs",
      },
      services: {
        title: "What We Do", blurb: "One glass company for the whole home or business — from a single mirror to a full glass facade.",
        items: [
          { title: "Windows & Glass", blurb: "Supply, replace and install windows, sliding doors, tempered glass, storefronts and tabletops — measured and fitted to your space." },
          { title: "Custom Mirrors", blurb: "Bathroom, gym, closet and decorative wall mirrors cut to any size and shape, delivered and mounted with a clean finish." },
          { title: "Doors, Showers & Railings", blurb: "Frameless glass shower enclosures, glass doors, partitions and modern tempered-glass railings for stairs and balconies." },
        ],
      },
      why: {
        title: "Why People Choose Us",
        items: [
          { title: "We go anywhere in Chicagoland", blurb: "Based in Chicago, we serve the city and the suburbs — Cook, DuPage, Kane, Lake and Will counties." },
          { title: "Made to measure & guaranteed", blurb: "Every piece is measured on site and installed by our own crew, backed by a written workmanship guarantee." },
          { title: "On time, clean work", blurb: "We show up when we say, protect your space, and leave it spotless — no mess, no surprises." },
          { title: "Bilingual: English & Spanish", blurb: "Clear communication and respect in your language, start to finish." },
        ],
      },
      process: {
        title: "How It Works",
        items: [
          { title: "Tell us what you need", blurb: "Send a photo and your location by WhatsApp or the form — anywhere in Chicagoland." },
          { title: "Free measure & quote", blurb: "We measure on site and give you a clear, written price with no obligation." },
          { title: "We make your glass", blurb: "Cut, tempered and finished to your exact size in our workshop." },
          { title: "Installed & guaranteed", blurb: "Our crew installs it clean and safe, and stands behind the work." },
        ],
      },
      testimonials: {
        title: "What Customers Say",
        items: [
          { name: "María F.", role: "Homeowner · Aurora", quote: "They drove all the way out to Aurora, measured everything and installed our new windows perfectly. Beautiful work and very kind." },
          { name: "Carlos J.", role: "Café owner · Pilsen", quote: "New glass storefront for my café — looks amazing and was done fast. Fair price and they cleaned up everything." },
          { name: "Megan S.", role: "Homeowner · Naperville", quote: "Ordered a huge custom mirror and a glass shower. They came all the way to Naperville. Professional from start to finish." },
        ],
      },
      faq: {
        title: "Frequently Asked Questions",
        items: [
          { q: "Do you really cover the suburbs too?", a: "Yes. We're based in Chicago and install glass, windows and mirrors across the city and the suburbs. Just tell us your location." },
          { q: "Do you make custom sizes?", a: "Absolutely — everything is cut and made to measure. Send us the measurements or we'll measure on site." },
          { q: "Do you do both homes and businesses?", a: "Yes. Residential windows and mirrors, and commercial storefronts, partitions and facades." },
          { q: "How much does it cost?", a: "It depends on the glass and size. We give a clear written quote before any work — always free, no obligation." },
        ],
      },
      contact: {
        title: "Get Your Free Quote", blurb: "Tell us what you need and where you are in Chicagoland. We respond the same day.",
        name: "Your name", phone: "Phone / WhatsApp", service: "What do you need?", message: "Describe your project and location (city or neighborhood)",
        submit: "Request Free Quote", success: "Thank you — we'll message you today to confirm your quote.",
        pick: "— Pick a service —",
        services: ["Windows", "Custom mirrors", "Glass shower / doors", "Glass railings", "Storefront glass", "Glass repair", "Other"],
      },
      footer: { tagline: "Glass, windows & mirrors — anywhere in Chicagoland.", hours: "Mon–Sat · 7:00 a.m.–5:00 p.m.", rights: "All rights reserved.", hoursLabel: "Hours" },
    },
    es: {
      nav: { services: "Servicios", why: "Por Qué", process: "Proceso", testimonials: "Reseñas", faq: "Preguntas", contact: "Contacto", call: "Llamar" },
      hero: {
        eyebrow: "Vidrios, ventanas y espejos — todo Chicagoland",
        title1: "Vidrio Bien Hecho,",
        title2: "En Todo Chicagoland",
        subtitle: "Ventanas, espejos, puertas de vidrio, puertas de ducha y barandales — diseñamos, fabricamos e instalamos. Ubicados en Chicago, atendemos la ciudad y los suburbios. Bilingües, honestos y puntuales.",
        cta1: "Cotización Gratis", cta2: "Escríbanos por WhatsApp",
        badges: ["Ciudad y suburbios", "Ventanas y espejos", "Diseño en vidrio a medida", "Bilingüe EN/ES"],
        ratingTitle: "5.0 / 5", ratingSubtitle: "Casas y negocios atendidos",
        trustTitle: "Cubrimos todo Chicagoland", trustSubtitle: "De la ciudad a los suburbios",
      },
      services: {
        title: "Lo Que Hacemos", blurb: "Una sola empresa de vidrio para toda la casa o el negocio — desde un espejo hasta una fachada completa.",
        items: [
          { title: "Ventanas y Vidrios", blurb: "Suministro, cambio e instalación de ventanas, puertas corredizas, vidrio templado, fachadas comerciales y cubiertas de mesa — medido y ajustado a su espacio." },
          { title: "Espejos a Medida", blurb: "Espejos de baño, gimnasio, clóset y decorativos, cortados a cualquier tamaño y forma, entregados e instalados con acabado limpio." },
          { title: "Puertas, Duchas y Barandales", blurb: "Puertas de ducha de vidrio sin marco, puertas de vidrio, divisiones y barandales modernos de vidrio templado para escaleras y balcones." },
        ],
      },
      why: {
        title: "Por Qué Nos Eligen",
        items: [
          { title: "Vamos a cualquier parte de Chicagoland", blurb: "Ubicados en Chicago, atendemos la ciudad y los suburbios — los condados de Cook, DuPage, Kane, Lake y Will." },
          { title: "A la medida y garantizado", blurb: "Cada pieza se mide en sitio y la instala nuestro propio equipo, con garantía escrita de mano de obra." },
          { title: "Puntuales y trabajo limpio", blurb: "Llegamos cuando decimos, protegemos su espacio y lo dejamos impecable — sin desorden, sin sorpresas." },
          { title: "Bilingüe: Inglés y Español", blurb: "Comunicación clara y respeto en su idioma, de principio a fin." },
        ],
      },
      process: {
        title: "Cómo Funciona",
        items: [
          { title: "Cuéntenos qué necesita", blurb: "Envíe una foto y su ubicación por WhatsApp o el formulario — en cualquier parte de Chicagoland." },
          { title: "Medición y cotización gratis", blurb: "Medimos en sitio y le damos un precio claro por escrito, sin compromiso." },
          { title: "Fabricamos su vidrio", blurb: "Cortado, templado y con acabado a su medida exacta en nuestro taller." },
          { title: "Instalado y garantizado", blurb: "Nuestro equipo lo instala limpio y seguro, y respalda el trabajo." },
        ],
      },
      testimonials: {
        title: "Lo Que Dicen Los Clientes",
        items: [
          { name: "María F.", role: "Propietaria de casa · Aurora", quote: "Vinieron hasta Aurora, midieron todo e instalaron nuestras ventanas nuevas perfectas. Un trabajo hermoso y muy amables." },
          { name: "Carlos J.", role: "Dueño de café · Pilsen", quote: "Fachada de vidrio nueva para mi café — quedó increíble y rápido. Precio justo y dejaron todo limpio." },
          { name: "Megan S.", role: "Propietaria de casa · Naperville", quote: "Pedí un espejo enorme a medida y una ducha de vidrio. Llegaron hasta Naperville. Profesionales de principio a fin." },
        ],
      },
      faq: {
        title: "Preguntas Frecuentes",
        items: [
          { q: "¿De verdad van también a los suburbios?", a: "Sí. Estamos en Chicago e instalamos vidrios, ventanas y espejos en toda la ciudad y los suburbios. Solo indíquenos su ubicación." },
          { q: "¿Hacen tamaños a la medida?", a: "Claro — todo se corta y fabrica a la medida. Envíenos las medidas o las tomamos en sitio." },
          { q: "¿Atienden casas y negocios?", a: "Sí. Ventanas y espejos residenciales, y fachadas comerciales, divisiones y frentes de vidrio." },
          { q: "¿Cuánto cuesta?", a: "Depende del vidrio y el tamaño. Le damos una cotización clara por escrito antes de cualquier trabajo — siempre gratis y sin compromiso." },
        ],
      },
      contact: {
        title: "Reciba su Cotización Gratis", blurb: "Cuéntenos qué necesita y en qué parte de Chicagoland está. Respondemos el mismo día.",
        name: "Su nombre", phone: "Teléfono / WhatsApp", service: "¿Qué necesita?", message: "Describa su proyecto y su ubicación (ciudad o barrio)",
        submit: "Solicitar Cotización Gratis", success: "Gracias — le escribiremos hoy para confirmar su cotización.",
        pick: "— Elija un servicio —",
        services: ["Ventanas", "Espejos a medida", "Ducha / puertas de vidrio", "Barandales de vidrio", "Vidrio comercial", "Reparación de vidrio", "Otro"],
      },
      footer: { tagline: "Vidrios, ventanas y espejos — en todo Chicagoland.", hours: "Lun a sáb · 7:00 a. m. – 5:00 p. m.", rights: "Todos los derechos reservados.", hoursLabel: "Horario" },
    },
  },
  facts: {
    stats: [
      { value: "Chicagoland", valueEs: "Chicagoland", labelEn: "City & suburbs", labelEs: "Ciudad y suburbios" },
      { value: "Custom", valueEs: "A medida", labelEn: "Cut to any size", labelEs: "Cortado a su medida" },
      { value: "Free", valueEs: "Gratis", labelEn: "Measure & quote", labelEs: "Medición y cotización" },
      { value: "Bilingual", valueEs: "Bilingüe", labelEn: "English & Spanish", labelEs: "Inglés y español" },
    ],
    areasEn: ["Pilsen", "Little Village", "Back of the Yards", "Humboldt Park", "Logan Square", "Cicero", "Berwyn", "Oak Park", "Evanston", "Naperville", "Aurora", "Joliet"],
    areasEs: ["Pilsen", "Little Village", "Back of the Yards", "Humboldt Park", "Logan Square", "Cicero", "Berwyn", "Oak Park", "Evanston", "Naperville", "Aurora", "Joliet"],
    certsEn: ["Se Habla Español", "Free Measure & Quote", "Tempered & Safety Glass", "Made to Measure", "City & Suburb Installation", "Workmanship Guaranteed"],
    certsEs: ["Se Habla Español", "Medición y Cotización Gratis", "Vidrio Templado y de Seguridad", "Hecho a la Medida", "Instalación en Ciudad y Suburbios", "Mano de Obra Garantizada"],
    guaranteeEn: { title: "Fits right or we make it right", blurb: "Every piece is measured on site and installed by our own crew. If anything isn't right, we come back and fix it — anywhere in Chicagoland." },
    guaranteeEs: { title: "Queda bien o lo arreglamos", blurb: "Cada pieza se mide en sitio y la instala nuestro propio equipo. Si algo no está bien, regresamos y lo arreglamos — en cualquier parte de Chicagoland." },
  },
  availability: { en: "Mon–Sat · 7:00 a.m.–5:00 p.m.", es: "Lun a sáb · 7:00 a. m. – 5:00 p. m." },
  assistant: {
    name: "Sofía",
    en: "Hi! Thanks for contacting {business}. Do you need windows, mirrors, a glass shower or railings? And what part of Chicagoland are you in?",
    es: "¡Hola! Gracias por contactar a {business}. ¿Necesita ventanas, espejos, una ducha de vidrio o barandales? ¿Y en qué parte de Chicagoland se encuentra?",
    roleEn: "Glass Advisor", roleEs: "Asesora de Vidrio",
  },
  media: {
    hero: `${assets}/hero.jpg`,
    heroFocus: "75% 50%",
    gallery: [`${assets}/gal1.jpg`, `${assets}/gal2.jpg`, `${assets}/gal3.jpg`, `${assets}/gal4.jpg`, `${assets}/gal5.jpg`, `${assets}/gal6.jpg`],
    teamPortrait: `${assets}/team.jpg`,
  },
  offers: {
    en: [
      { icon: "Truck", title: "We go anywhere in Chicagoland", blurb: "Based in Chicago, serving the city and suburbs." },
      { icon: "Sparkles", title: "Custom mirrors & glass", blurb: "Cut to any size and shape you need." },
      { icon: "ShieldCheck", title: "Installed & guaranteed", blurb: "Fitted by our own crew, work guaranteed." },
      { icon: "Languages", title: "Bilingual EN/ES", blurb: "We serve you in your language." },
    ],
    es: [
      { icon: "Truck", title: "Vamos a todo Chicagoland", blurb: "En Chicago, atendemos la ciudad y los suburbios." },
      { icon: "Sparkles", title: "Espejos y vidrio a medida", blurb: "Cortados al tamaño y forma que necesite." },
      { icon: "ShieldCheck", title: "Instalado y garantizado", blurb: "Instalado por nuestro equipo, trabajo garantizado." },
      { icon: "Languages", title: "Bilingüe EN/ES", blurb: "Le atendemos en su idioma." },
    ],
  },
  galleryCaptions: {
    en: ["Floor-to-ceiling home windows", "Frameless glass shower & mirror", "Cut & measured to size", "Tempered glass railing", "Custom decorative mirror wall", "Commercial glass storefront"],
    es: ["Ventanas de piso a techo", "Ducha de vidrio sin marco y espejo", "Cortado y medido a la medida", "Barandal de vidrio templado", "Espejo decorativo a medida", "Fachada comercial de vidrio"],
  },
  clientTrust: {
    title: { en: "Trusted in homes across Chicagoland", es: "De confianza en hogares de todo Chicagoland" },
    blurb: { en: "Real families and businesses, from the city to the suburbs — measured, installed and left spotless.", es: "Familias y negocios reales, de la ciudad a los suburbios — medido, instalado y dejado impecable." },
    images: [
      { src: `${assets}/trust1.jpg`, caption: { en: "Happy homeowner with new windows", es: "Cliente feliz con sus ventanas nuevas" } },
      { src: `${assets}/trust2.jpg`, caption: { en: "Choosing a custom mirror together", es: "Eligiendo un espejo a medida juntos" } },
    ],
  },
};

export default glass;
