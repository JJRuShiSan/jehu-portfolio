import { Section, toneStyles } from "@/components/shared/section";
import { ABOUT } from "@/lib/content";

const container = "mx-auto w-full max-w-6xl px-4 sm:px-6";

export function IntroSection() {
  // All colours come from the band tone, so the intro works whether it ends up light or dark.
  const tone = toneStyles("intro");

  return (
    <Section id="intro" bare>
      {/* Full-screen greeting, centred. Fills the viewport below the sticky header (h-16 + 1px border). */}
      <div className="flex min-h-[calc(100svh-4rem-1px)] flex-col">
        <div className={`${container} my-auto py-20 text-center`}>
          <h1
            id="intro-heading"
            className={`mx-auto max-w-4xl text-5xl leading-[1.05] font-medium tracking-tight text-balance sm:text-7xl lg:text-8xl ${tone.heading}`}
          >
            {ABOUT.greeting}
          </h1>
          <span aria-hidden="true" className={`mx-auto mt-10 block h-0.5 w-12 rounded-full ${tone.rule}`} />
          {/* >= 24px at every width, so it stays readable if this band is ever light. */}
          <figure className="mx-auto mt-8 max-w-2xl">
            <blockquote className={`text-2xl leading-relaxed text-balance italic sm:text-3xl ${tone.body}`}>
              <p>{ABOUT.quote}</p>
            </blockquote>
          </figure>
        </div>

        <div className="flex justify-center pb-8">
          <a
            href="#about"
            className={`grid size-11 place-items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${tone.icon} ${tone.focus}`}
          >
            <span className="sr-only">Scroll to About me</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-7 motion-safe:animate-nudge"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5v14M6 13l6 6 6-6" />
            </svg>
          </a>
        </div>
      </div>
    </Section>
  );
}
