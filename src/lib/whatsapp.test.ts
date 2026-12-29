import { describe, expect, it } from "vitest";
import { buildWhatsAppMessage, buildWhatsAppUrl, normalizeWhatsAppNumber } from "./whatsapp";

describe("whatsapp helpers", () => {
  it("strips non-digit characters from phone numbers", () => {
    expect(normalizeWhatsAppNumber("+54 9 11 1234-5678")).toBe("5491112345678");
  });

  it("builds a readable inquiry message with provided fields", () => {
    const msg = buildWhatsAppMessage({
      name: "Lucía",
      service: "Landing page",
      businessType: "Estudio",
    });
    expect(msg).toContain("Lucía");
    expect(msg).toContain("Landing page");
    expect(msg).toContain("Estudio");
  });

  it("returns an encoded WhatsApp URL without inventing a phone number", () => {
    const url = buildWhatsAppUrl({ name: "Martín" });
    expect(url).toContain("whatsapp.com");
    expect(url).toContain("Mart%C3%ADn");
  });
});
