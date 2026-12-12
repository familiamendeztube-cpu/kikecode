import { createContext, useEffect, useState, type ReactNode } from "react";
import { ImageOff } from "lucide-react";
import type { BusinessTemplate, BrandConfig, BrandPalette, Lang, LocalizedContent } from "@/templates/types";
import { EditableText } from "@/editor/editable";
import type { EditPath } from "@/editor/edit-path";
import { pick } from "@/lib/i18n";

/** The shared site's root element (.bz): dialogs portal into it, so they take its design tokens. */
export const SiteRoot = createContext<HTMLElement | null>(null);

/** What every section of the business site renders from. */
export type SiteProps = {
  template: BusinessTemplate;
  brand: BrandConfig;
  p: BrandPalette;
  t: LocalizedContent;
  lang: Lang;
  /** The preview link's token, on a draft's preview page only. */
  draftToken?: string | null;
};

/* Photo with an elegant, brand-tinted "Original photo pending" placeholder when
   the source is missing or fails to load. The placeholder reuses the SAME
   className as the image so it fills its container identically (object-cover
   surfaces, absolute hero fills, etc.). Honest by design: a real named business
   with no photo yet shows this instead of a stock substitute. */
export function SiteImage({ src, alt, className, palette, lang, loading = "lazy", position, imgRef, crossOrigin, dataOn }: {
  src: string | undefined;
  alt: string;
  className: string;
  palette: BrandPalette;
  lang: Lang;
  loading?: "eager" | "lazy";
  /** CSS object-position: where the subject sits, for narrow crops. */
  position?: string;
  imgRef?: (el: HTMLImageElement | null) => void;
  /** "anonymous" for a photo WebGL reads (its host must send CORS headers). */
  crossOrigin?: "anonymous";
  /** Marks the photo the site is showing, where several share one frame. */
  dataOn?: boolean;
}) {
  const [failed, setFailed] = useState(!src);
  useEffect(() => { setFailed(!src); }, [src]);
  if (failed || !src) {
    return (
      <div
        className={`${className} ph-fill grid place-items-center text-center`}
        style={{ background: `linear-gradient(135deg, ${palette.heroFrom}, ${palette.heroTo})` }}
        aria-label={alt}
        data-on={dataOn ? "" : undefined}
      >
        <div className="text-white/90 px-4">
          <ImageOff className="w-8 h-8 mx-auto mb-2 opacity-80" />
          <div className="text-xs font-semibold tracking-wide">
            {pick(lang, "Original photo pending", "Imagen original pendiente")}
          </div>
        </div>
      </div>
    );
  }
  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      className={className}
      style={position ? { objectPosition: position } : undefined}
      loading={loading}
      crossOrigin={crossOrigin}
      data-on={dataOn ? "" : undefined}
      onError={() => setFailed(true)}
    />
  );
}

/** Press feedback for every button and button-like link: a small scale on press. */
export const PRESS = "active:scale-[0.97] transition-[opacity,background-color,translate,scale]";

/** Text a staff member can edit in place when it has a path; plain text otherwise. */
export function Text({ path, value, as = "span", className, multiline }: { path?: EditPath; value: string; as?: "span" | "p" | "div"; className?: string; multiline?: boolean }) {
  if (path) return <EditableText as={as} path={path} value={value} className={className} multiline={multiline} />;
  const As = as;
  return <As className={className}>{value}</As>;
}

/**
 * A section's opening: a numbered mono kicker (the page counts them in order,
 * site.css), the display heading, and a lede on the right.
 */
export function SecHead({ kicker, title, lede, note, kickerPath, titlePath, ledePath }: {
  kicker: string;
  title: string;
  lede?: string;
  /** Under the heading: the Sample tag, usually. */
  note?: ReactNode;
  kickerPath?: EditPath;
  titlePath?: EditPath;
  ledePath?: EditPath;
}) {
  return (
    <div className="sec-head">
      <div data-reveal="">
        <div className="kicker mono"><Text path={kickerPath} value={kicker} /></div>
        <h2 className="disp h2"><Text path={titlePath} value={title} /></h2>
        {note}
      </div>
      {lede && (
        <div className="sec-lede" data-reveal="2">
          <Text as="p" path={ledePath} value={lede} className="lede" multiline />
        </div>
      )}
    </div>
  );
}

