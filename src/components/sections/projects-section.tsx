import { Carousel } from "@/components/shared/carousel";
import { EntryCard } from "@/components/shared/entry-card";
import { Section } from "@/components/shared/section";
import { PROJECTS } from "@/lib/content";
import { sectionTone } from "@/lib/site";

export function ProjectsSection() {
  return (
    <Section id="projects" title="What I've Been Working On" bleed>
      <Carousel
        label="Projects"
        noun="Project"
        tone={sectionTone("projects")}
        items={PROJECTS.map((project) => ({
          id: project.id,
          title: project.title,
          content: <EntryCard entry={project} />,
        }))}
      />
    </Section>
  );
}
