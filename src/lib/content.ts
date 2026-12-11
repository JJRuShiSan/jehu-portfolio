import type { StaticImageData } from "next/image";

export const ABOUT = {
  greeting: "Hi, I am Jehu Ruiz!",
  quote:
    "A product is built layer by layer",
  role: "Computer Engineer",
  summary:
    "A Computer Engineer with experience in full-stack development, AI-powered systems, and embedded systems. Has led the design and development of full-stack applications, automated content generation platforms, and firmware-based signal generation systems. Passionate about building scalable software that solves real-world problems.",
} as const;

export const CONTACT = {
  eyebrow: "Contact",
  heading: "Want to build something together?",
  lead: "Reach out. I'd love to hear what you're working on.",
  emailCta: "Email me",
  copy: "Copy",
  copied: "Copied",
  copiedStatus: "Email address copied to clipboard.",
  manualStatus: "Couldn't copy automatically. The address is selected, so you can copy it yourself.",
} as const;

export type EntryLink = { label: string; href: string };

/** One Experience or Projects card. Optional fields simply don't render when left out. */
export type Entry = {
  /** Stable slug: React key and pagination target. */
  id: string;
  /** Required. Project name or job title. */
  title: string;
  /** "Role · Organisation" (experience) or project type (e.g. "Thesis project"). */
  meta?: string;
  /** e.g. "Mar 2025 – Aug 2025". */
  period?: string;
  /** Required. 280 characters or fewer, so the card never outgrows the viewport. */
  summary: string;
  /** Up to 3 concrete outcomes. */
  highlights?: readonly string[];
  /** Tech used. */
  tags?: readonly string[];
  /** A real screenshot (static import from src/assets). No stock or placeholder images. */
  image?: { src: StaticImageData; alt: string };
  /** Repo, demo, case study. Two at most. */
  links?: readonly EntryLink[];
};

// Placeholders until the real content is in.
export const EXPERIENCE: readonly Entry[] = [
  {
    id: "experience-1",
    title: "Role title",
    meta: "Role · Organisation",
    period: "Start – End",
    summary: "One or two sentences on what you built and what changed because of it.",
  },
];

export const PROJECTS: readonly Entry[] = Array.from({ length: 5 }, (_, i) => ({
  id: `project-${i + 1}`,
  title: `Project title ${i + 1}`,
  meta: "Project type",
  summary: "One or two sentences on the problem, what you built, and the result.",
  tags: ["Tech", "Tech"],
}));
