"use client";

import { useEffect, useRef, useState } from "react";
import { CONTACT } from "@/lib/content";
import { SITE } from "@/lib/site";

type Status = "idle" | "copied" | "manual";

/** The visible address plus a Copy button. Falls back to selecting the text if the Clipboard API fails. */
export function CopyEmail() {
  const [status, setStatus] = useState<Status>("idle");
  const addressRef = useRef<HTMLSpanElement>(null);
  const resetTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  /** Shows a status, restarting the reset timer on every click (even a repeat of the same status). */
  function show(next: Exclude<Status, "idle">) {
    setStatus(next);
    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setStatus("idle"), next === "copied" ? 2500 : 8000);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(SITE.contact.email);
      show("copied");
    } catch {
      // No Clipboard API (non-HTTPS, old browser) or permission denied: select the address instead.
      const node = addressRef.current;
      const selection = window.getSelection();
      if (node && selection) {
        const range = document.createRange();
        range.selectNodeContents(node);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      show("manual");
    }
  }

  const copied = status === "copied";

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
        <span ref={addressRef} className="text-xl text-text/90 select-all sm:text-2xl">
          {SITE.contact.email}
        </span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex min-h-11 items-center gap-2 rounded-md px-3 text-base font-medium text-text/80 transition-colors hover:bg-bg-hover hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text"
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
          {copied ? CONTACT.copied : CONTACT.copy}
          <span className="sr-only"> email address</span>
        </button>
      </div>
      {/* Always rendered so screen readers register the live region; min-h stops layout shift. */}
      <p role="status" className="min-h-12 max-w-md text-base text-text/75">
        {status === "copied" && CONTACT.copiedStatus}
        {status === "manual" && CONTACT.manualStatus}
      </p>
    </div>
  );
}

function CopyIcon() {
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
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V5a2 2 0 0 1 2-2h8" />
    </svg>
  );
}

function CheckIcon() {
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
      <path d="M5 12l5 5 9-10" />
    </svg>
  );
}
