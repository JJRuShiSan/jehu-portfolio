import { cacheLife } from "next/cache";
import { SITE } from "@/lib/site";

/**
 * cacheComponents forbids new Date() in a Server Component's render; a cached function is the documented fix.
 * Refreshed daily, which is plenty for a year (the default profile would revalidate the page every 15 min).
 */
async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await currentYear();

  return (
    <footer className="border-t border-button-border bg-bg text-text">
      <p className="mx-auto max-w-6xl px-4 py-6 text-center text-sm text-text/70 sm:px-6">
        © {year} {SITE.name}
      </p>
    </footer>
  );
}