const HEX = /^#[0-9a-f]{6}$/i;

/** WCAG relative luminance of a #rrggbb color. */
function luminance(hex: string): number {
  const n = parseInt(hex.slice(1), 16);
  const lin = (c: number) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(n >> 16) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
}

/** WCAG contrast ratio of two #rrggbb colors (anything else counts as passing). */
export function contrast(a: string, b: string): number {
  if (!HEX.test(a) || !HEX.test(b)) return 21;
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

export const whiteContrast = (hex: string) => contrast(hex, "#ffffff");

/** `a` moved a fraction `t` of the way to `b`, as #rrggbb. */
export function mix(a: string, b: string, t: number): string {
  const [x, y] = [parseInt(a.slice(1), 16), parseInt(b.slice(1), 16)];
  const ch = (s: number) => Math.round(((x >> s) & 255) * (1 - t) + ((y >> s) & 255) * t).toString(16).padStart(2, "0");
  return `#${ch(16)}${ch(8)}${ch(0)}`;
}

/** `color`, walked toward each stop in turn in 5% steps, until it reads at `min` against `bg`.
 *  Walking toward the palette's own darker shade first keeps the hue instead of going muddy. */
export function readable(color: string, stops: string[], bg: string, min: number): string {
  if (!HEX.test(color) || contrast(color, bg) >= min) return color;
  let from = color;
  for (const stop of stops.filter((s) => HEX.test(s))) {
    for (let t = 0.05; t <= 1.001; t += 0.05) {
      const c = mix(from, stop, t);
      if (contrast(c, bg) >= min) return c;
    }
    from = stop;
  }
  return from;
}

/**
 * The brand palette with every color moved only as far as it must to read where
 * it is used (WCAG AA, 4.5:1): the primary carries white text and colors small text
 * on white; the accent colors text on the dark hero. theme.ts builds the site's
 * design tokens from it; saved sites keep their own palette, so this guard at
 * render time covers them too.
 */
export function readablePalette(p: BrandPalette): BrandPalette {
  const primaryDark = readable(p.primaryDark, ["#000000"], "#ffffff", 4.5);
  return {
    ...p,
    primary: readable(p.primary, [primaryDark, "#000000"], "#ffffff", 4.5),
    primaryDark,
    // An accent too dark for the hero (navy, charcoal) lightened toward white only turns gray,
    // so the highlight takes the brand's own color instead, lightened just as far as it must.
    accent: contrast(p.accent, p.heroFrom) >= 4.5 ? p.accent : readable(p.primary, ["#ffffff"], p.heroFrom, 4.5),
  };
}

/**
 * A generic template's reviews and claims are samples written for the demo,
 * until staff confirm them with the business (`contentConfirmed`). A real,
 * named business's own template is its content.
 */
export function isSampleContent(template: BusinessTemplate): boolean {
  return !template.realBusiness && !template.contentConfirmed;
}

/** The visible tag on sample content, so no visitor takes it for a real review or a checked claim.
 *  On the shared site it takes the `sample` class (site.css) for the design's square mono label. */
export function SampleTag({ lang, className = "" }: { lang: Lang; className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-full border border-amber-300 bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-900 ${className}`}>
      {lang === "en" ? "Sample — to confirm with the business" : "Ejemplo — por confirmar con el negocio"}
    </span>
  );
}

/** The Sample tag as the shared site shows it, where the template's content is a sample. */
export function Sample({ template, lang }: { template: BusinessTemplate; lang: Lang }) {
  return isSampleContent(template) ? <div><SampleTag lang={lang} className="sample" /></div> : null;
}
