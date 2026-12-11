import Image from "next/image";
import profilePic from "@/assets/profile-pic.png";
import { Section, toneStyles } from "@/components/shared/section";
import { ABOUT } from "@/lib/content";
import { SITE } from "@/lib/site";

export function AboutSection() {
  // All colours come from the band tone, so About works whether it ends up light or dark.
  const tone = toneStyles("about");

  return (
    <Section id="about" title="About me">
      {/* Photo + bio centred as one group (photo left, bio right; stacked on phones). */}
      <div className="mx-auto grid max-w-4xl justify-items-center gap-8 md:grid-cols-[auto_minmax(0,1fr)] md:items-center md:justify-items-start md:gap-12 lg:gap-16">
        {/* Source is only 224px wide: keep it at 160px or below until a larger photo is available. */}
        <Image
          src={profilePic}
          alt={`Portrait of ${SITE.name}`}
          width={160}
          className={`h-auto w-32 border-2 md:w-40 ${tone.frame}`}
        />

        <div className="w-full max-w-2xl">
          <div className="text-center md:text-left">
            <h3 className={`text-3xl font-medium tracking-tight sm:text-4xl ${tone.heading}`}>{SITE.name}</h3>
            <p className={`mt-2 text-2xl italic ${tone.emphasis}`}>{ABOUT.role}</p>
          </div>
          {/* Left-aligned for readability; 24px at every width so it counts as large text on the light band. */}
          <p className={`mt-6 text-2xl leading-relaxed ${tone.body}`}>{ABOUT.summary}</p>
        </div>
      </div>
    </Section>
  );
}
