"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@site/lib/whatsapp";

export function FloatingWhatsApp() {
  return (
    <a
      className="floating-whatsapp"
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle size={20} aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
}
