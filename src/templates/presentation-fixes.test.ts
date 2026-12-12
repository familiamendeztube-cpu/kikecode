import { describe, expect, it } from "vitest";
import { applyConfirmedAreas } from "./presentation-fixes";
import handyman from "./handyman";

const AGUILAR_ID = "32ec73ed-e6af-47db-823d-70490c8956c1";

describe("applyConfirmedAreas", () => {
  it("replaces the handyman template's Houston suburbs with the confirmed Orange County cities", () => {
    const fixed = applyConfirmedAreas(handyman, AGUILAR_ID);
    expect(fixed.facts?.areasEn).toEqual([
      "Westminster", "Santa Ana", "Garden Grove", "Huntington Beach",
      "Fountain Valley", "Anaheim", "Costa Mesa", "Stanton",
    ]);
    expect(fixed.facts?.areasEs?.some((a) => a === "Gulfton" || a === "Alief")).toBe(false);
  });

  it("leaves every other record untouched", () => {
    expect(applyConfirmedAreas(handyman, "another-site")).toBe(handyman);
    expect(applyConfirmedAreas(handyman, undefined)).toBe(handyman);
  });
});
