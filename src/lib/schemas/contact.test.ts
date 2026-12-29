import { describe, expect, it } from "vitest";
import { contactSchema } from "./contact";

const validContact = {
  name: "María Pérez",
  email: "maria@example.com",
  businessType: "Estudio profesional",
  service: "Diseño web" as const,
  message: "Quiero renovar la presencia digital de mi negocio.",
};

describe("contactSchema", () => {
  it("accepts a complete and valid inquiry", () => {
    expect(contactSchema.safeParse(validContact).success).toBe(true);
  });

  it("rejects invalid email and a message that is too short", () => {
    const result = contactSchema.safeParse({
      ...validContact,
      email: "no-es-un-correo",
      message: "Hola",
    });

    expect(result.success).toBe(false);
  });

  it("does not accept an unlisted service", () => {
    const result = contactSchema.safeParse({ ...validContact, service: "Presupuesto" });
    expect(result.success).toBe(false);
  });
});
