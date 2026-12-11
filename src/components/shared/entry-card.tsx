import Image from "next/image";
import { Card } from "@/components/shared/card";
import { GlowLink } from "@/components/shared/glow-link";
import type { Entry } from "@/lib/content";

/** Wide two-column card for Experience and Projects. Always dark, so it reads on both band tones. */
export function EntryCard({ entry, className = "" }: { entry: Entry; className?: string }) {
  const { title, meta, period, summary, highlights, tags, image, links } = entry;

  return (
    <Card className={`grid content-start gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-12 ${className}`}>
      <header className="flex flex-col gap-3">
        {period && <p className="text-base tracking-[0.15em] text-text/70 uppercase">{period}</p>}
        <h3 className="text-3xl leading-tight font-medium text-balance sm:text-4xl">{title}</h3>
        {meta && <p className="text-xl text-accent italic">{meta}</p>}
        {links && links.length > 0 && (
          <ul className="mt-auto flex flex-wrap gap-3 pt-4">
            {links.map((link) => {
              const external = link.href.startsWith("http");
              return (
                <li key={link.href}>
                  <GlowLink
                    href={link.href}
                    {...(external && { target: "_blank", rel: "noreferrer" })}
                    className="inline-flex min-h-11 items-center rounded-md border border-accent px-5 text-base font-semibold text-text transition-colors hover:border-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text"
                  >
                    {link.label}
                    {external && <span className="sr-only"> (opens in a new tab)</span>}
                  </GlowLink>
                </li>
              );
            })}
          </ul>
        )}
      </header>

      <div className="flex flex-col gap-6">
        {image && (
          <Image
            src={image.src}
            alt={image.alt}
            placeholder="blur"
            sizes="(min-width: 1200px) 620px, (min-width: 768px) 55vw, 90vw"
            className="aspect-16/10 w-full rounded-lg border border-button-border object-cover"
          />
        )}
        <p className="text-lg leading-relaxed text-text/85">{summary}</p>
        {highlights && highlights.length > 0 && (
          <ul className="list-disc space-y-2 pl-5 text-lg leading-relaxed text-text/85 marker:text-accent">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
        {tags && tags.length > 0 && (
          <ul aria-label="Technologies" className="mt-auto flex flex-wrap gap-2">
            {tags.map((tag, i) => (
              <li key={`${tag}-${i}`} className="rounded-full border border-button-border px-3 py-1 text-base text-text/85">
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Card>
  );
}
