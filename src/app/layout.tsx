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

const siteOrigin = process.env.NEXT_PUBLIC_SITE_URL;
const socialImage = siteOrigin ? new URL("/brand/social.png", siteOrigin).toString() : undefined;

export const metadata: Metadata = {
  metadataBase: siteOrigin ? new URL(siteOrigin) : undefined,
  title: {
    default: "<D||M/> — Diseño Web de Alto Impacto",
    template: "%s — <D||M/>",
  },
  description:
    "Diseñamos sitios web serios y funcionales para profesionales, comercios y emprendedores.",
  applicationName: "<D||M/> Diseño Web",
  keywords: [
    "diseño web",
    "agencia digital",
    "páginas web profesionales",
    "portafolio para profesionales",
    "landing pages",
    "sitios web para comercios",
    "D||M",
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "<D||M/> Diseño Web",
    title: "<D||M/> — Diseño web para profesionales y negocios.",
    description:
      "Sitios web claros y profesionales para profesionales y negocios locales.",
    images: socialImage
      ? [
          {
            url: socialImage,
            width: 1200,
            height: 630,
            alt: "<D || M /> — Diseño y Desarrollo Web",
          },
        ]
      : [],
  },
  twitter: {
    card: "summary_large_image",
    title: "<D||M/> — Diseño Web de Alto Impacto",
    description: "Diseño web para profesionales y negocios.",
    images: socialImage ? [socialImage] : [],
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
  name: "<D||M/> Diseño Web",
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
