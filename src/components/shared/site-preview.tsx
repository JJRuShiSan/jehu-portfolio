"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useIsActiveSlide } from "@/components/shared/carousel";
import { GlowLink } from "@/components/shared/glow-link";
import type { EntryPreview } from "@/lib/content";

const LIVE_QUERY = "(min-width: 64rem)";
const GIVE_UP_AFTER_MS = 8000;

const subscribeToWidth = (notify: () => void) => {
  const query = window.matchMedia(LIVE_QUERY);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
};

/** Experimental: `connection` is not in the DOM typings yet. */
const dataSaverOn = () => Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);

/**
 * A deployed site across the full width of a card, under a bar with the project title and "Visit Site".
 * A screenshot shows first; the live site fades in over it once this slide is active and on screen
 * (large screens only). Once loaded the live site can be scrolled and clicked; until then the screenshot is
 * a link to the real site, as is "Visit Site" (both open a new tab).
 */
export function SitePreview({ preview, heading }: { preview: EntryPreview; heading: string }) {
  const { url, title, poster, posterAlt } = preview;
  const rootRef = useRef<HTMLDivElement>(null);
  const isActive = useIsActiveSlide();
  const wide = useSyncExternalStore(
    subscribeToWidth,
    () => window.matchMedia(LIVE_QUERY).matches,
    () => false,
  );
  const [near, setNear] = useState(false);
  const [armed, setArmed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  // Load the live site the first time the slide is active, wide enough and near the viewport.
  // Once loaded it stays mounted, so swiping back doesn't reload it.
  if (!armed && isActive && wide && near && !dataSaverOn()) setArmed(true);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), {
      rootMargin: "200px",
    });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  const live = armed && !failed;

  // A blocked or broken frame can't be detected across origins, so give up if it never loads.
  useEffect(() => {
    if (!armed || loaded) return;
    const timer = setTimeout(() => setFailed(true), GIVE_UP_AFTER_MS);
    return () => clearTimeout(timer);
  }, [armed, loaded]);

  return (
    <div
      ref={rootRef}
      className="relative w-full overflow-hidden rounded-lg border border-button-border bg-bg"
    >
      <div className="flex min-h-14 items-center justify-between gap-4 bg-card-bg px-4 py-2">
        <h3 className="min-w-0 text-xl leading-tight font-medium text-balance sm:text-2xl">{heading}</h3>
        <GlowLink
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 shrink-0 items-center rounded-md border border-accent px-3 text-base font-semibold text-text transition-colors hover:border-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text"
        >
          Visit Site
          <span className="sr-only"> (opens in a new tab)</span>
        </GlowLink>
      </div>

      <div className="relative aspect-[16/7] max-h-[55svh] w-full border-t border-button-border">
        <Image
          src={poster}
          alt={posterAlt}
          placeholder="blur"
          fill
          sizes="(min-width: 1104px) 1040px, 90vw"
          className="object-cover object-top"
        />

        {live && (
          <iframe
            src={url}
            title={title}
            loading="lazy"
            sandbox="allow-scripts allow-same-origin"
            referrerPolicy="no-referrer"
            onLoad={() => setLoaded(true)}
            className={`absolute inset-0 size-full border-0 bg-bg motion-safe:transition-opacity motion-safe:duration-200 ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {/* Until the live site is showing, the whole screenshot is a link. The visible "Visit Site" button is the keyboard and screen reader target. */}
        {!(live && loaded) && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-hidden="true"
            tabIndex={-1}
            className="absolute inset-0"
          />
        )}
      </div>
    </div>
  );
}
