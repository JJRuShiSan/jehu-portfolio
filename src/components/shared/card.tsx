import type { ReactNode } from "react";

/** Dark surface for body text. Readable on both band tones; the border separates it from dark bands. */
export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <article className={`rounded-xl border border-button-border bg-card-bg p-6 text-text sm:p-8 ${className}`}>
      {children}
    </article>
  );
}
