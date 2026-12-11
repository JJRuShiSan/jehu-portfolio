import type { ReactNode } from "react";
import { sectionTone, type SectionId, type SectionTone } from "@/lib/site";

type ToneStyles = {
  band: string;
  heading: string;
  /** Running text placed directly on the band. On light bands it must be >= 24px. */
  body: string;
  /** Secondary emphasis (e.g. the role line). */
  emphasis: string;
  rule: string;
  /** Border around images. */
  frame: string;
  /** Icon-only links (e.g. the scroll arrow). */
  icon: string;
  focus: string;
};

/**
 * Every tone-dependent colour lives here, as full class strings so Tailwind can detect them.
 * Light band (#7a7975): ink and light text both reach only ~3.7:1 and the accent only ~2.2:1,
 * so the light tone uses ink at full opacity and never uses the accent.
 */
export const TONES: Record<SectionTone, ToneStyles> = {
  dark: {
    band: "bg-bg",
    heading: "text-text",
    body: "text-text/90",
    emphasis: "text-accent",
    rule: "bg-accent",
    frame: "border-text",
    icon: "text-text/70 hover:text-text",
    focus: "focus-visible:outline-text",
  },
  light: {
    band: "bg-bg-main",
    heading: "text-bg",
    body: "text-bg font-medium",
    emphasis: "text-bg",
    rule: "bg-bg",
    frame: "border-bg",
    icon: "text-bg hover:bg-bg hover:text-text",
    focus: "focus-visible:outline-bg",
  },
};

/** Tone styles for a section, derived from its position in PAGE_SECTIONS. */
export function toneStyles(id: SectionId): ToneStyles {
  return TONES[sectionTone(id)];
}

/** Section heading with a 1px rule that runs from the title to the container's far edge. */
export function SectionTitle({
  id,
  tone,
  children,
}: {
  id: string;
  tone: ToneStyles;
  children: ReactNode;
}) {
  return (
    <div className="mb-10 flex items-center gap-4 sm:mb-14 sm:gap-6">
      <h2
        id={id}
        className={`min-w-0 text-4xl leading-none font-medium tracking-tight text-balance sm:text-5xl ${tone.heading}`}
      >
        {children}
      </h2>
      <span aria-hidden="true" className={`h-px min-w-12 flex-1 ${tone.rule}`} />
    </div>
  );
}

type SectionProps = {
  id: SectionId;
  /** Renders the section's h2. Leave it out and give your own heading id={`${id}-heading`}. */
  title?: string;
  /** Skip the default container and padding, for sections that lay themselves out (e.g. About). */
  bare?: boolean;
  /** Title stays in the container; children span the full band width (e.g. a carousel). */
  bleed?: boolean;
  children: ReactNode;
};

export function Section({ id, title, bare = false, bleed = false, children }: SectionProps) {
  const tone = sectionTone(id);
  const styles = TONES[tone];
  const heading = title && (
    <SectionTitle id={`${id}-heading`} tone={styles}>
      {title}
    </SectionTitle>
  );

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={styles.band}>
      {bare ? (
        children
      ) : bleed ? (
        <div className="py-20 sm:py-28">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">{heading}</div>
          {children}
        </div>
      ) : (
        <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          {heading}
          {children}
        </div>
      )}
    </section>
  );
}
