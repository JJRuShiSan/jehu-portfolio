/**
 * Stand-in for a SitePreview whose site isn't deployed yet: same bar and an empty frame, no iframe.
 * "Visit Site" does nothing until the project has a URL (then switch the entry to `preview`).
 */
export function SitePreviewSoon({ heading }: { heading: string }) {
  return (
    <div className="relative w-full overflow-hidden rounded-lg border border-button-border bg-bg">
      <div className="flex min-h-14 items-center justify-between gap-4 bg-card-bg px-4 py-2">
        <h3 className="min-w-0 text-xl leading-tight font-medium text-balance sm:text-2xl">{heading}</h3>
        <button
          type="button"
          aria-disabled="true"
          className="inline-flex min-h-10 shrink-0 cursor-default items-center rounded-md border border-accent px-3 text-base font-semibold text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text"
        >
          Visit Site
        </button>
      </div>
      <div
        aria-hidden="true"
        className="aspect-[16/7] max-h-[55svh] w-full border-t border-button-border bg-card-bg"
      />
    </div>
  );
}
