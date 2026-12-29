import type { ContactValues } from "@site/lib/schemas/contact";

const WHATSAPP_NUMBER_ENV = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";

export function normalizeWhatsAppNumber(raw: string): string {
  return raw.replace(/\D/g, "");
}

export function isWhatsAppConfigured(): boolean {
  return normalizeWhatsAppNumber(WHATSAPP_NUMBER_ENV).length >= 8;
}

export function buildWhatsAppMessage(values?: Partial<ContactValues>): string {
  if (!values || (!values.name && !values.message && !values.service)) {
    return "Hola! Me gustaría consultar por el diseño y desarrollo de un sitio web con <D || M />.";
  }

  const lines = ["Hola! Quiero consultar por un proyecto web con <D || M />."];
  if (values.name) lines.push(`Nombre: ${values.name}`);
  if (values.businessType) lines.push(`Negocio: ${values.businessType}`);
  if (values.service) lines.push(`Servicio de interés: ${values.service}`);
  if (values.email) lines.push(`Correo: ${values.email}`);
  if (values.message) lines.push(`Idea: ${values.message}`);
  return lines.join("\n");
}

export function buildWhatsAppUrl(values?: Partial<ContactValues>): string {
  const number = normalizeWhatsAppNumber(WHATSAPP_NUMBER_ENV);
  const encoded = encodeURIComponent(buildWhatsAppMessage(values));
  if (number.length >= 8) {
    return `https://wa.me/${number}?text=${encoded}`;
  }
  return `https://api.whatsapp.com/send?text=${encoded}`;
}

export const SERVICE_SELECT_EVENT = "dm:select-service";

export function requestServiceSelection(service: ContactValues["service"]): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(SERVICE_SELECT_EVENT, { detail: { service } }));
}
