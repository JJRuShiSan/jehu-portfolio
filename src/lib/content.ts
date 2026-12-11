import type { StaticImageData } from "next/image";
import fesDevice from "@/assets/fes-device.png";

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
  /** Required. Long text is clamped with a "Read more" toggle on the card. */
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

export const EXPERIENCE: readonly Entry[] = [
  {
    id: "fes-thesis",
    title: "Design and Development of a Low-Cost Functional Electrical Stimulation with Touch User Interface",
    meta: "University of San Carlos",
    period: "Jan 2025 – Dec 2025",
    summary:
      "This study presents the design and development of a low-cost and portable Functional Electrical Stimulation (FES) system that offers a Touch User Interface (TUI), replacing the current system that requires a desktop to navigate the entire system. The original system contains multiple large circuit boards, an expensive signal generator, and a text-based user interface that heavily relies on a desktop computer with specialized software, making it complicated for many who are inexperienced with navigating the system. Furthermore, it was only suitable for controlled laboratory research as it is impractical for daily clinical use. The newly developed system now uses a Raspberry Pi 4B for the TUI, a custom signal generator programmed using a Raspberry Pi Pico, together with the circuit that supplies power to the system, and a redesigned circuit in terms of size and components used, making it smaller and affordable compared to the original circuits. In terms of the performance of each circuit, the researchers ensured that each circuit could replicate the output from the original circuits, achieving the same or better output and successful finger flexion during testing. In conclusion, the circuits are redesigned to be cheaper and smaller while also making sure that the functionality remains the same, even with an intuitive TUI software, resulting in a more portable and accessible device. This study is a step toward providing stroke patients with accessible rehabilitation support, making it feasible for deployment in clinics and communities that lack rehabilitation resources.",
    image: {
      src: fesDevice,
      alt: "FES device prototype: a touchscreen control unit showing the regAIn Biomedical start screen, with electrodes strapped to a forearm.",
    },
  },
];

// Placeholders until the real content is in.
export const PROJECTS: readonly Entry[] = Array.from({ length: 5 }, (_, i) => ({
  id: `project-${i + 1}`,
  title: `Project title ${i + 1}`,
  meta: "Project type",
  summary: "One or two sentences on the problem, what you built, and the result.",
  tags: ["Tech", "Tech"],
}));
