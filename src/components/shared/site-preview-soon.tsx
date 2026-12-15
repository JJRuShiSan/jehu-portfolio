/** Stand-in for a SitePreview whose site isn't deployed yet: same bar and frame, no link and no iframe. */
export function SitePreviewSoon({ heading }: { heading: string }) {
  return (
    <div className="relative w-full overflow-hidden rounded-lg border border-button-border bg-bg">
      <div className="flex min-h-14 items-center justify-between gap-4 bg-card-bg px-4 py-2">
        <h3 className="min-w-0 text-xl leading-tight font-medium text-balance sm:text-2xl">{heading}</h3>
        <p className="inline-flex min-h-10 shrink-0 items-center rounded-md border border-dashed border-button-border px-3 text-base text-text/70 italic">
          Coming soon
        </p>
      </div>
      <div
        aria-hidden="true"
        className="grid aspect-[16/7] max-h-[55svh] w-full place-items-center border-t border-button-border bg-card-bg text-lg text-text/60 italic"
      >
        Live preview coming soon
      </div>
    </div>
  );
}
