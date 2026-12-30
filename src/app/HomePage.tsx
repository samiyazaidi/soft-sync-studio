import { MotionConfig } from "framer-motion";
import { SiteHeader } from "../components/layout/SiteHeader";
import { SiteFooter } from "../components/layout/SiteFooter";
import { HeroSection } from "../components/hero/HeroSection";
import { ServicesSection } from "../components/services/ServicesSection";
import { ProjectSection } from "../components/projects/ProjectSection";
import { SkillsSection } from "../components/skills/SkillsSection";
import { WhatIDoSection } from "../components/services/WhatIDoSection";
import { ContactSection } from "../components/contact/ContactSection";
import { ProcessSection } from "../components/services/ProcessSection";
import { Reveal } from "../components/ui/Reveal";

// Section order keeps backgrounds alternating: primary / secondary / primary…
const sections = [ServicesSection, ProjectSection, SkillsSection, ProcessSection, WhatIDoSection, ContactSection];

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="fixed top-2 left-2 z-50 -translate-y-24 rounded-full bg-primary px-5 py-3 text-xs text-text-primary focus:translate-y-0"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <HeroSection />
        {sections.map((Section) => (
          <Reveal key={Section.name}>
            <Section />
          </Reveal>
        ))}
      </main>
      <SiteFooter />
    </MotionConfig>
  );
}
