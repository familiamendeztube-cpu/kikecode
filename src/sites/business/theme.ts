import type { CSSProperties } from "react";
import type { BrandPalette } from "@/templates/types";
import { contrast, mix, readable, readablePalette } from "./ui";

/* The shared site's grounds, after the Ridgecap design: warm paper for light
   sections, the brand's own near-black (heroFrom) for the dark bands. */
export const PAPER = "#F2EEE7";
export const PAPER_2 = "#E7E1D6";
export const INK = "#161B20";
const WHITE = "#ffffff";

/** A fill and the text color that reads on it. */
type Fill = { bg: string; ink: string };

/**
 * The button color on the light grounds. The design's look is a bright brand
 * color with dark text (an orange button, ink letters); a brand color too dark
 * for ink takes white text instead, darkened just as far as white needs.
 */
function paperButton(primary: string, primaryForWhite: string): Fill {
  if (contrast(primary, INK) >= 4.5) return { bg: primary, ink: INK };
  return { bg: primaryForWhite, ink: WHITE };
}

/**
 * The site's design tokens as CSS custom properties, from the brand palette.
 * Every pairing the stylesheet draws reads at WCAG AA (theme.test.ts):
 *   --accent / --accent-ink       buttons and the top bar on the light grounds
 *   --accent-text                 the brand color as text on paper (kickers, links, hovers)
 *   --slate                       the dark bands; paper text reads at 7:1 or better on it
 *   --s-accent / --s-accent-ink   buttons on the dark bands
 *   --s-accent-text               the brand color as text on the dark bands (the hero's highlight)
 */
export function siteTheme(palette: BrandPalette): CSSProperties {
  const p = readablePalette(palette);
  // heroFrom is near-black on every template; one an operator set light is darkened until paper reads on it.
  const slate = readable(palette.heroFrom, ["#000000"], PAPER, 7);
  const slate2 = mix(slate, WHITE, 0.06);
  const button = paperButton(palette.primary, p.primary);
  // Moved toward white until ink text reads on it, so it stays the brand's hue.
  const slateButton = readable(p.accent, [WHITE], INK, 4.5);
  return {
    "--paper": PAPER,
    "--paper-2": PAPER_2,
    "--ink": INK,
    "--slate": slate,
    "--slate-2": slate2,
    "--slate-3": mix(slate, WHITE, 0.16),
    "--accent": button.bg,
    "--accent-ink": button.ink,
    "--accent-text": readable(palette.primary, [p.primaryDark, "#000000"], PAPER_2, 4.5),
    "--s-accent": slateButton,
    "--s-accent-ink": INK,
    "--s-accent-text": readable(p.accent, [WHITE], slate2, 4.5),
  } as CSSProperties;
}
