import type { Metadata, Viewport } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import { SiteFooter } from "@site/components/layout/site-footer";
import { SiteHeader } from "@site/components/layout/site-header";
import { PersistentSphere } from "@site/components/3d/persistent-sphere";
import { FloatingWhatsApp } from "@site/components/ui/floating-whatsapp";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const siteOrigin =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://desarrollomartintech.vercel.app");

export const metadata: Metadata = {
  metadataBase: siteOrigin ? new URL(siteOrigin) : undefined,
  title: {
    default: "<D || M/> — Desarrollo Web de Alto Impacto",
    template: "%s — <D || M/>",
  },
  description:
    "Diseñamos sitios web serios y funcionales para profesionales, comercios y emprendedores.",
  applicationName: "<D || M/> Desarrollo Web",
  keywords: [
    "diseño web",
    "agencia digital",
    "páginas web profesionales",
    "portafolio para profesionales",
    "landing pages",
    "sitios web para comercios",
    "<D || M/>",
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "<D || M/> Desarrollo Web",
    title: "<D || M/> — Diseño web para profesionales y negocios.",
    description:
      "Sitios web claros para profesionales, comercios y negocios locales.",
  },
  twitter: {
    card: "summary_large_image",
    title: "<D || M/> — Desarrollo Web de Alto Impacto",
    description: "Diseño web para profesionales y negocios.",
  },
  ...(siteOrigin ? { alternates: { canonical: "/" } } : {}),
};

export const viewport: Viewport = {
  themeColor: "#090B12",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "<D || M/> Desarrollo Web",
  description:
    "Creamos sitios web, portafolios profesionales y soluciones digitales adaptadas a cada cliente.",
  ...(siteOrigin ? { url: siteOrigin } : {}),
  serviceType: [
    "Diseño web",
    "Desarrollo web",
    "Landing pages",
    "Portafolio para profesionales",
    "Sitios web para comercios",
    "Rediseño web",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR" className={`${manrope.variable} ${spaceGrotesk.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a className="skip-link" href="#main-content">
          Saltar al contenido
        </a>
        <PersistentSphere />
        <SiteHeader />
        {children}
        <SiteFooter />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
