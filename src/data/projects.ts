import type { Project, ProjectGroup } from "@/types";

export const groupMeta: Record<ProjectGroup, { label: string }> = {
  web: { label: "Web Applications" },
  desktop: { label: "Desktop Applications" },
  "automation-ai": { label: "Automation & AI" },
  interactive: { label: "Interactive Applications" },
};

/**
 * `languageStats` are the repository language percentages reported by GitHub.
 * They describe code in the repository, not personal proficiency.
 * Each set must total 100 (checked at build time in lib/integrity.ts).
 * Replace `image` with a real screenshot whenever you have one.
 */
export const projects: Project[] = [
  {
    slug: "homehub",
    name: "HomeHub",
    alias: "Multi-country rental marketplace",
    summary:
      "Rental marketplace that connects tenants directly with landlords, with multi-currency listings, location search and property verification.",
    description:
      "HomeHub is a multi-country rental marketplace that connects tenants directly with landlords, cutting out unnecessary agent costs and making property discovery easier. Tenants and landlords register with multi-country profiles, landlords list and manage properties in several currencies from a dashboard, and tenants browse, search by location and discover nearby homes. Property verification and listing moderation workflows sit behind the listings. Built in collaboration with Courage, founder of ScottyHub, to turn his product vision into a working platform.",
    group: "web",
    featured: true,
    technologies: ["React", "TypeScript", "Vite", "Node.js", "Express.js", "PostgreSQL", "Drizzle ORM", "Clerk"],
    languageStats: [
      { name: "TypeScript", percent: 96.5 },
      { name: "JavaScript", percent: 2 },
      { name: "Other", percent: 1.5 },
    ],
    // Card and project-page image: a themed placeholder. Real screenshots go in `screenshots` below.
    image: {
      src: "/images/projects/homehub-placeholder.svg",
      alt: "Placeholder preview for the HomeHub project",
      width: 640,
      height: 360,
    },
    screenshots: [
      {
        src: "/images/projects/homehub.png",
        alt: "Screenshot of the HomeHub explore page showing a verified property listing, search, near-me and filter controls",
        width: 1366,
        height: 768,
        caption: "HomeHub's explore page: search, near-me and filters above a verified property listing.",
      },
    ],
    github: "https://github.com/active-X1/home-hub",
    live: "https://home.scottyhub.co.zw/",
    problem:
      "Renters often pay agents just to find a home, and landlords struggle to reach tenants directly. HomeHub puts both sides on one platform.",
    caseStudy: [
      {
        heading: "The goal",
        body: [
          "Finding a rental usually means going through an agent, and paying for it. HomeHub lets a tenant find and contact a landlord directly, and lets a landlord list a property and reach tenants without an agent in between.",
        ],
      },
      {
        heading: "What I built",
        body: [
          "A two-sided marketplace. Tenants browse and search listings by location, including homes near them. Landlords register, list properties in their own currency and manage them from a dashboard. Profiles are multi-country, so one platform serves renters and landlords in different countries.",
        ],
      },
      {
        heading: "Keeping listings trustworthy",
        body: [
          "Renting directly only works if people can trust what they see. Property verification and listing moderation workflows sit behind the listings, so homes can be checked and verified ones are marked as such.",
        ],
      },
      {
        heading: "Working with the founder",
        body: [
          "HomeHub began as Courage Maposa's product vision. As founder of ScottyHub, he brought the idea and I worked with him to turn it into a working platform. He described the result as beyond what he expected.",
        ],
      },
      {
        heading: "How it is built",
        body: [
          "React, TypeScript and Vite on the front end; Node.js and Express.js on the server; PostgreSQL with Drizzle ORM for data; and Clerk for authentication.",
        ],
      },
    ],
    features: [
      "Tenant and landlord registration",
      "Multi-country user profiles",
      "Multi-currency property listings",
      "Property discovery and browsing",
      "Location-based and nearby property search",
      "Landlord dashboard and property management",
      "Property verification workflows",
      "Listing moderation",
      "Authentication and account management",
    ],
    related: ["student-hub", "socialvault", "bridge-model-academy"],
  },
  {
    slug: "socialvault",
    name: "SocialVault",
    alias: "Social post archiver",
    summary:
      "Self-hosted app that saves posts, images and videos from social links, with a FastAPI job queue and an installable Next.js web app.",
    description:
      "SocialVault 2.0 is a personal archiving app. Paste a link from TikTok, Instagram, Facebook, Threads, LinkedIn, X or Pinterest and a FastAPI backend queues the job, extracts the post, stores the media and its metadata, and shows live status in a Next.js web app. Text posts are kept as a clean card that can be exported as an image, media is saved to a searchable library with thumbnails, and the installable PWA can hand files to the phone's share sheet. It runs with Docker Compose and has a pytest suite and a GitHub Actions pipeline.",
    group: "web",
    featured: true,
    technologies: ["Python", "FastAPI", "TypeScript", "Next.js", "React", "Tailwind CSS", "SQLite", "yt-dlp", "Docker", "pytest"],
    languageStats: [
      { name: "Python", percent: 47.7 },
      { name: "TypeScript", percent: 46.3 },
      { name: "JavaScript", percent: 3.6 },
      { name: "CSS", percent: 1.3 },
      { name: "Dockerfile", percent: 1.1 },
    ],
    image: {
      src: "/images/projects/socialvault-placeholder.svg",
      alt: "Placeholder preview for the SocialVault project",
      width: 640,
      height: 360,
    },
    screenshots: [
      {
        src: "/images/projects/socialvault.png",
        alt: "Screenshot of the SocialVault home screen with a link field, save buttons and recent saves",
        width: 1366,
        height: 768,
        caption: "SocialVault's quick-save screen with the link field and the most recent saves.",
      },
    ],
    github: "https://github.com/active-X1/social-vault",
    problem:
      "Posts disappear, and saving them by hand means screenshots and scattered downloads. SocialVault keeps them in one searchable library you control.",
    scope:
      "A single-user tool with no login, meant to run privately. There are no official download APIs for these platforms, so extraction relies on public pages and yt-dlp and can need updating when a platform changes.",
    features: [
      "Quick Save screen with recent saves",
      "Background job queue with live status",
      "Support for TikTok, Instagram, Facebook, Threads, LinkedIn, X and Pinterest links",
      "Extractor strategies tried in order (yt-dlp, OpenGraph, fxtwitter for X)",
      "Text posts saved as cards you can export as images",
      "Paginated, searchable library with thumbnails",
      "Installable PWA with an offline page and Android share target",
      "Docker Compose setup, pytest tests and CI",
    ],
    related: ["homehub", "cyrusbot", "student-hub"],
  },
  {
    slug: "bridge-model-academy",
    name: "Bridge Model Academy",
    alias: "School website and installable PWA",
    summary:
      "School website built as an installable, offline-capable progressive web app, with events, a blog, a gallery and an admin area.",
    description:
      "A website for Bridge Model Academy built as an installable progressive web application. Visitors get a school homepage, events, a blog with announcements, an about section and a gallery, with a light and dark theme. The app can be installed on a phone or computer and viewed offline, and an administrative interface manages student, teacher, post and event records.",
    group: "web",
    technologies: ["React", "TypeScript", "Vite", "CSS", "Vite PWA"],
    languageStats: [
      { name: "TypeScript", percent: 76.5 },
      { name: "CSS", percent: 22.5 },
      { name: "HTML", percent: 1 },
    ],
    image: {
      src: "/images/projects/bridge-model-academy-placeholder.svg",
      alt: "Placeholder preview for the Bridge Model Academy project",
      width: 640,
      height: 360,
    },
    github: "https://github.com/active-X1/bridge-model-academy",
    live: "https://bridgemodelacademy.vercel.app",
    problem:
      "A school needs a public website that parents can open on any phone, even with a weak connection, and a simple way for staff to keep its records and posts up to date.",
    scope:
      "Records are stored in the browser's local storage on the device that added them, so this is a school website with administrative features rather than a cloud-synchronised school management system. The admin password is checked in the browser, so it hides the admin view but is not server-side security. Adding and editing are disabled offline; viewing works offline.",
    features: [
      "School homepage",
      "Events",
      "Blog and announcements",
      "About section",
      "Gallery",
      "Student and teacher management (administrative interface)",
      "Light and dark theme switching",
      "Installable PWA",
      "Offline viewing",
    ],
    related: ["homehub", "student-hub", "campus-desk"],
  },
  {
    slug: "student-hub",
    name: "Student Hub",
    progress: 80,
    summary: "Progressive web app for student collaboration and academic management.",
    description:
      "A progressive web application for student collaboration and academic management within a Computer Science department.",
    group: "web",
    featured: true,
    technologies: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "PostgreSQL"],
    languageStats: [
      { name: "JavaScript", percent: 86.2 },
      { name: "CSS", percent: 8.4 },
      { name: "HTML", percent: 4.1 },
      { name: "PLpgSQL", percent: 1.3 },
    ],
    // Card and project-page image: a themed placeholder. Real screenshots go in `screenshots` below.
    image: {
      src: "/images/projects/student-hub-placeholder.svg",
      alt: "Placeholder preview for the Student Hub project",
      width: 640,
      height: 360,
    },
    screenshots: [
      {
        src: "/images/projects/student-hub.png",
        alt: "Screenshot of the Student Hub web application",
        width: 1348,
        height: 684,
      caption: "The Student Hub progressive web app for student collaboration and academic management.",
      },
    ],
    github: "https://github.com/active-X1/student-hub",
    problem:
      "Students in a department need one place to follow academic announcements, read department feeds and manage assignments.",
    features: [
      "Student authentication",
      "Academic announcements",
      "Department feeds",
      "Hashtag-based feed search",
      "Private assignments",
      "Department-published assignments",
      "Administrative dashboard",
      "Progressive Web App architecture",
    ],
    related: ["elite-ballers-fc", "campus-desk", "cyrusbot"],
  },
  {
    slug: "elite-ballers-fc",
    name: "Elite Ballers FC",
    summary: "Mobile-first football club management platform with an admin dashboard.",
    description:
      "A mobile-first football club management platform built with HTML, CSS, JavaScript and Supabase.",
    group: "web",
    featured: true,
    technologies: ["HTML", "CSS", "JavaScript", "Supabase", "PostgreSQL", "Render"],
    languageStats: [
      { name: "HTML", percent: 56.6 },
      { name: "CSS", percent: 23.4 },
      { name: "JavaScript", percent: 15 },
      { name: "PLpgSQL", percent: 5 },
    ],
    // Card and project-page image: a themed placeholder. Real screenshots go in `screenshots` below.
    image: {
      src: "/images/projects/elite-ballers-fc-placeholder.svg",
      alt: "Placeholder preview for the Elite Ballers FC project",
      width: 640,
      height: 360,
    },
    screenshots: [
      {
        src: "/images/projects/elite-ballers.png",
        alt: "Screenshot of the Elite Ballers FC website",
        width: 1366,
        height: 768,
      caption: "The Elite Ballers FC football club management platform, live on Render.",
      },
    ],
    github: "https://github.com/active-X1/elite_ballers_fc",
    live: "https://elite-ballers-fc.onrender.com/",
    problem:
      "A football club needs one place to manage its players, fixtures, results, news and weekly dues, with a secure area for administrators.",
    features: [
      "Player management",
      "Fixtures",
      "Match results",
      "Club news",
      "Photo galleries",
      "Weekly dues tracking",
      "Secure administrative dashboard",
      "Supabase authentication",
      "Database and storage integration",
    ],
    related: ["student-hub", "campus-desk", "cyrusbot"],
  },
  {
    slug: "campus-desk",
    name: "Campus Desk",
    alias: "Student Management System",
    summary: "Python student management system with desktop, mobile, web and terminal interfaces.",
    description:
      "A Python-based cross-platform student management system supporting desktop, mobile, web and terminal interfaces.",
    group: "desktop",
    technologies: ["Python", "SQLite", "CSV"],
    languageStats: [{ name: "Python", percent: 100 }],
    // Card and project-page image: a themed placeholder. Real screenshots go in `screenshots` below.
    image: {
      src: "/images/projects/campus-desk-placeholder.svg",
      alt: "Placeholder preview for the Campus Desk project",
      width: 640,
      height: 360,
    },
    screenshots: [
      {
        src: "/images/projects/campus-desk.png",
        alt: "Screenshot of the Campus Desk web interface showing student statistics, a searchable student list and students by course",
        width: 1366,
        height: 768,
        caption: "The Campus Desk web interface: statistics, search and sorting, CSV export and students by course.",
      },
    ],
    github: "https://github.com/active-X1/Student-Management-System",
    problem:
      "Schools and departments need to keep student records organised, searchable and exportable, on whichever device is at hand.",
    features: [
      "Student records management",
      "Analytics",
      "Search and sorting",
      "CSV export",
      "SQLite storage",
      "Multiple application interfaces",
    ],
    related: ["student-hub", "aurora-2-number-calculator", "rock-paper-scissors"],
  },
  {
    slug: "cyrusbot",
    name: "CyrusBot",
    summary: "Modular WhatsApp automation platform built with Node.js and Baileys.",
    description: "A modular WhatsApp automation platform built with Node.js and Baileys.",
    group: "automation-ai",
    technologies: ["JavaScript", "Node.js", "Baileys", "OpenRouter", "HTML"],
    languageStats: [
      { name: "JavaScript", percent: 93.3 },
      { name: "HTML", percent: 6.7 },
    ],
    // Card and project-page image: a themed placeholder. Real screenshots go in `screenshots` below.
    image: {
      src: "/images/projects/cyrusbot-placeholder.svg",
      alt: "Placeholder preview for the CyrusBot project",
      width: 640,
      height: 360,
    },
    screenshots: [
      {
        src: "/images/projects/cyrusbot.png",
        alt: "Screenshot of the CyrusBot terminal setup offering phone-number pairing or QR code pairing",
        width: 1366,
        height: 768,
        caption: "CyrusBot's setup screen, offering pairing by phone number or by scanning a QR code in WhatsApp.",
      },
    ],
    github: "https://github.com/active-X1/CyrusBot",
    problem: "Automating conversations, group management and utilities on WhatsApp from one modular bot.",
    features: [
      "AI-powered conversations",
      "Group moderation",
      "Encryption utilities",
      "Image generation",
      "Interactive games",
      "Custom commands",
      "QR-code authentication",
      "Pairing-code authentication",
    ],
    related: ["student-hub", "elite-ballers-fc", "rock-paper-scissors"],
  },
  {
    slug: "rock-paper-scissors",
    name: "Rock Paper Scissors",
    summary: "NiceGUI game with a responsive web interface and terminal gameplay.",
    description:
      "A Python game built with NiceGUI featuring a responsive web interface and terminal gameplay.",
    group: "interactive",
    technologies: ["Python", "NiceGUI", "SVG"],
    languageStats: [{ name: "Python", percent: 100 }],
    // Card and project-page image: a themed placeholder. Real screenshots go in `screenshots` below.
    image: {
      src: "/images/projects/rock-paper-scissors-placeholder.svg",
      alt: "Placeholder preview for the Rock Paper Scissors project",
      width: 640,
      height: 360,
    },
    screenshots: [
      {
        src: "/images/projects/rps.png",
        alt: "Screenshot of the Rock Paper Scissors game",
        width: 1366,
        height: 768,
      caption: "The Rock Paper Scissors game and its responsive NiceGUI web interface.",
      },
    ],
    github: "https://github.com/active-X1/Rock-paper-scissors",
    features: [
      "Interactive gameplay",
      "Live score tracking",
      "Win streaks",
      "Keyboard shortcuts",
      "Round history",
      "Custom SVG artwork",
      "Terminal gameplay",
    ],
    related: ["maths-frenzy", "aurora-2-number-calculator", "campus-desk"],
  },
  {
    slug: "maths-frenzy",
    name: "Maths Frenzy",
    summary: "Timed mental-maths game and calculator with terminal, desktop and web interfaces.",
    description:
      "A fast-paced mental-maths game and calculator, in your terminal, on your desktop, or in your browser. Beat the clock: 20 questions, 20 seconds each, three difficulty levels and four operations. It includes a safe built-in calculator, and one game engine powers all three interfaces.",
    group: "interactive",
    technologies: ["Python", "Tkinter", "NiceGUI"],
    languageStats: [{ name: "Python", percent: 100 }],
    // Card and project-page image: a themed placeholder. Real screenshots go in `screenshots` below.
    image: {
      src: "/images/projects/maths-frenzy-placeholder.svg",
      alt: "Placeholder preview for the Maths Frenzy project",
      width: 640,
      height: 360,
    },
    screenshots: [
      {
        src: "/images/projects/maths-frenzy.png",
        alt: "Screenshot of the Maths Frenzy desktop game showing a timed question, score and calculator button",
        width: 1366,
        height: 768,
        caption: "The Maths Frenzy desktop interface mid-game, with the countdown, score and built-in calculator.",
      },
    ],
    github: "https://github.com/active-X1/Maths-Frenzy",
    problem: "Practising quick mental arithmetic with a game that adds time pressure.",
    features: [
      "Timed challenges: 20 questions, 20 seconds each",
      "Three difficulty levels",
      "Four arithmetic operations",
      "Score tracking",
      "Safe built-in calculator",
      "One game engine shared by every interface",
      "Terminal interface",
      "Desktop interface (Tkinter)",
      "Web interface (NiceGUI)",
    ],
    related: ["rock-paper-scissors", "campus-desk", "aurora-2-number-calculator"],
  },
  {
    slug: "aurora-2-number-calculator",
    name: "Aurora 2 Number Calculator",
    summary: "Python calculator with an aurora-inspired dark interface.",
    description: "A Python calculator featuring an aurora-inspired dark interface.",
    group: "desktop",
    technologies: ["Python", "Tkinter"],
    languageStats: [{ name: "Python", percent: 100 }],
    // Card and project-page image: a themed placeholder. Real screenshots go in `screenshots` below.
    image: {
      src: "/images/projects/aurora-2-number-calculator-placeholder.svg",
      alt: "Placeholder preview for the Aurora 2 Number Calculator project",
      width: 640,
      height: 360,
    },
    screenshots: [
      {
        src: "/images/projects/auroracalc.png",
        alt: "Screenshot of the Aurora 2 Number Calculator",
        width: 1366,
        height: 768,
      caption: "The Aurora 2 Number Calculator and its aurora-inspired dark interface.",
      },
    ],
    github: "https://github.com/active-X1/Aurora-2-num-calc",
    features: [
      "Six arithmetic operations",
      "Precise decimal calculations",
      "Calculation history",
      "Keyboard shortcuts",
      "Interactive terminal mode",
      "No third-party runtime dependencies",
    ],
    related: ["brightness-controller", "rock-paper-scissors", "campus-desk"],
  },
  {
    slug: "brightness-controller",
    name: "Brightness Controller",
    summary: "Lightweight Python desktop app for screen brightness, built with CustomTkinter.",
    description:
      "A lightweight Python desktop application for controlling screen brightness through a clean CustomTkinter interface.",
    group: "desktop",
    technologies: ["Python", "CustomTkinter", "screen_brightness_control"],
    languageStats: [{ name: "Python", percent: 100 }],
    // Card and project-page image: a themed placeholder. Real screenshots go in `screenshots` below.
    image: {
      src: "/images/projects/brightness-controller-placeholder.svg",
      alt: "Placeholder preview for the Brightness Controller project",
      width: 640,
      height: 360,
    },
    screenshots: [
      {
        src: "/images/projects/brightness.png",
        alt: "Screenshot of the Brightness Controller window and its About dialog running beside the source code in VS Code",
        width: 1366,
        height: 768,
        caption: "The Brightness Controller and its About dialog, running from the project's source in VS Code.",
      },
    ],
    github: "https://github.com/active-X1/brightness_controller",
    features: [
      "Brightness adjustment slider",
      "Current brightness display",
      "Monitor brightness integration",
      "Theme switching",
      "About dialog",
    ],
    related: ["aurora-2-number-calculator", "campus-desk", "rock-paper-scissors"],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function allTechnologies(list: Project[]): string[] {
  return [...new Set(list.flatMap((p) => p.technologies))].sort((a, b) => a.localeCompare(b));
}

export function formatPercent(n: number): string {
  return `${Number.isInteger(n) ? n : n.toFixed(1)}%`;
}
