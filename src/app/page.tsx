import type { ComponentType } from "react";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { IntroSection } from "@/components/sections/intro-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { PAGE_SECTIONS, type SectionId } from "@/lib/site";

// Rendered in PAGE_SECTIONS order, so page order, nav order, and band tone always agree.
const SECTIONS: Record<SectionId, ComponentType> = {
  intro: IntroSection,
  about: AboutSection,
  experience: ExperienceSection,
  projects: ProjectsSection,
  contact: ContactSection,
};

export default function HomePage() {
  return (
    <>
      {PAGE_SECTIONS.map((id) => {
        const SectionComponent = SECTIONS[id];
        return <SectionComponent key={id} />;
      })}
    </>
  );
}
