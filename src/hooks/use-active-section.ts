"use client";

import { useEffect, useRef, useState } from "react";

/** Safety net for browsers without the `scrollend` event (or when a click causes no scroll). */
const LOCK_TIMEOUT_MS = 1200;

/**
 * Returns the id of the section currently under a thin "reading line" 30% down the viewport.
 * Keeps the last match while the line sits in a gap between sections.
 * At the very bottom of the page the last section wins, even if it's too short to reach the line.
 *
 * The second value jumps straight to a section (e.g. on a nav click) and ignores scroll tracking
 * until that scroll finishes, so the indicator doesn't step back through the sections in between.
 *
 * `ids` must be a stable array (defined outside the component), or the observers restart every render.
 */
export function useActiveSection<T extends string>(ids: readonly T[]): [T, (id: T) => void] {
  const [active, setActive] = useState<T>(ids[0]);
  const locked = useRef(false);
  const lockTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (locked.current) return;
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as T);
        }
      },
      { rootMargin: "-30% 0px -69% 0px" },
    );
    sections.forEach((section) => observer.observe(section));

    function onScroll() {
      if (locked.current) return;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) setActive(ids[ids.length - 1]);
    }

    function unlock() {
      locked.current = false;
      window.clearTimeout(lockTimer.current);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scrollend", unlock);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", unlock);
      window.clearTimeout(lockTimer.current);
    };
  }, [ids]);

  function jumpTo(id: T) {
    setActive(id);
    locked.current = true;
    window.clearTimeout(lockTimer.current);
    lockTimer.current = window.setTimeout(() => {
      locked.current = false;
    }, LOCK_TIMEOUT_MS);
  }

  return [active, jumpTo];
}
