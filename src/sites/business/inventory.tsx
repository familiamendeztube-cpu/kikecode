import { useState } from "react";
import { Phone, Check, ArrowRight, MessageCircle, Calendar, CalendarCheck, Gauge, Fuel, Cog, Compass, Car, ChevronLeft, ChevronRight, Banknote, Search } from "lucide-react";
import type { BrandConfig, BrandPalette, Lang, TemplateInventory, InventoryVehicle } from "@/templates/types";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { whatsappLink, WhatsAppButton } from "@/sites/shared/whatsapp";
import { pick } from "@/lib/i18n";
import { SecHead, type SiteProps } from "./ui";

/* ---------------------------------------------------------------- */
/* Dealership inventory — grid + "look inside" detail dialog          */
/* ---------------------------------------------------------------- */
function bodyLabel(b: InventoryVehicle["bodyStyle"], lang: Lang): string {
  const map = {
    SUV: { en: "SUV", es: "SUV" },
    Pickup: { en: "Pickup", es: "Pick-up" },
    Sedan: { en: "Sedan", es: "Sedán" },
  } as const;
  return map[b][lang];
}

export function InventorySection({ inv, lang, p, brand }: {
  inv: TemplateInventory; lang: Lang; p: BrandPalette; brand: BrandConfig;
}) {
  const [filter, setFilter] = useState<"all" | InventoryVehicle["bodyStyle"]>("all");
  const [selected, setSelected] = useState<InventoryVehicle | null>(null);
  const [imgIndex, setImgIndex] = useState(0);

  const bodyTypes = Array.from(new Set(inv.vehicles.map((v) => v.bodyStyle)));
  const chips: ("all" | InventoryVehicle["bodyStyle"])[] = ["all", ...bodyTypes];
  const vehicles = filter === "all" ? inv.vehicles : inv.vehicles.filter((v) => v.bodyStyle === filter);

  const L = {
    eyebrow: pick(lang, "Our inventory", "Nuestro inventario"),
    all: pick(lang, "All", "Todos"),
    view: pick(lang, "View details", "Ver detalles"),
    lookInside: pick(lang, "Inside", "Interior"),
    year: pick(lang, "Year", "Año"),
    mileage: pick(lang, "Mileage", "Kilometraje"),
    transmission: pick(lang, "Transmission", "Transmisión"),
    fuel: pick(lang, "Fuel", "Combustible"),
    drivetrain: pick(lang, "Drivetrain", "Tracción"),
    body: pick(lang, "Type", "Tipo"),
    highlights: pick(lang, "Highlights", "Características"),
    whatsapp: pick(lang, "WhatsApp us", "Consultar por WhatsApp"),
    call: pick(lang, "Call now", "Llamar"),
    available: pick(lang, "Available", "Disponible"),
    finance: pick(lang, "Request financing", "Solicitar financiamiento"),
    visit: pick(lang, "Schedule a visit", "Agendar una visita"),
    realPhotos: pick(lang, "Real photos of this vehicle", "Fotos reales de este vehículo"),
    photoOf: pick(lang, "Photo", "Foto"),
    prev: pick(lang, "Previous photo", "Foto anterior"),
    next: pick(lang, "Next photo", "Foto siguiente"),
  };

  function openVehicle(v: InventoryVehicle) { setSelected(v); setImgIndex(0); }
  function vehLabel(v: InventoryVehicle) {
    const yr = v.year ? ` ${v.year}` : "";
    return `${v.name}${yr}`;
  }
  function waLink(v: InventoryVehicle) {
    const msg = pick(lang,
      `Hi! I'm interested in the ${vehLabel(v)} I saw on your website.`,
      `¡Hola! Me interesa el ${vehLabel(v)} que vi en su sitio web.`);
    return whatsappLink(brand, msg);
  }
  function waFinance(v: InventoryVehicle) {
    const msg = pick(lang,
      `Hi! I'd like financing information for the ${vehLabel(v)}.`,
      `¡Hola! Quisiera información de financiamiento para el ${vehLabel(v)}.`);
    return whatsappLink(brand, msg);
  }
  function waVisit(v: InventoryVehicle) {
    const msg = pick(lang,
      `Hi! I'd like to schedule a visit to see the ${vehLabel(v)} in person.`,
      `¡Hola! Quisiera agendar una visita para ver el ${vehLabel(v)} en persona.`);
    return whatsappLink(brand, msg);
  }
  function stepImg(dir: 1 | -1) {
    if (!selected) return;
    const n = selected.images.length;
    setImgIndex((i) => (i + dir + n) % n);
  }

  const specs = selected ? [
    ...(selected.year ? [{ Icon: Calendar, label: L.year, value: String(selected.year) }] : []),
    ...(selected.mileage ? [{ Icon: Gauge, label: L.mileage, value: selected.mileage }] : []),
    ...(selected.transmission ? [{ Icon: Cog, label: L.transmission, value: selected.transmission[lang] }] : []),
    ...(selected.fuel ? [{ Icon: Fuel, label: L.fuel, value: selected.fuel[lang] }] : []),
    ...(selected.drivetrain ? [{ Icon: Compass, label: L.drivetrain, value: selected.drivetrain[lang] }] : []),
    { Icon: Car, label: L.body, value: bodyLabel(selected.bodyStyle, lang) },
  ] : [];

  return (
    <section id="inventory" className="pad dk notch">
      <div className="wrap">
        <SecHead kicker={L.eyebrow} title={inv.title[lang]} lede={inv.blurb[lang]} />
        {chips.length > 2 && (
          <div className="tabs veh-filter" role="group" aria-label={L.body} data-reveal="">
            {chips.map((c) => (
              <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)}>
                {c === "all" ? L.all : bodyLabel(c, lang)}
              </button>
            ))}
          </div>
        )}
        <div className="veh-grid">
          {vehicles.map((v) => {
            const cells = [v.mileage, v.transmission?.[lang], v.fuel?.[lang], v.drivetrain?.[lang]].filter(Boolean).slice(0, 3);
            return (
              <button key={v.id} type="button" className="veh" onClick={() => openVehicle(v)}>
                <span className="ph">
                  <img src={v.images[0]} alt="" loading="lazy" />
                  <span className="badge mono">{v.year ? `${v.year} · ` : ""}{bodyLabel(v.bodyStyle, lang)}</span>
                  <span className="status mono">{v.status?.[lang] ?? L.available}</span>
                </span>
                <span className="disp h3 veh-name">{v.name}</span>
                <span className="veh-price"><b>{v.price}</b>{v.priceUsd && <span className="muted">{v.priceUsd}</span>}</span>
                {cells.length > 0 && <span className="veh-specs mono muted">{cells.join(" · ")}</span>}
                <span className="link">{L.view} <ArrowRight /></span>
              </button>
            );
          })}
        </div>
      </div>

      <Dialog open={!!selected} onOpenChange={(o) => { if (!o) setSelected(null); }}>
        <DialogContent className="max-w-4xl p-0 gap-0 overflow-hidden bg-white text-slate-900">
          {selected && (
            <div className="grid md:grid-cols-2">
              <div className="bg-slate-100">
                <div className="relative aspect-[4/3] bg-slate-200 overflow-hidden">
                  <img src={selected.images[imgIndex]} alt={`${selected.name} — ${L.photoOf} ${imgIndex + 1}`} className="w-full h-full object-cover" />
                  {selected.images.length > 1 && (
                    <>
                      <span className="absolute top-3 right-3 text-[11px] font-bold text-white px-2.5 py-1 rounded-full bg-black/55 backdrop-blur ring-1 ring-white/15">{imgIndex + 1} / {selected.images.length}</span>
                      <button
                        type="button" onClick={() => stepImg(-1)} aria-label={L.prev}
                        className="absolute left-2 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-black/45 hover:bg-black/65 text-white backdrop-blur transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                      ><ChevronLeft className="w-5 h-5" /></button>
                      <button
                        type="button" onClick={() => stepImg(1)} aria-label={L.next}
                        className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-black/45 hover:bg-black/65 text-white backdrop-blur transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                      ><ChevronRight className="w-5 h-5" /></button>
                      <span className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[10px] font-medium text-white/90 px-2.5 py-1 rounded-full bg-black/45 backdrop-blur">{L.realPhotos}</span>
                    </>
                  )}
                </div>
                {selected.images.length > 1 && (
                  <div className="flex gap-2 p-3 overflow-x-auto [mask-image:linear-gradient(to_right,transparent,black_12px,black_calc(100%-12px),transparent)]">
                    {selected.images.map((src, i) => (
                      <button
                        key={src}
                        onClick={() => setImgIndex(i)}
                        className="relative h-14 w-20 shrink-0 rounded-md overflow-hidden"
                        style={{ outline: i === imgIndex ? `2px solid ${p.primary}` : "2px solid transparent", outlineOffset: "-2px" }}
                      >
                        <img src={src} alt={`${selected.name} — ${i + 1}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="p-6 flex flex-col">
                <DialogTitle className="text-2xl font-extrabold tracking-tight pr-8">{selected.name}</DialogTitle>
                <DialogDescription className="sr-only">{selected.name}{selected.year ? ` ${selected.year}` : ""}</DialogDescription>
                <div className="flex items-baseline gap-2 mt-1 mb-5">
                  <span className="text-2xl font-extrabold" style={{ color: p.primary }}>{selected.price}</span>
                  {selected.priceUsd && <span className="text-sm text-slate-400">{selected.priceUsd}</span>}
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-3 mb-5">
                  {specs.map((s) => (
                    <div key={s.label} className="flex items-center gap-2">
                      <s.Icon className="w-4 h-4 text-slate-400 shrink-0" />
                      <div className="min-w-0">
                        <div className="text-[11px] uppercase tracking-wider text-slate-400">{s.label}</div>
                        <div className="font-semibold text-slate-800 truncate">{s.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
                {selected.highlights[lang].length > 0 && (
                  <div className="mb-6">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">{L.highlights}</div>
                    <ul className="space-y-1.5">
                      {selected.highlights[lang].map((h) => (
                        <li key={h} className="flex items-start gap-2 text-sm text-slate-700">
                          <Check className="w-4 h-4 mt-0.5 shrink-0" style={{ color: p.primary }} />{h}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="mt-auto space-y-2.5">
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <WhatsAppButton href={waLink(selected)} className="flex-1 inline-flex items-center justify-center gap-2 font-bold px-5 py-3 rounded-xl text-white transition-opacity hover:opacity-90">
                      <MessageCircle className="w-4 h-4" /> {L.whatsapp}
                    </WhatsAppButton>
                    <a href={brand.phoneHref} className="flex-1 inline-flex items-center justify-center gap-2 font-bold px-5 py-3 rounded-xl text-white transition-opacity hover:opacity-90" style={{ backgroundColor: p.primary }}>
                      <Phone className="w-4 h-4" /> {L.call} {brand.phone}
                    </a>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <a href={waFinance(selected)} target="_blank" rel="noopener noreferrer" className="flex-1 inline-flex items-center justify-center gap-2 font-semibold text-sm px-4 py-2.5 rounded-xl border-2 transition-colors hover:bg-slate-50" style={{ borderColor: p.primary, color: p.primary }}>
                      <Banknote className="w-4 h-4" /> {L.finance}
                    </a>
                    <a href={waVisit(selected)} target="_blank" rel="noopener noreferrer" className="flex-1 inline-flex items-center justify-center gap-2 font-semibold text-sm px-4 py-2.5 rounded-xl border-2 transition-colors hover:bg-slate-50" style={{ borderColor: p.primary, color: p.primary }}>
                      <CalendarCheck className="w-4 h-4" /> {L.visit}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

/* FINANCING / PERSONAL SOURCING — dealership only */
export function FinancingBand({ template, brand, lang }: SiteProps) {
  if (!template.inventory) return null;
  const cards = [
    {
      Icon: Banknote,
      title: pick(lang, "Financing available", "Financiamiento disponible"),
      text: pick(lang,
        "Options to fit your budget, with friendly guidance at every step.",
        "Opciones a su presupuesto, con asesoría amable en cada paso."),
      cta: pick(lang, "Ask about financing", "Consultar financiamiento"),
      msg: pick(lang, "Hi! I'd like to know about your financing options.", "¡Hola! Quisiera conocer sus opciones de financiamiento."),
    },
    {
      Icon: Search,
      title: pick(lang, "We find your car for you", "Le buscamos el carro"),
      text: pick(lang,
        "Don't see it on the lot? Tell us the make, model and budget and we'll look for it.",
        "¿No lo ve en el lote? Díganos marca, modelo y presupuesto y se lo buscamos."),
      cta: pick(lang, "Tell us what you want", "Díganos qué busca"),
      msg: pick(lang, "Hi! I'm looking for a specific vehicle. Can you help me find it?", "¡Hola! Estoy buscando un vehículo en específico. ¿Me ayudan a encontrarlo?"),
    },
  ];
  return (
    <section id="financing" className="pad dk">
      <div className="wrap">
        <SecHead kicker={pick(lang, "Financing & personal search", "Financiamiento y búsqueda")} title={pick(lang, "We make it easy to drive away happy", "Le hacemos fácil estrenar vehículo")} />
        <div className="cards" style={{ ["--n" as never]: 2 }}>
          {cards.map(({ Icon, title, text, cta, msg }, i) => (
            <div key={title} className="card" data-reveal={String(i + 1)}>
              <span className="ico"><Icon aria-hidden="true" /></span>
              <h3 className="disp">{title}</h3>
              <p>{text}</p>
              <WhatsAppButton href={whatsappLink(brand, msg)} className="btn wa"><MessageCircle /> {cta}</WhatsAppButton>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* FLOATING WHATSAPP — dealership only, desktop (mobile uses the call bar) */
export function FloatingWhatsApp({ template, brand, lang }: SiteProps) {
  if (!template.inventory) return null;
  return (
    <WhatsAppButton
      href={whatsappLink(brand, pick(lang, `Hi! I'm interested in a vehicle from ${brand.name}.`, `¡Hola! Me interesa un vehículo de ${brand.name}.`))}
      aria-label="WhatsApp"
      className="btn wa float-wa"
    >
      <MessageCircle /> WhatsApp
    </WhatsAppButton>
  );
}
