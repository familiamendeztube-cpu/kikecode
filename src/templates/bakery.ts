import { Cookie, Cake, Croissant, Coffee, Clock, ShieldCheck, Languages, Star } from "lucide-react";
import type { BusinessTemplate } from "./types";
import { TEMPLATE_ASSETS } from "@/lib/plw";

const assets = `${TEMPLATE_ASSETS}/bakery`;

const bakery: BusinessTemplate = {
  slug: "bakery",
  industry: "Bakery / Panadería",
  industryEs: "Panadería",
  websiteType: "Local Business Website",
  defaultServicesField: "Fresh Cuban bread daily, Custom cakes, Quinceañera cakes, Wedding cakes, Pastelitos, Croquetas, Cuban coffee, Party trays",
  brand: {
    name: "Dulce Bakery",
    city: "Hialeah, FL",
    phone: "(305) 555-0110",
    phoneHref: "tel:+13055550110",
    email: "hola@dulcebakery.com",
    address: "1490 W 49th St, Hialeah, FL 33012",
    heroIcon: Cookie,
    palette: {
      primary: "#db2777", primaryDark: "#be185d", accent: "#fbcfe8",
      heroFrom: "#431407", heroVia: "#7c2d12", heroTo: "#292524",
      heroGlow1: "rgba(219,39,119,0.5)", heroGlow2: "rgba(251,191,36,0.35)",
      heroIconFrom: "#ec4899", heroIconTo: "#9d174d",
      contactFrom: "#db2777", contactTo: "#9f1239",
    },
  },
  serviceIcons: [Cake, Croissant, Coffee],
  whyIcons: [Clock, Languages, ShieldCheck, Star],
  content: {
    en: {
      nav: { services: "Menu", why: "Why Us", process: "Order", testimonials: "Reviews", faq: "FAQ", contact: "Visit", call: "Call" },
      hero: {
        eyebrow: "Family bakery since 1995",
        title1: "Fresh-Baked Joy,",
        title2: "Every Morning From Our Oven",
        subtitle: "Pastelitos, custom cakes, fresh pan cubano, cafecito. Family recipes, bilingual service, warm welcome.",
        cta1: "Order a Cake", cta2: "Call Now",
        badges: ["Baked Fresh Daily", "Family Recipes", "Bilingual EN/ES", "Custom Cakes"],
        ratingTitle: "4.9 / 5", ratingSubtitle: "900+ five-star reviews",
        trustTitle: "Baked Fresh Daily", trustSubtitle: "From scratch every morning",
      },
      services: {
        title: "What We Bake", blurb: "Recipes from home. Made daily, by hand.",
        items: [
          { title: "Custom Cakes",       blurb: "Quinceañera, wedding, birthday, baby shower. Tres leches, chocolate, Cuban cake with guava and meringue. Photo-ready and delicious." },
          { title: "Pastelitos & Cuban Bread", blurb: "Pan cubano, guava and cheese pastelitos, croquetas, empanadas, cangrejitos — fresh every single morning." },
          { title: "Coffee & Catering",  blurb: "Cafecito, colada, café con leche, plus pastelito, croqueta and bocadito trays for parties and offices." },
        ],
      },
      why: {
        title: "Why Customers Come Back",
        items: [
          { title: "Open early, 7 days",        blurb: "Warm pastelitos and fresh cafecito from 6:00 a.m." },
          { title: "Bilingual service",         blurb: "Comfortable for English and Spanish speakers." },
          { title: "Strict food safety",        blurb: "Health permit up to date. Clean kitchen, fresh ingredients." },
          { title: "Loved by neighbors",        blurb: "Top-rated on Google. Real reviews from real customers." },
        ],
      },
      process: {
        title: "How to Order",
        items: [
          { title: "Stop in or order online",   blurb: "See the case fresh or browse our menu." },
          { title: "Custom cake? Call us",      blurb: "We design to your photo, flavor, and date." },
          { title: "We bake & wrap",            blurb: "Fresh that morning, beautifully boxed." },
          { title: "Pick up or delivery",       blurb: "Come grab it or we deliver around Hialeah." },
        ],
      },
      testimonials: {
        title: "What Customers Say",
        items: [
          { name: "Mayra V.",     role: "Regular customer, Hialeah",          quote: "The pastelitos taste exactly like the ones my grandmother baked in Camagüey. I got teary the first time." },
          { name: "Daniel M.",     role: "Quinceañera dad, Miami Lakes",      quote: "The cake was a masterpiece. People asked where it was from all night long." },
          { name: "Karen L.",      role: "Office manager, Doral",             quote: "We order their tray on Tuesdays for the team. Gone in 30 minutes every time." },
        ],
      },
      faq: {
        title: "Frequently Asked Questions",
        items: [
          { q: "What time are the pastelitos fresh?", a: "Fresh batches come out starting at 6:00 a.m. and through the morning. Best selection from 6:00 a.m. to noon." },
          { q: "How much do custom cakes cost?",      a: "Birthday cakes from $40. Tiered cakes from $150. Quinceañera and wedding cakes quoted on design." },
          { q: "How far in advance for cakes?",       a: "Custom cakes 5–7 days ahead. Wedding and quinceañera cakes 3–4 weeks ahead." },
          { q: "Do you cater offices and events?",    a: "Yes — pastelito and croqueta trays, coffee setup, and breakfast spreads. Delivery available." },
        ],
      },
      contact: {
        title: "Order or Stop By", blurb: "Order a custom cake, ask about catering, or just come say hi. We're here daily.",
        name: "Your name", phone: "Phone", service: "What can we make?", message: "Tell us about your order",
        submit: "Send Request", success: "Thank you — we'll be in touch shortly.",
        pick: "— Pick an option —",
        services: ["Custom cake", "Catering / trays", "Pre-order pastelitos", "Wedding cake", "Other"],
      },
      footer: { tagline: "Fresh-baked memories every single morning.", hours: "Mon–Sun · 6:00 a.m.–8:00 p.m.", rights: "All rights reserved.", hoursLabel: "Hours" },
    },
    es: {
      nav: { services: "Menú", why: "Por Qué", process: "Pedir", testimonials: "Reseñas", faq: "FAQ", contact: "Visite", call: "Llame" },
      hero: {
        eyebrow: "Panadería familiar desde 1995",
        title1: "Alegría Recién Horneada,",
        title2: "Cada Mañana de Nuestro Horno",
        subtitle: "Pastelitos, cakes, pan cubano fresco, cafecito. Recetas familiares, servicio bilingüe, bienvenida cálida.",
        cta1: "Pida su Cake", cta2: "Llame Ahora",
        badges: ["Horneado Diario", "Recetas Familiares", "Bilingüe EN/ES", "Cakes Personalizados"],
        ratingTitle: "4.9 / 5", ratingSubtitle: "900+ reseñas de 5 estrellas",
        trustTitle: "Horneado Diario", trustSubtitle: "Desde cero cada mañana",
      },
      services: {
        title: "Lo Que Horneamos", blurb: "Recetas de la casa. Hechas a mano, todos los días.",
        items: [
          { title: "Cakes Personalizados", blurb: "Quince años, boda, cumpleaños, baby shower. Tres leches, chocolate, cake cubano con guayaba y merengue. Hermosos y deliciosos." },
          { title: "Pastelitos y Pan Cubano", blurb: "Pan cubano, pastelitos de guayaba y queso, croquetas, empanadas, cangrejitos — frescos cada mañana." },
          { title: "Café y Bandejas",        blurb: "Cafecito, colada, café con leche y bandejas de pastelitos, croquetas y bocaditos para fiestas y oficinas." },
        ],
      },
      why: {
        title: "Por Qué Regresan",
        items: [
          { title: "Abierto temprano, 7 días",    blurb: "Pastelitos calientitos y cafecito fresco desde las 6:00 a. m." },
          { title: "Servicio bilingüe",           blurb: "Cómodo para clientes en inglés y español." },
          { title: "Estricta higiene",            blurb: "Permiso sanitario al día. Cocina limpia, ingredientes frescos." },
          { title: "Querido por los vecinos",     blurb: "Mejor calificado en Google. Reseñas reales." },
        ],
      },
      process: {
        title: "Cómo Pedir",
        items: [
          { title: "Venga o pida en línea",    blurb: "Vea la vitrina fresca o explore el menú." },
          { title: "¿Cake personalizado?",     blurb: "Lo diseñamos según su foto, sabor y fecha." },
          { title: "Horneamos y empacamos",    blurb: "Fresco esa mañana, hermosamente empacado." },
          { title: "Recoja o entrega",         blurb: "Venga por él o se lo llevamos en Hialeah y alrededores." },
        ],
      },
      testimonials: {
        title: "Lo Que Dicen Los Clientes",
        items: [
          { name: "Mayra V.",      role: "Clienta fiel en Hialeah",           quote: "Los pastelitos saben igualitos a los que hacía mi abuela en Camagüey. La primera vez se me salieron las lágrimas." },
          { name: "Daniel M.",     role: "Papá de quinceañera en Miami Lakes", quote: "El cake fue una obra de arte. Toda la noche preguntaron de dónde era." },
          { name: "Karen L.",      role: "Gerente de oficina en Doral",       quote: "Pedimos la bandeja los martes para el equipo. Se acaba en 30 minutos siempre." },
        ],
      },
      faq: {
        title: "Preguntas Frecuentes",
        items: [
          { q: "¿A qué hora salen los pastelitos frescos?", a: "Las hornadas frescas salen desde las 6:00 a. m. durante toda la mañana. La mejor selección es entre las 6:00 a. m. y el mediodía." },
          { q: "¿Cuánto cuesta un cake personalizado?", a: "Cakes de cumpleaños desde $40. De pisos desde $150. Quince años y boda según diseño." },
          { q: "¿Con cuánta anticipación pedir?",        a: "Cakes personalizados 5–7 días antes. Boda y quince años 3–4 semanas antes." },
          { q: "¿Hacen bandejas para oficinas y eventos?", a: "Sí — bandejas de pastelitos y croquetas, servicio de café y desayunos. Entrega disponible." },
        ],
      },
      contact: {
        title: "Pida o Visítenos", blurb: "Pida un cake personalizado, pregunte por bandejas o solo venga a saludar.",
        name: "Su nombre", phone: "Teléfono", service: "¿Qué le preparamos?", message: "Cuéntenos sobre su pedido",
        submit: "Enviar Solicitud", success: "Gracias — nos pondremos en contacto pronto.",
        pick: "— Elija una opción —",
        services: ["Cake personalizado", "Bandejas para fiestas", "Encargo de pastelitos", "Cake de boda", "Otro"],
      },
      footer: { tagline: "Recuerdos recién horneados cada mañana.", hours: "Lun a dom · 6:00 a. m. – 8:00 p. m.", rights: "Todos los derechos reservados.", hoursLabel: "Horario" },
    },
  },
  category: "food",
  facts: {
    stats: [
      { value: "30+", labelEn: "Years baking", labelEs: "Años horneando" },
      { value: "Daily", valueEs: "Diario", labelEn: "Pastelitos fresh", labelEs: "Pastelitos frescos" },
      { value: "4.9★", labelEn: "Google rating", labelEs: "Calificación Google" },
      { value: "100s", valueEs: "Cientos", labelEn: "Quinceañera cakes/yr", labelEs: "Cakes de quince años al año" },
    ],
    areasEn: ["Hialeah", "Hialeah Gardens", "Miami Lakes", "Miami Springs", "Palm Springs North", "Medley", "Virginia Gardens", "Doral", "Miami Gardens", "Westchester", "Little Havana"],
    areasEs: ["Hialeah", "Hialeah Gardens", "Miami Lakes", "Miami Springs", "Palm Springs North", "Medley", "Virginia Gardens", "Doral", "Miami Gardens", "Westchester", "Little Havana"],
    certsEn: ["Food Permit Up to Date", "Bakers with Food Handler Training", "Reviews on Google", "Recommended by Neighbors", "Family Recipes Since 1995", "Same-day Custom Cakes"],
    certsEs: ["Permiso sanitario al día", "Panaderos con capacitación en manejo de alimentos", "Reseñas en Google", "Recomendados por vecinos", "Recetas familiares desde 1995", "Cakes personalizados el mismo día"],
    guaranteeEn: { title: "Fresh today or it's free", blurb: "Every loaf, cake, and tray is baked the same morning you pick it up. If it's not fresh, it's free. Promise." },
    guaranteeEs: { title: "Fresco hoy o es gratis", blurb: "Cada pan, cake y bandeja se hornea la misma mañana que usted lo recoge. Si no está fresco, es gratis. Palabra." },
  },
  availability: { en: "Open 7 days · Custom orders 24/7", es: "Abierto 7 días · Pedidos especiales 24/7" },
  assistant: {
    name: "Elena",
    en: "Hi! I'm Elena at {business}. Order custom cakes, pastelito trays, or wedding desserts 24/7 — we'll send you photos on WhatsApp before pickup.",
    es: "¡Hola! Soy Elena de {business}. Pida cakes personalizados, bandejas de pastelitos o postres de boda 24/7 — le enviamos fotos por WhatsApp antes de que lo recoja.",
    roleEn: "Order specialist", roleEs: "Especialista de pedidos",
  },
  media: {
    hero: `${assets}/hero.jpg`,
    video: `${assets}/brand-film.mp4`,
    gallery: [`${assets}/gal2.jpg`, `${assets}/gal1.jpg`, `${assets}/gal3.jpg`, `${assets}/action1.jpg`, `${assets}/action2.jpg`, `${assets}/gal4.jpg`],
    teamPortrait: `${assets}/team.jpg`,
  },
  offers: {
    en: [
      { icon: "Clock",       title: "Order 24/7",             blurb: "Custom cake quotes online or by phone any hour." },
      { icon: "Sparkles",    title: "From-scratch daily",     blurb: "No mixes, no shortcuts — true panadería tradition." },
      { icon: "Heart",       title: "Custom designs",         blurb: "Send a photo, we'll match it · approval before bake." },
      { icon: "Banknote",    title: "Bulk discounts",         blurb: "Pastelito trays from $25 · save 15% on 3+ dozen." },
      { icon: "Languages",   title: "Bilingual EN/ES",        blurb: "Bilingual staff and orders." },
      { icon: "Truck",       title: "Delivery available",     blurb: "We deliver around Hialeah and nearby cities — fee from $10." },
    ],
    es: [
      { icon: "Clock",       title: "Pida 24/7",               blurb: "Cotizaciones de cakes a cualquier hora." },
      { icon: "Sparkles",    title: "Hecho a mano cada día",   blurb: "Sin mezclas, sin atajos — auténtica tradición panadera." },
      { icon: "Heart",       title: "Diseños personalizados",  blurb: "Envíenos una foto y la replicamos · aprobación antes de hornear." },
      { icon: "Banknote",    title: "Descuento por volumen",   blurb: "Bandejas de pastelitos desde $25 · 15% en 3+ docenas." },
      { icon: "Languages",   title: "Bilingüe EN/ES",          blurb: "Personal y pedidos bilingües." },
      { icon: "Truck",       title: "Entrega disponible",      blurb: "Entregamos en Hialeah y ciudades cercanas — desde $10." },
    ],
  },
  galleryCaptions: {
    en: ["Custom wedding cake", "Pan dulce, fresh from the oven", "Today's pastry case"],
    es: ["Cake de boda personalizado", "Pan dulce recién horneado", "Vitrina de repostería del día"],
  },
};

export default bakery;
