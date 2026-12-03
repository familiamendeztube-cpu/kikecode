/*
  Clients are in the US (owner decision 2026-12-03); a few real ones are still
  Costa Rican. A number always dials with its country code, so one typed the
  local way still works in tel: and WhatsApp links:
  - 10 digits (or 11 starting with 1) is a US number: "(713) 555-0123", tel:+1…
  - 8 digits (or 11 starting with 506) is a Costa Rican one: "+506 8888-1234".
  Anything else keeps the format staff typed.
*/

type Parsed = { cc: "1" | "506"; national: string };

function parse(raw: string): Parsed | null {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) return { cc: "1", national: digits };
  if (digits.length === 11 && digits.startsWith("1")) return { cc: "1", national: digits.slice(1) };
  if (digits.length === 8) return { cc: "506", national: digits };
  if (digits.length === 11 && digits.startsWith("506")) return { cc: "506", national: digits.slice(3) };
  return null;
}

/** Display text and tel: link for a phone as staff typed it. */
export function formatPhone(raw: string): { phone: string; phoneHref: string } {
  const p = parse(raw);
  if (p?.cc === "1") {
    const n = p.national;
    return { phone: `(${n.slice(0, 3)}) ${n.slice(3, 6)}-${n.slice(6)}`, phoneHref: `tel:+1${n}` };
  }
  if (p) return { phone: `+506 ${p.national.slice(0, 4)}-${p.national.slice(4)}`, phoneHref: `tel:+506${p.national}` };
  const dialable = raw.replace(/[^\d+]/g, "");
  return { phone: raw.trim(), phoneHref: dialable.length >= 3 ? `tel:${dialable}` : "tel:" };
}

/** Digits for a wa.me link, always with the country code. */
export function waDigits(raw: string): string {
  const p = parse(raw);
  return p ? `${p.cc}${p.national}` : raw.replace(/\D/g, "");
}
