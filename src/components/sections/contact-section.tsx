import { CopyEmail } from "@/components/shared/copy-email";
import { GlowLink } from "@/components/shared/glow-link";
import { Section, toneStyles } from "@/components/shared/section";
import { CONTACT } from "@/lib/content";
import { SITE } from "@/lib/site";

/**
 * Closing section. Designed for the dark band (it is 5th in PAGE_SECTIONS): the small eyebrow,
 * the status line and the glow button all need #26211d behind them. Revisit if it ever lands light.
 */
export function ContactSection() {
  const tone = toneStyles("contact");

  return (
    <Section id="contact" bare>
      <div className="mx-auto w-full max-w-6xl px-4 py-28 text-center sm:px-6 sm:py-40">
        <h2
          id="contact-heading"
          className={`mx-auto max-w-4xl text-5xl leading-[1.05] font-medium tracking-tight text-balance sm:text-6xl lg:text-7xl ${tone.heading}`}
        >
          <span className={`mb-6 block text-base font-semibold tracking-[0.2em] uppercase ${tone.emphasis}`}>
            {CONTACT.eyebrow}
          </span>
          {CONTACT.heading}
        </h2>

        <span aria-hidden="true" className={`mx-auto mt-10 block h-0.5 w-12 rounded-full ${tone.rule}`} />

        <p className={`mx-auto mt-8 max-w-xl text-2xl leading-relaxed text-balance sm:text-3xl ${tone.body}`}>
          {CONTACT.lead}
        </p>

        <div className="mt-12 flex flex-col items-center gap-6">
          <GlowLink
            href={`mailto:${SITE.contact.email}`}
            className={`inline-flex min-h-12 items-center gap-3 rounded-md border border-accent px-8 text-lg font-semibold text-text transition-colors hover:border-text focus-visible:outline-2 focus-visible:outline-offset-4 ${tone.focus}`}
          >
            <MailIcon />
            {CONTACT.emailCta}
          </GlowLink>
          <CopyEmail />
        </div>
      </div>
    </Section>
  );
}

function MailIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}
