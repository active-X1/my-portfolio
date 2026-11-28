import type { GalleryEntry } from "@/types";

/** Labels for each gallery category. The gallery only shows filter buttons for categories that have entries. */
export const galleryCategories = {
  screenshots: "Screenshots",
  previews: "Project previews",
  milestones: "Milestones",
  setup: "Development setup",
  redesigns: "Redesigns",
} as const;

/**
 * One entry per project. Real screenshots are "screenshots"; projects that only have a placeholder are
 * "previews". When you get a real screenshot, switch the entry's image and category.
 */
export const gallery: GalleryEntry[] = [
  {
    id: "homehub",
    title: "HomeHub",
    description: "The rental marketplace's explore page with search, near-me and filters.",
    category: "screenshots",
    image: {
      src: "/images/projects/homehub.png",
      alt: "Screenshot of the HomeHub explore page",
      width: 1366,
      height: 768,
    },
    projectSlug: "homehub",
  },
  {
    id: "socialvault",
    title: "SocialVault",
    description: "The quick-save screen with the link field and recent saves.",
    category: "screenshots",
    image: {
      src: "/images/projects/socialvault.png",
      alt: "Screenshot of the SocialVault home screen",
      width: 1366,
      height: 768,
    },
    projectSlug: "socialvault",
  },
  {
    id: "bridge-model-academy",
    title: "Bridge Model Academy",
    description: "Preview placeholder. A real screenshot will replace it.",
    category: "previews",
    image: {
      src: "/images/projects/bridge-model-academy-placeholder.svg",
      alt: "Placeholder preview for the Bridge Model Academy project",
      width: 640,
      height: 360,
    },
    projectSlug: "bridge-model-academy",
  },
  {
    id: "student-hub",
    title: "Student Hub",
    description: "The progressive web app for student collaboration and academic management.",
    category: "screenshots",
    image: {
      src: "/images/projects/student-hub.png",
      alt: "Screenshot of the Student Hub web application",
      width: 1348,
      height: 684,
    },
    projectSlug: "student-hub",
  },
  {
    id: "elite-ballers-fc",
    title: "Elite Ballers FC",
    description: "The football club management platform, live on Render.",
    category: "screenshots",
    image: {
      src: "/images/projects/elite-ballers.png",
      alt: "Screenshot of the Elite Ballers FC website",
      width: 1366,
      height: 768,
    },
    projectSlug: "elite-ballers-fc",
  },
  {
    id: "rock-paper-scissors",
    title: "Rock Paper Scissors",
    description: "The NiceGUI game with its responsive web interface.",
    category: "screenshots",
    image: {
      src: "/images/projects/rps.png",
      alt: "Screenshot of the Rock Paper Scissors game",
      width: 1366,
      height: 768,
    },
    projectSlug: "rock-paper-scissors",
  },
  {
    id: "aurora-2-number-calculator",
    title: "Aurora 2 Number Calculator",
    description: "The calculator with its aurora-inspired dark interface.",
    category: "screenshots",
    image: {
      src: "/images/projects/auroracalc.png",
      alt: "Screenshot of the Aurora 2 Number Calculator",
      width: 1366,
      height: 768,
    },
    projectSlug: "aurora-2-number-calculator",
  },
  {
    id: "brightness-controller",
    title: "Brightness Controller",
    description: "The Brightness Controller and its About dialog, running from the project's source in VS Code.",
    category: "screenshots",
    image: {
      src: "/images/projects/brightness.png",
      alt: "Screenshot of the Brightness Controller window and its About dialog beside the source code in VS Code",
      width: 1366,
      height: 768,
    },
    projectSlug: "brightness-controller",
  },
  {
    id: "campus-desk",
    title: "Campus Desk",
    description: "The Campus Desk web interface with statistics, search and students by course.",
    category: "screenshots",
    image: {
      src: "/images/projects/campus-desk.png",
      alt: "Screenshot of the Campus Desk web interface",
      width: 1366,
      height: 768,
    },
    projectSlug: "campus-desk",
  },
  {
    id: "cyrusbot",
    title: "CyrusBot",
    description: "The CyrusBot setup screen, pairing by phone number or QR code.",
    category: "screenshots",
    image: {
      src: "/images/projects/cyrusbot.png",
      alt: "Screenshot of the CyrusBot terminal setup",
      width: 1366,
      height: 768,
    },
    projectSlug: "cyrusbot",
  },
  {
    id: "maths-frenzy",
    title: "Maths Frenzy",
    description: "The Maths Frenzy desktop game mid-round.",
    category: "screenshots",
    image: {
      src: "/images/projects/maths-frenzy.png",
      alt: "Screenshot of the Maths Frenzy desktop game",
      width: 1366,
      height: 768,
    },
    projectSlug: "maths-frenzy",
  },
];
