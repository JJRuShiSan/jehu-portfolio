import type { StaticImageData } from "next/image";
import fesDevice from "@/assets/fes-device.png";
import cindyPoster from "@/assets/cindyscore-poster.png";
import henderPoster from "@/assets/hender-til-deg-poster.png";
import suwataPoster from "@/assets/suwata-poster.png";
import articleWorkflow from "@/assets/techflow-article-workflow.png";
import linkedinWorkflow from "@/assets/techflow-linkedin-workflow.png";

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

/** A deployed site shown across the top of a card: a poster screenshot, replaced by the live site on large screens. */
export type EntryPreview = {
  url: string;
  /** Accessible name, e.g. "Live preview of CindyScore". */
  title: string;
  /** Real screenshot of the site at about 1040×455 (the preview's shape on a large screen). First frame and fallback. */
  poster: StaticImageData;
  posterAlt: string;
};

/** A real screenshot (static import from src/assets). No stock or placeholder images. */
export type EntryImage = {
  src: StaticImageData;
  alt: string;
  /** Shown under the picture. */
  caption?: string;
  /** "contain" shows the whole picture (diagrams, screenshots); the default "cover" fills the frame. */
  fit?: "cover" | "contain";
};

/** One Experience or Projects card. Optional fields simply don't render when left out. */
export type Entry = {
  /** Stable slug: React key and pagination target. */
  id: string;
  /** Required. Project name or job title. */
  title: string;
  /** Organisation (experience) or project type (e.g. "Thesis project"). */
  meta?: string;
  /** e.g. "Mar 2025 – Aug 2025". */
  period?: string;
  /** Required. Long text is clamped with a "Read more" toggle on the card. */
  summary: string;
  /** Up to 3 concrete outcomes. */
  highlights?: readonly string[];
  /** Tech used. */
  tags?: readonly string[];
  /** Pictures stacked on the left of the card. Leave out to show an "Image coming soon" frame. */
  images?: readonly EntryImage[];
  /** Live site across the top of the card (title and Visit Site in its bar, text below). Takes the place of `images`. */
  preview?: EntryPreview;
  /** A site preview that isn't ready: the card's bar with a Visit Site button that does nothing, over an empty frame. */
  previewSoon?: boolean;
  /** No picture column at all (not even the "Image coming soon" frame); the text spans the card. */
  textOnly?: boolean;
  /** Repo, demo, case study. Two at most. */
  links?: readonly EntryLink[];
};

