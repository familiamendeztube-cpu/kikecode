import { describe, expect, it } from "vitest";
import { TEMPLATES } from "@/templates";
import type { BrandPalette } from "@/templates/types";
import { contrast } from "./ui";
import { INK, PAPER, PAPER_2, siteTheme } from "./theme";

const vars = (palette: BrandPalette) => siteTheme(palette) as Record<string, string>;

describe("the shared site's design tokens", () => {
  it("read at WCAG AA wherever the stylesheet pairs them, on every template", () => {
    const failing = TEMPLATES.flatMap((t) => {
      const v = vars(t.brand.palette);
      const pairs: [string, string, string, number][] = [
        ["button text", v["--accent-ink"]!, v["--accent"]!, 4.5],
        ["brand text on paper", v["--accent-text"]!, PAPER_2, 4.5],
        ["paper text on the dark bands", PAPER, v["--slate"]!, 7],
        ["button text on the dark bands", v["--s-accent-ink"]!, v["--s-accent"]!, 4.5],
        ["brand text on the dark bands", v["--s-accent-text"]!, v["--slate-2"]!, 4.5],
      ];
      return pairs.filter(([, a, b, min]) => contrast(a, b) < min).map(([what, a, b]) => `${t.slug}: ${what} ${a} on ${b}`);
    });
    expect(failing).toEqual([]);
  });

  it("keeps a bright brand color with ink text, the design's look", () => {
    const v = vars({ ...TEMPLATES[0]!.brand.palette, primary: "#FF5B1F" });
    expect(v["--accent"]).toBe("#FF5B1F");
    expect(v["--accent-ink"]).toBe(INK);
  });

  it("darkens a dark band an operator set light until paper text reads on it", () => {
    const v = vars({ ...TEMPLATES[0]!.brand.palette, heroFrom: "#9fb8d6" });
    expect(contrast(PAPER, v["--slate"]!)).toBeGreaterThanOrEqual(7);
  });
});
