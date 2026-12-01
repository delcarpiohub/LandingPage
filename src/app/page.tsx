import { ComplianceBand } from "@/components/sections/compliance-band";
import { ContactCTA } from "@/components/sections/contact-cta";
import { ExploreSection } from "@/components/sections/explore-section";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { LabPhotos } from "@/components/sections/lab-photos";
import { MetricsSection } from "@/components/sections/metrics-section";
import { Navigation } from "@/components/sections/navigation";
import { ProjectsShowcaseCarousel } from "@/components/sections/projects-showcase-carousel";
import { TeamHighlightBanner } from "@/components/sections/team-highlight-banner";
import { Testimonials } from "@/components/sections/testimonials";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { Reveal } from "@/components/motion/reveal";
import {
  RamaPortada,
  SaludoNavidad,
} from "@/components/seasonal/navidad-portada";

export default function Home() {
  return (
    <div data-sin-resplandor className="min-h-dvh bg-transparent">
      <ScrollProgress />
      <Navigation />
      <main id="main-content" className="relative">
        <RamaPortada />
        <Hero />
        <SaludoNavidad />

        <Reveal>
          <ExploreSection />
        </Reveal>

        <Reveal>
          <ProjectsShowcaseCarousel />
        </Reveal>
        
        <Reveal>
          <MetricsSection />
        </Reveal>
        
        <Reveal>
          <ComplianceBand />
        </Reveal>
        
        <TeamHighlightBanner />
        
        <Reveal>
          <LabPhotos />
        </Reveal>

        <Reveal>
          <Testimonials />
        </Reveal>

        <Reveal>
          <ContactCTA />
        </Reveal>
      </main>
      <Footer />
    </div>
  );
}