export const EXPERIENCE: readonly Entry[] = [
  {
    id: "freelance",
    title: "Freelance Software Developer",
    meta: "Independent",
    period: "Jun 2026 – Present",
    textOnly: true,
    summary:
      "Built websites that meet what people want by aiding them and jotting down their needs.",
    highlights: [
      "Hender til deg: built a responsive, single-page web application with cross-browser compatible UI components, translating UI/UX designs into a card-based service catalog, map-integrated request forms, and a five-stage status tracker, while structuring the frontend for integration with a Supabase backend to support request submission and service status updates.",
      "CindyScore: built a camera-based web application that tracks the progress of a user doing a Cindy workout, a timer-based workout of 5 pull-ups, 10 push-ups, and 15 squats in under 20 minutes.",
      "Suwata: built a private journaling web application using React and Next.js featuring daily journal entries, customizable mood tracking, task management with subtasks, and an integrated calendar, with Supabase authentication, PostgreSQL Row-Level Security, photo storage, and Vitest testing.",
    ],
  },
  {
    id: "techflow",
    title: "Junior Automation Engineer",
    meta: "Techflow.ai GmbH",
    period: "Jan 2026 – May 2026",
    summary:
      "Designed and developed AI-driven automation pipelines for content generation using n8n, integrating web search, source gathering, and LLM-based article production.",
    highlights: [
      "Article generator for a health-supplement client (System Developer, Feb – Mar 2026): searches the web for a topic, gathers reliable sources, and uses them as a reference base to produce well-grounded articles.",
      "LinkedIn content generator (Project Lead, Mar – Apr 2026): creates profile-tailored posts and continuously improves output quality through an integrated feedback loop.",
    ],
    tags: ["n8n", "LLMs", "AI Automation", "Prompt Engineering"],
    images: [
      {
        src: articleWorkflow,
        alt: "n8n workflow for the article generator: research with web search, an article generation chain of AI agents, a final edit and quality check, image generation, and upload.",
        caption: "Article generation workflow",
        fit: "contain",
      },
      {
        src: linkedinWorkflow,
        alt: "n8n workflow for the LinkedIn content generator: an orchestrator agent with sub-agents, skills and a knowledge base, plus approval and image steps.",
        caption: "LinkedIn content generation workflow",
        fit: "contain",
      },
    ],
  },
  {
    id: "fes-thesis",
    title: "Design and Development of a Low-Cost Functional Electrical Stimulation with Touch User Interface",
    meta: "University of San Carlos",
    period: "Jan 2025 – Dec 2025",
    summary:
      "This study presents the design and development of a low-cost and portable Functional Electrical Stimulation (FES) system that offers a Touch User Interface (TUI), replacing the current system that requires a desktop to navigate the entire system. The original system contains multiple large circuit boards, an expensive signal generator, and a text-based user interface that heavily relies on a desktop computer with specialized software, making it complicated for many who are inexperienced with navigating the system. Furthermore, it was only suitable for controlled laboratory research as it is impractical for daily clinical use. The newly developed system now uses a Raspberry Pi 4B for the TUI, a custom signal generator programmed using a Raspberry Pi Pico, together with the circuit that supplies power to the system, and a redesigned circuit in terms of size and components used, making it smaller and affordable compared to the original circuits. In terms of the performance of each circuit, the researchers ensured that each circuit could replicate the output from the original circuits, achieving the same or better output and successful finger flexion during testing. In conclusion, the circuits are redesigned to be cheaper and smaller while also making sure that the functionality remains the same, even with an intuitive TUI software, resulting in a more portable and accessible device. This study is a step toward providing stroke patients with accessible rehabilitation support, making it feasible for deployment in clinics and communities that lack rehabilitation resources.",
    images: [
      {
        src: fesDevice,
        alt: "FES device prototype: a touchscreen control unit showing the regAIn Biomedical start screen, with electrodes strapped to a forearm.",
      },
    ],
  },
];

// Projects shown in "What I've Been Working On".
export const PROJECTS: readonly Entry[] = [
  {
    id: "cindyscore",
    title: "CindyScore",
    summary:
      "A camera-based web application that tracks the progress of a user doing a Cindy workout, a timer-based workout of 5 pull-ups, 10 push-ups, and 15 squats in under 20 minutes.",
    tags: ["Next.js", "TypeScript", "MediaPipe", "Supabase", "Tailwind CSS"],
    preview: {
      url: "https://cindyscore.vercel.app/",
      title: "Live preview of CindyScore",
      poster: cindyPoster,
      posterAlt: "CindyScore home screen: the app logo above a large \"Get up, move, do Cindy\" heading.",
    },
  },
  {
    id: "suwata",
    title: "Suwata",
    summary:
      "A private journaling web app for writing daily entries, tracking moods with your own colours, managing to-dos with sub-tasks, and seeing it all on a calendar.",
    tags: ["Next.js", "TypeScript", "Supabase", "Tiptap", "Tailwind CSS"],
    preview: {
      url: "https://suwata.vercel.app/",
      title: "Live preview of Suwata",
      poster: suwataPoster,
      posterAlt:
        "Suwata home page: the Suwata logo and Sign up and Sign in buttons above the heading \"Had a blast? Suwata. Had a bad day? Suwata.\"",
    },
  },
  {
    id: "hender-til-deg",
    title: "Hender Til Deg",
    summary:
      "\u201CHender til Deg\u201D translates to \u201CHands to You\u201D. Hands to You offers practical help and care services to people who want support in their everyday lives. The goal is to help customers stay at home longer and have an easier, safer everyday life.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Resend"],
    preview: {
      url: "https://hender-til-deg.vercel.app/",
      title: "Live preview of Hender Til Deg",
      poster: henderPoster,
      posterAlt:
        "Hender Til Deg home page: the HTD logo in a navy bar above the Norwegian heading \"Trenger du hjelp i hverdagen?\" next to a heart held by two hands.",
    },
  },
];
