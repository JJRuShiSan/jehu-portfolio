"use client";

import { createContext, useContext, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { TONES } from "@/components/shared/section";
import type { SectionTone } from "@/lib/site";

export type CarouselItem = { id: string; title: string; content: ReactNode };

type CarouselProps = {
  /** Accessible name, e.g. "Projects". */
  label: string;
  /** Singular noun for labels: "Project" -> "Project 2 of 5". */
  noun: string;
  tone: SectionTone;
  /** Slides rendered on the server and passed in as content. */
  items: readonly CarouselItem[];
};

// Controls sit directly on the band. Light band: ink only, counter >= 24px, no accent.
const CONTROLS = {
  dark: { counter: "text-text", dot: "border-text/70", dotActive: "border-text bg-text" },
  light: { counter: "text-bg", dot: "border-bg", dotActive: "border-bg bg-bg" },
} as const;

// Whether the slide around a component is the active one. True outside a carousel (and for a single card).
const ActiveSlideContext = createContext(true);
export const useIsActiveSlide = () => useContext(ActiveSlideContext);

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Native scroll-snap carousel. CSS (globals.css, .carousel-*) does the layout, snapping and the
 * inactive-slide styling; this component only tracks the active slide and wires up the controls.
 */
export function Carousel({ label, noun, tone, items }: CarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [status, setStatus] = useState("");
  // Where the controls are heading. `active` only updates once the smooth scroll arrives, so quick
  // repeated key presses read this instead of `active`. Cleared when the scroll ends.
  const targetRef = useRef<number | null>(null);
  const count = items.length;
  const colors = CONTROLS[tone];
  const focus = `focus-visible:outline-2 focus-visible:outline-offset-2 ${TONES[tone].focus}`;

  // Active = the slide crossing a thin band at the track's centre (same idea as the nav scroll-spy).
  useEffect(() => {
    const root = trackRef.current;
    if (!root || count < 2) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { root, rootMargin: "0px -49% 0px -49%" },
    );
    slideRefs.current.forEach((el) => el && observer.observe(el));

    const clearTarget = () => {
      targetRef.current = null;
    };
    root.addEventListener("scrollend", clearTarget);

    return () => {
      observer.disconnect();
      root.removeEventListener("scrollend", clearTarget);
    };
  }, [count]);

  function scrollToSlide(index: number) {
    const track = trackRef.current;
    const slide = slideRefs.current[index];
    if (!track || !slide) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({
      left: slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2,
      behavior: reduce ? "auto" : "smooth",
    });
  }

  /** Navigation from controls: also announces the new position. */
  function go(index: number) {
    const target = Math.min(Math.max(index, 0), count - 1);
    targetRef.current = target;
    scrollToSlide(target);
    setStatus(`${noun} ${target + 1} of ${count}`);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    // Only from the track or the controls, so keys inside a card's links keep their normal behaviour.
    const from = event.target as HTMLElement;
    if (from !== trackRef.current && !from.closest("[data-carousel-controls]")) return;
    const current = targetRef.current ?? active;
    const targets: Record<string, number> = {
      ArrowLeft: current - 1,
      ArrowRight: current + 1,
      Home: 0,
      End: count - 1,
    };
    if (!(event.key in targets)) return;
    event.preventDefault();
    go(targets[event.key]);
  }

  if (count === 0) return null;
  if (count === 1) {
    // Same width and height as an active slide, so a one-entry section matches the carousels.
    return (
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="carousel-single">{items[0].content}</div>
      </div>
    );
  }

  const atStart = active === 0;
  const atEnd = active === count - 1;
  const arrow = `glow grid size-11 place-items-center rounded-full border border-button-border bg-card-bg text-text aria-disabled:cursor-not-allowed aria-disabled:opacity-40 aria-disabled:before:opacity-0! ${focus}`;

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} onKeyDown={onKeyDown}>
      <div className="carousel-viewport">
        <div
          ref={trackRef}
          tabIndex={0}
          aria-label={`${label} slides`}
          className={`carousel-track focus-visible:outline-2 focus-visible:-outline-offset-2 ${TONES[tone].focus}`}
        >
          {items.map((item, index) => (
            <div
              key={item.id}
              ref={(el) => {
                slideRefs.current[index] = el;
              }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${noun} ${index + 1} of ${count}`}
              data-index={index}
              data-state={index === active ? "active" : index < active ? "before" : "after"}
              onClick={index === active ? undefined : () => scrollToSlide(index)}
              onFocus={index === active ? undefined : () => scrollToSlide(index)}
              className="carousel-slide"
            >
              <ActiveSlideContext value={index === active}>{item.content}</ActiveSlideContext>
            </div>
          ))}
        </div>
      </div>

      <div
        data-carousel-controls
        className="mx-auto mt-6 flex w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6"
      >
        <p aria-hidden="true" className={`text-2xl font-medium tabular-nums ${colors.counter}`}>
          {pad(active + 1)} / {pad(count)}
        </p>
        <p role="status" className="sr-only">
          {status}
        </p>

        <div className="flex items-center gap-3 sm:gap-5">
          <ol className="flex items-center">
            {items.map((item, index) => (
              <li key={item.id}>
                <button
                  type="button"
                  aria-label={`Go to ${noun.toLowerCase()} ${index + 1}: ${item.title}`}
                  aria-current={index === active ? "true" : undefined}
                  onClick={() => go(index)}
                  className={`grid size-6 place-items-center rounded-full ${focus}`}
                >
                  <span
                    aria-hidden="true"
                    className={`block h-2 rounded-full border motion-safe:transition-[width] motion-safe:duration-300 ${
                      index === active ? `w-5 ${colors.dotActive}` : `w-2 ${colors.dot}`
                    }`}
                  />
                </button>
              </li>
            ))}
          </ol>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label={`Previous ${noun.toLowerCase()}`}
              aria-disabled={atStart}
              onClick={() => !atStart && go(active - 1)}
              className={arrow}
            >
              <Chevron direction="left" />
            </button>
            <button
              type="button"
              aria-label={`Next ${noun.toLowerCase()}`}
              aria-disabled={atEnd}
              onClick={() => !atEnd && go(active + 1)}
              className={arrow}
            >
              <Chevron direction="right" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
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
      <path d={direction === "left" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} />
    </svg>
  );
}
