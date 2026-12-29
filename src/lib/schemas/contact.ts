import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Escribí tu nombre.").max(80, "El nombre es demasiado largo."),
  email: z.string().trim().email("Ingresá un correo electrónico válido.").max(254),
  businessType: z.string().trim().min(2, "Contanos qué tipo de negocio tenés.").max(80),
  service: z.enum([
    "Diseño web",
    "Desarrollo web",
    "Landing page",
    "Web profesional",
    "Portafolio profesional",
    "Web para restaurante",
    "Rediseño web",
    "Todavía no lo sé",
  ]),
  message: z.string().trim().min(15, "Sumá algunos detalles para entender tu idea.").max(1200, "El mensaje supera el máximo de 1200 caracteres."),
});

export type ContactValues = z.infer<typeof contactSchema>;
