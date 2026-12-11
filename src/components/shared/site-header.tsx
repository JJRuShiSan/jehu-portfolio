import Image from "next/image";
import profilePic from "@/assets/profile-pic.png";
import { SITE } from "@/lib/site";
import { SiteNav } from "./site-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-button-border bg-bg text-text">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#intro"
          className="flex min-w-0 items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-text"
        >
          {/* Decorative: the name next to it already labels the link. */}
          <Image
            src={profilePic}
            alt=""
            width={40}
            height={40}
            loading="eager"
            className="size-10 shrink-0 border-2 border-text object-cover"
          />
          <span className="truncate text-lg font-semibold tracking-[0.08em] uppercase sm:text-xl">
            <span className="sm:hidden">{SITE.shortName}</span>
            <span className="hidden sm:inline">{SITE.displayName}</span>
          </span>
        </a>

        <SiteNav />
      </div>
    </header>
  );
}
