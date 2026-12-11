import { Carousel } from "@/components/shared/carousel";
import { EntryCard } from "@/components/shared/entry-card";
import { Section } from "@/components/shared/section";
import { EXPERIENCE } from "@/lib/content";
import { sectionTone } from "@/lib/site";

export function ExperienceSection() {
  return (
    <Section id="experience" title="Experience" bleed>
      {/* Same carousel as Projects so both sections match. With one entry it shows a single card, no controls. */}
      <Carousel
        label="Experience"
        noun="Experience"
        tone={sectionTone("experience")}
        items={EXPERIENCE.map((entry) => ({
          id: entry.id,
          title: entry.title,
          content: <EntryCard entry={entry} />,
        }))}
      />
    </Section>
  );
}
