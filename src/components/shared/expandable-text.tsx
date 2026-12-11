"use client";

import { useId, useLayoutEffect, useRef, useState } from "react";
import { useIsActiveSlide } from "@/components/shared/carousel";

/**
 * A paragraph clamped to a few lines, with a "Read more" toggle that only appears when the text
 * actually overflows. The full text is always in the DOM, so screen readers and search engines get all of it.
 * Inside a carousel it only expands on the active slide, and collapses again when its slide stops being active.
 */
export function ExpandableText({ children, className = "" }: { children: string; className?: string }) {
  const id = useId();
  const textRef = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [overflows, setOverflows] = useState(false);
  const isActive = useIsActiveSlide();

  // Collapse when the slide is switched away from (state adjusted during render, no extra effect pass).
  const [wasActive, setWasActive] = useState(isActive);
  if (wasActive !== isActive) {
    setWasActive(isActive);
    if (!isActive) setExpanded(false);
  }

  useLayoutEffect(() => {
    const el = textRef.current;
    if (!el || expanded) return;
    const check = () => setOverflows(el.scrollHeight > el.clientHeight + 1);
    check();
    // Re-check when the width changes (resize, web font loading).
    const observer = new ResizeObserver(check);
    observer.observe(el);
    return () => observer.disconnect();
  }, [expanded]);

  return (
    <div className="flex flex-col items-start gap-2">
      <p id={id} ref={textRef} className={`${expanded ? "" : "line-clamp-5"} ${className}`}>
        {children}
      </p>
      {(overflows || expanded) && (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={id}
          // Only the active slide can expand; until it is in place the button is announced as unavailable.
          aria-disabled={!isActive || undefined}
          onClick={() => isActive && setExpanded((prev) => !prev)}
          className="-mx-2 inline-flex min-h-11 items-center rounded-md px-2 text-base font-semibold text-accent underline decoration-accent/50 underline-offset-4 transition-colors hover:text-text hover:decoration-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text"
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      )}
    </div>
  );
}
