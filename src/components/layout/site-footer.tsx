import { ArrowUpRight, MessageCircle } from "lucide-react";
import { BrandMark } from "@site/components/ui/brand-mark";
import { buildWhatsAppUrl } from "@site/lib/whatsapp";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__main">
          <div className="site-footer__identity">
            <a href="#inicio" aria-label="D || M Diseño Web, volver al inicio">
              <BrandMark footer />
            </a>
            <p>
              Creamos sitios web claros y profesionales para marcas,
              comercios y profesionales independientes.
            </p>
            <div className="site-footer__status">
              <span className="pulse-dot" aria-hidden="true" />
              <span>Agenda abierta para nuevos proyectos</span>
            </div>
          </div>

          <div className="site-footer__links">
            <span className="eyebrow">NAVEGACIÓN</span>
            <a href="#inicio">Inicio</a>
            <a href="#servicios">Servicios</a>
            <a href="#proyectos">Propuestas</a>
            <a href="#proceso">Proceso</a>
            <a href="#paquetes">Paquetes</a>
          </div>

          <div className="site-footer__links">
            <span className="eyebrow">CONTACTO</span>
            <a href="#contacto">
              Solicitar propuesta <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer__whatsapp"
            >
              <MessageCircle size={13} aria-hidden="true" />
              WhatsApp directo
            </a>
            <a href="#estudio">Nuestra visión</a>
          </div>

          <a href="#inicio" className="back-top">
            Volver arriba <span aria-hidden="true">↑</span>
          </a>
        </div>

        <div className="site-footer__bottom">
          <span>© {year} &lt;D||M/&gt; Diseño Web. Todos los derechos reservados.</span>
          <span>
            ESTRATEGIA · DISEÑO · IMPACTO <i aria-hidden="true" />
          </span>
        </div>
      </div>
    </footer>
  );
}
