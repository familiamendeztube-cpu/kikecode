import { describe, expect, it } from "vitest";
import { formatPhone, waDigits } from "./phone";

describe("phones", () => {
  it("formats a US number however it was typed and dials it with +1", () => {
    for (const typed of ["713-555-0123", "7135550123", "(713) 555-0123", "+1 713 555 0123", "1-713-555-0123"]) {
      expect(formatPhone(typed)).toEqual({ phone: "(713) 555-0123", phoneHref: "tel:+17135550123" });
    }
    expect(formatPhone("18884008759")).toEqual({ phone: "(888) 400-8759", phoneHref: "tel:+18884008759" });
  });

  it("still formats a real Costa Rican client's number with +506", () => {
    for (const typed of ["8888-1234", "88881234", "+506 8888 1234", "(506) 8888-1234", "50688881234"]) {
      expect(formatPhone(typed)).toEqual({ phone: "+506 8888-1234", phoneHref: "tel:+50688881234" });
    }
  });

  it("gives WhatsApp the country code, from a typed number or a tel: link", () => {
    expect(waDigits("(713) 555-0123")).toBe("17135550123");
    expect(waDigits("tel:+17135550123")).toBe("17135550123");
    expect(waDigits("8888-1234")).toBe("50688881234");
    expect(waDigits("tel:+50688881234")).toBe("50688881234");
  });

  it("leaves other numbers as typed", () => {
    expect(formatPhone("+52 55 1234 5678")).toEqual({ phone: "+52 55 1234 5678", phoneHref: "tel:+525512345678" });
    expect(waDigits("+52 55 1234 5678")).toBe("525512345678");
  });

  it("keeps an empty phone empty", () => {
    expect(formatPhone("")).toEqual({ phone: "", phoneHref: "tel:" });
  });
});
