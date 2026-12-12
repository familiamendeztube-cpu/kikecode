import { describe, expect, it } from "vitest";
import { applyConfirmedAreas } from "./presentation-fixes";
import handyman from "./handyman";

const AGUILAR_ID = "d60849897b97441fbb37f8bceec7a2f7b9d0a8e6c8664c39ac520a69ef6ec475";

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
