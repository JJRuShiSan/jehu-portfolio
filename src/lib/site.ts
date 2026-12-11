export const SITE = {
  name: "Jehu Lyndon J. Ruiz",
  displayName: "JEHU LYNDON J. RUIZ",
  shortName: "JEHU RUIZ",
  contact: {
    email: "jehujjru@gmail.com",
  },
} as const;

export type SectionId = "intro" | "about" | "experience" | "projects" | "contact";

export type NavItem = { label: string; id: SectionId };

/** One-page site: each tab scrolls to the section with this id. The intro has no tab. */
export const NAV_ITEMS: readonly NavItem[] = [
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
];

/** Every section on the page, top to bottom: the intro, then the tabbed sections. */
export const PAGE_SECTIONS: readonly SectionId[] = ["intro", ...NAV_ITEMS.map((item) => item.id)];

export type SectionTone = "dark" | "light";

/**
 * Bands alternate in PAGE_SECTIONS order: intro dark, about light, experience dark, ...
 * Light bands (#7a7975) only reach ~3.7:1, so text placed directly on them must be large
 * (>= 24px) and full opacity. Smaller body text goes in a Card. See TONES in section.tsx.
 */
export function sectionTone(id: SectionId): SectionTone {
  const index = PAGE_SECTIONS.indexOf(id);
  return index % 2 === 0 ? "dark" : "light";
}
