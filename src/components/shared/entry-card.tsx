import Image from "next/image";
import { Card } from "@/components/shared/card";
import { ExpandableText } from "@/components/shared/expandable-text";
import { GlowLink } from "@/components/shared/glow-link";
import { SitePreview } from "@/components/shared/site-preview";
import { SitePreviewSoon } from "@/components/shared/site-preview-soon";
import type { Entry } from "@/lib/content";

// Picture frame: a fixed 400×200 beside the text on large screens; full width (same 2:1 shape) when stacked.
const FRAME = "aspect-[2/1] w-full rounded-lg border border-button-border lg:h-[200px] lg:w-[400px]";

/**
 * Card for Experience and Projects: picture on the left, all text stacked on the right
 * (picture on top on smaller screens). Always dark, so it reads on both band tones.
 */
export function EntryCard({ entry, className = "" }: { entry: Entry; className?: string }) {
  const { title, meta, period, summary, highlights, tags, images, preview, previewSoon, textOnly, links } = entry;

  return (
    <Card
      className={`grid content-start gap-6 ${textOnly || preview || previewSoon ? "" : "lg:grid-cols-[400px_minmax(0,1fr)] lg:gap-10"} ${className}`}
    >
      {textOnly ? null : preview ? (
        <SitePreview preview={preview} heading={title} />
      ) : previewSoon ? (
        <SitePreviewSoon heading={title} />
      ) : images && images.length > 0 ? (
        <div className="flex flex-col gap-5">
          {images.map((image) => (
            <figure key={image.src.src} className="flex flex-col gap-2">
              <Image
                src={image.src}
                alt={image.alt}
                placeholder="blur"
                sizes="(min-width: 1024px) 400px, 90vw"
                // Inline style (not a class) so the blur placeholder uses the same fit as the loaded image.
                style={{ objectFit: image.fit ?? "cover" }}
                className={`${FRAME} ${image.fit === "contain" ? "bg-bg" : ""}`}
              />
              {image.caption && (
                <figcaption className="text-base text-text/70 italic">{image.caption}</figcaption>
              )}
            </figure>
          ))}
        </div>
      ) : (
        <div
          aria-hidden="true"
          className={`${FRAME} grid place-items-center border-dashed text-base text-text/60 italic`}
        >
          Image coming soon
        </div>
      )}

      {/* Text-only cards keep a readable line length instead of running the full card width. */}
      <div className={`flex min-w-0 flex-col gap-3 ${textOnly || preview || previewSoon ? "max-w-4xl" : ""}`}>
        {period && <p className="text-base tracking-[0.15em] text-text/70 uppercase">{period}</p>}
        {/* A site preview carries the title in its own bar. */}
        {!(preview || previewSoon) && <h3 className="text-2xl leading-tight font-medium text-balance sm:text-3xl">{title}</h3>}
        {meta && <p className="text-xl text-accent italic">{meta}</p>}

        <ExpandableText className="mt-2 text-lg leading-relaxed text-text/85">{summary}</ExpandableText>

        {highlights && highlights.length > 0 && (
          <ul className="list-disc space-y-2 pl-5 text-lg leading-relaxed text-text/85 marker:text-accent">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}

        {tags && tags.length > 0 && (
          <ul aria-label="Technologies" className="mt-auto flex flex-wrap gap-2 pt-2">
            {tags.map((tag, i) => (
              <li key={`${tag}-${i}`} className="rounded-full border border-button-border px-3 py-1 text-base text-text/85">
                {tag}
              </li>
            ))}
          </ul>
        )}

        {links && links.length > 0 && (
          <ul className="flex flex-wrap gap-3 pt-2">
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
      </div>
    </Card>
  );
}
