import { ProjectsGallery } from "@site/components/ui/projects-gallery";
import { SectionHeading } from "@site/components/ui/section-heading";

export function ProjectsSection() {
  return (
    <section className="projects-section section-pad" id="proyectos" aria-labelledby="projects-title">
      <div className="container">
        <div className="projects-heading">
          <SectionHeading
            eyebrow="PROPUESTAS DESTACADAS"
            number="03"
            title="Así se ve una marca que se toma en serio."
            titleId="projects-title"
            description="Exploraciones visuales diseñadas para mostrar cómo transformamos distintos rubros en experiencias memorables que inspiran confianza."
          />
          <div className="demo-stamp">
            EJEMPLOS
            <br />
            CON FINES
            <br />
            <strong>DEMOSTRATIVOS</strong>
          </div>
        </div>
        <ProjectsGallery />
      </div>
    </section>
  );
}
