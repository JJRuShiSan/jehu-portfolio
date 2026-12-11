"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useActiveSection } from "@/hooks/use-active-section";
import { NAV_ITEMS, PAGE_SECTIONS, type SectionId } from "@/lib/site";

// Watch every section, including the intro: while it's active no tab matches, so no underline shows.
const SECTION_IDS = PAGE_SECTIONS;

const focusRing =
  "rounded-sm focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-text";

type Indicator = { left: number; width: number } | null;

export function SiteNav() {
  const [active, setActive] = useActiveSection<SectionId>(SECTION_IDS);
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Desktop sliding underline: measured from the active link's position.
  const listRef = useRef<HTMLUListElement>(null);
  const linkRefs = useRef(new Map<SectionId, HTMLAnchorElement>());
  const [indicator, setIndicator] = useState<Indicator>(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;

    function measure() {
      const link = linkRefs.current.get(active);
      setIndicator(link ? { left: link.offsetLeft, width: link.offsetWidth } : null);
    }
    measure();

    // Re-measure when widths change (web font finishing loading, window resize).
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [active]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function select(id: SectionId) {
    setActive(id);
    setOpen(false);
  }

  return (
    <nav aria-label="Main">
      {/* Tablet landscape and up */}
      <ul ref={listRef} className="relative hidden h-16 gap-1 md:flex">
        {NAV_ITEMS.map((item) => {
          const isActive = active === item.id;
          return (
            <li key={item.id}>
              <a
                ref={(el) => {
                  if (el) linkRefs.current.set(item.id, el);
                  else linkRefs.current.delete(item.id);
                }}
                href={`#${item.id}`}
                aria-current={isActive ? "true" : undefined}
                onClick={() => select(item.id)}
                className={`flex h-full items-center px-3 text-base lg:px-4 font-medium transition-colors duration-200 ${focusRing} ${
                  isActive ? "text-text" : "text-text/70 hover:text-text"
                }`}
              >
                {item.label}
              </a>
            </li>
          );
        })}

        {/* The one underline that slides between tabs. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 left-0 h-0.5 rounded-full bg-accent motion-safe:transition-[transform,width,opacity] motion-safe:duration-300 motion-safe:ease-out"
          style={{
            width: indicator?.width ?? 0,
            transform: `translateX(${indicator?.left ?? 0}px)`,
            opacity: indicator ? 1 : 0,
          }}
        />
      </ul>

      {/* Phones */}
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen((prev) => !prev)}
        className={`-mr-2 grid size-11 place-items-center text-text/80 transition-colors hover:text-text md:hidden ${focusRing}`}
      >
        <span className="sr-only">Menu</span>
        <MenuIcon open={open} />
      </button>

      <ul
        id="mobile-nav"
        hidden={!open}
        className="absolute inset-x-0 top-full flex flex-col gap-2 border-b border-button-border bg-bg px-6 py-6 md:hidden"
      >
        {NAV_ITEMS.map((item, index) => {
          const isActive = active === item.id;
          return (
            <li key={item.id} className="flex justify-end">
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "true" : undefined}
                onClick={() => select(item.id)}
                style={{ animationDelay: `${index * 50}ms` }}
                className={`px-2 py-2 text-2xl font-medium motion-safe:animate-fade-in ${focusRing} ${
                  isActive
                    ? "text-text underline decoration-accent decoration-2 underline-offset-8"
                    : "text-text/70 hover:text-text"
                }`}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-6"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
    >
      {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
    </svg>
  );
}
