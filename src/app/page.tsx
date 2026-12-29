import { AboutSection } from "@site/sections/about";
import { ContactSection } from "@site/sections/contact";
import { DifferentialsSection } from "@site/sections/differentials";
import { FAQSection } from "@site/sections/faq";
import { HeroSection } from "@site/sections/hero";
import { PackagesSection } from "@site/sections/packages";
import { ProcessSection } from "@site/sections/process";
import { ProjectsSection } from "@site/sections/projects";
import { SectorsSection } from "@site/sections/sectors";
import { ServicesSection } from "@site/sections/services";

export default function HomePage() {
  return (
    <main id="main-content" className="page-shell">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <SectorsSection />
      <ProcessSection />
      <DifferentialsSection />
      <FAQSection />
      <PackagesSection />
      <ContactSection />
    </main>
  );
}
