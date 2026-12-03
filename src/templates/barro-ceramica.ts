import { Globe, Star, Zap, ThumbsUp, Award, Droplet } from "lucide-react";
import type { BusinessTemplate } from "./types";
import { TEMPLATE_ASSETS } from "@/lib/plw";

/**
 * BARRO — Cerámica Artesanal
 * Fictional bilingual clay studio in Santa Fe, New Mexico, making handmade clay drinkware inspired by
 * the region's micaceous clay and Mexican pottery traditions (inspired by only: not a Native American maker).
 * Uses the custom "oryzo" site variant: a single-product darkroom editorial renderer.
 */
const barroCeramica: BusinessTemplate = {
  slug: "barro-ceramica",
  industry: "Ceramics Studio",
  industryEs: "Estudio de Cerámica",
  websiteType: "Single-Product Editorial Website",
  defaultServicesField: "BARRO No.1 Handmade Terracotta Mug",
  siteVariant: "oryzo",
  brand: {
    name: "BARRO",
    city: "Santa Fe, NM",
    phone: "(505) 555-0131",
    phoneHref: "tel:+15055550131",
    email: "hola@barroceramica.com",
    address: "1925 Agua Fria St, Santa Fe, NM 87505",
    heroIcon: Droplet,
    palette: {
      primary: "#dc5000", primaryDark: "#b84200", accent: "#ffedd7",
      heroFrom: "#100904", heroVia: "#1a0f07", heroTo: "#100904",
      heroGlow1: "rgba(220,80,0,0.50)", heroGlow2: "rgba(255,237,215,0.30)",
      heroIconFrom: "#dc5000", heroIconTo: "#ffedd7",
      contactFrom: "#dc5000", contactTo: "#ffedd7",
    },
  },
  media: {
    hero: `${TEMPLATE_ASSETS}/barro-ceramica/barro_hero.jpg`,
    teamPortrait: `${TEMPLATE_ASSETS}/barro-ceramica/barro_void.jpg`,
    gallery: [
      `${TEMPLATE_ASSETS}/barro-ceramica/barro_stack.jpg`,
      `${TEMPLATE_ASSETS}/barro-ceramica/barro_camp.jpg`,
      `${TEMPLATE_ASSETS}/barro-ceramica/barro_orange.jpg`,
    ],
  },
  serviceIcons: [Droplet, Star, Globe],
  whyIcons: [Star, Zap, ThumbsUp, Award],
  content: {
    en: {
      nav: { services: "The Mug", why: "Craft", process: "Process", testimonials: "Journal", faq: "FAQ", contact: "Order", call: "Call" },
      hero: {
        eyebrow: "Handmade in Santa Fe, New Mexico",
        title1: "BARRO",
        title2: "No.1",
        subtitle: "The only mug you will ever need. Crafted from raw terracotta, fired for eternity.",
        cta1: "SCROLL TO CONTINUE", cta2: "ORDER NOW",
        badges: ["Handmade", "Terracotta", "New Mexico"],
        ratingTitle: "5.0", ratingSubtitle: "A lifetime object",
        trustTitle: "Eternity", trustSubtitle: "In your hands",
      },
      services: {
        title: "The Object", blurb: "A return to raw earth.",
        items: [
          { title: "Raw Terracotta", blurb: "Unglazed exterior for tactile warmth." },
          { title: "Perfect Weight", blurb: "Balanced to sit heavy in the hand." },
          { title: "Fired at 2,000°F", blurb: "Durable enough for campfire coffee or quiet mornings." },
        ],
      },
      why: {
        title: "Craft",
        items: [
          { title: "One Design", blurb: "We make one thing, and we make it perfectly." },
          { title: "New Mexico Clay", blurb: "Inspired by the micaceous clay and Mexican pottery of the Southwest." },
          { title: "Hand-thrown", blurb: "Every piece bears the mark of the maker." },
          { title: "Sustainable", blurb: "Earth returning to earth." },
        ],
      },
      process: {
        title: "Process",
        items: [
          { title: "Wedge", blurb: "Preparing the clay." },
          { title: "Throw", blurb: "Shaping on the wheel." },
          { title: "Fire", blurb: "Forged in the kiln." },
          { title: "Rest", blurb: "Ready for your coffee." },
        ],
      },
      testimonials: {
        title: "Journal",
        items: [
          { name: "Julián S.", role: "Coffee Roaster, Albuquerque", quote: "It holds heat unlike any other cup. It feels alive." },
          { name: "Elena M.", role: "Architect, Taos", quote: "The texture is incredible. It grounds my morning routine." },
          { name: "Marcus T.", role: "Chef, Santa Fe", quote: "A humble masterpiece of functional design." },
        ],
      },
      faq: {
        title: "Details",
        items: [
          { q: "Is it dishwasher safe?", a: "Yes, though we recommend hand washing to preserve the tactile finish over decades." },
          { q: "How long does shipping take?", a: "Each batch is made to order. Expect 2-3 weeks for delivery." },
          { q: "Does the outside stain?", a: "The raw terracotta will develop a beautiful patina over time from your hands and coffee." },
          { q: "Do you make plates?", a: "No. Only the No.1 mug." },
        ],
      },
      contact: {
        title: "RESERVE YOURS", blurb: "Join the waitlist for the next kiln firing.",
        name: "Name", phone: "Phone", service: "Quantity", message: "Notes (Optional)",
        submit: "JOIN WAITLIST", success: "You are on the list. We will reach out soon.",
        pick: "Select quantity",
        services: ["One (1) Mug", "Pair (2) Mugs", "Set of Four (4)"],
      },
      footer: { tagline: "Cerámica Artesanal.", hours: "Mon–Fri · Workshop Hours", rights: "All rights reserved.", hoursLabel: "Workshop" },
    },
    es: {
      nav: { services: "La Taza", why: "Artesanía", process: "Proceso", testimonials: "Diario", faq: "Preguntas", contact: "Pedir", call: "Llamar" },
      hero: {
        eyebrow: "Hecho a mano en Santa Fe, Nuevo México",
        title1: "BARRO",
        title2: "No.1",
        subtitle: "La única taza que va a necesitar. Hecha con terracota cruda, horneada para la eternidad.",
        cta1: "DESLICE PARA CONTINUAR", cta2: "PEDIR AHORA",
        badges: ["Hecho a mano", "Terracota", "Nuevo México"],
        ratingTitle: "5.0", ratingSubtitle: "Un objeto para toda la vida",
        trustTitle: "Eternidad", trustSubtitle: "En sus manos",
      },
      services: {
        title: "El Objeto", blurb: "Un retorno a la tierra cruda.",
        items: [
          { title: "Terracota Cruda", blurb: "Exterior sin esmalte para una calidez táctil." },
          { title: "Peso Perfecto", blurb: "Equilibrada para sentirse pesada en la mano." },
          { title: "Horneada a 2,000°F", blurb: "Suficientemente resistente para un café junto a la fogata o mañanas tranquilas." },
        ],
      },
      why: {
        title: "Artesanía",
        items: [
          { title: "Un Diseño", blurb: "Hacemos una sola cosa, y la hacemos perfecta." },
          { title: "Barro de Nuevo México", blurb: "Inspirada en el barro micáceo y la alfarería mexicana del suroeste." },
          { title: "Torneada a Mano", blurb: "Cada pieza lleva la marca de quien la hizo." },
          { title: "Sostenible", blurb: "Tierra que vuelve a la tierra." },
        ],
      },
      process: {
        title: "Proceso",
        items: [
          { title: "Amasar", blurb: "Preparando el barro." },
          { title: "Tornear", blurb: "Dando forma en el torno." },
          { title: "Hornear", blurb: "Forjada en el horno." },
          { title: "Reposar", blurb: "Lista para su café." },
        ],
      },
      testimonials: {
        title: "Diario",
        items: [
          { name: "Julián S.", role: "Tostador de Café, Albuquerque", quote: "Mantiene el calor como ninguna otra taza. Se siente viva." },
          { name: "Elena M.", role: "Arquitecta, Taos", quote: "La textura es increíble. Le da raíz a mi rutina de la mañana." },
          { name: "Marcus T.", role: "Chef, Santa Fe", quote: "Una obra maestra humilde de diseño funcional." },
        ],
      },
      faq: {
        title: "Detalles",
        items: [
          { q: "¿Se puede lavar en el lavavajillas?", a: "Sí, aunque recomendamos lavarla a mano para conservar el acabado táctil por décadas." },
          { q: "¿Cuánto tarda el envío?", a: "Cada lote se hace por encargo. Espere de 2 a 3 semanas para la entrega." },
          { q: "¿Se mancha el exterior?", a: "La terracota cruda desarrollará una hermosa pátina con el tiempo por el contacto con sus manos y el café." },
          { q: "¿Hacen platos?", a: "No. Solo la taza No.1." },
        ],
      },
      contact: {
        title: "RESERVE LA SUYA", blurb: "Únase a la lista de espera para la próxima quema en el horno.",
        name: "Nombre", phone: "Teléfono", service: "Cantidad", message: "Notas (Opcional)",
        submit: "UNIRSE A LA LISTA", success: "Ya está en la lista. Le contactaremos pronto.",
        pick: "Seleccione la cantidad",
        services: ["Una (1) Taza", "Par (2) Tazas", "Juego de Cuatro (4)"],
      },
      footer: { tagline: "Cerámica Artesanal.", hours: "Lun a vie · Horario del taller", rights: "Todos los derechos reservados.", hoursLabel: "Taller" },
    },
  },
};

export default barroCeramica;
