export type ProjectGroup = "web" | "desktop" | "automation-ai" | "interactive";

/** Share of a repository's code per language, as reported by GitHub. Not a skill measure. */
export interface LanguageShare {
  name: string;
  percent: number;
}

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** "cover" (default) fills the 16:9 frame. Use "contain" for small or unusually shaped screenshots. */
  fit?: "cover" | "contain";
  /** Short description shown under the image when it is opened in the pop-up viewer. */
  caption?: string;
}

export interface Project {
  slug: string;
  name: string;
  /** Longer official name when the display name is a product name. */
  alias?: string;
  /** One or two lines for cards. */
  summary: string;
  /** Overview paragraph for the case study. */
  description: string;
  group: ProjectGroup;
  featured?: boolean;
  /** How complete the project is, 0-100. Leave out (or 100) for a finished project. */
  progress?: number;
  /** Languages, frameworks, services and tools, in display order. */
  technologies: string[];
  /** GitHub language statistics. Omit when not available. */
  languageStats?: LanguageShare[];
  /** Real screenshot. Leave out to show the themed placeholder. */
  image?: ProjectImage;
  /** Additional screenshots for the case study. */
  screenshots?: ProjectImage[];
  github?: string;
  live?: string;
  problem?: string;
  /** Honest note on what the project is and is not (storage model, security scope, integrations). Shown on the project page. */
  scope?: string;
  /** Optional longer write-up. Each section is a heading with one or more paragraphs. */
  caseStudy?: { heading: string; body: string[] }[];
  features: string[];
  related?: string[];
}

export type Proficiency = "core" | "good";

export type FallbackIcon =
  | "database"
  | "monitor"
  | "file"
  | "braces"
  | "plug"
  | "terminal"
  | "sparkles"
  | "bot"
  | "cloud"
  | "code";

export interface Technology {
  id: string;
  name: string;
  /** simple-icons export names, tried in order. */
  iconKeys: string[];
  fallback?: FallbackIcon;
  /** Only set where I am confident: "core" or "good". Never invent one. */
  proficiency?: Proficiency;
  /** Names as they appear in project `technologies`, used to find the projects that use it. */
  projectKeys: string[];
  note?: string;
}

export interface TechCategory {
  id: string;
  name: string;
  items: Technology[];
}

export interface TimelineItem {
  /** Only set when the date is known and supported. */
  date?: string;
  title: string;
  description: string;
  status: "done" | "current" | "next";
}

export type GalleryCategory = "screenshots" | "previews" | "milestones" | "setup" | "redesigns";

export interface GalleryEntry {
  id: string;
  title: string;
  description: string;
  category: GalleryCategory;
  image: ProjectImage;
  date?: string;
  projectSlug?: string;
  href?: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issued: string;
  credentialId?: string;
  verifyUrl?: string;
  image?: ProjectImage;
  skills: string[];
}

export interface Review {
  id: string;
  name: string;
  role?: string;
  organization?: string;
  /** 1-5. Leave out when the reviewer did not give a star rating, so none is invented. */
  rating?: number;
  message: string;
  /** Shown in small print under the quote, for example to say it is written up from spoken feedback. */
  note?: string;
  date: string;
  projectSlug?: string;
}

/** A visitor comment on a review. Only approved comments are ever shown. */
export interface ReviewComment {
  id: string;
  name: string;
  message: string;
  createdAt: string;
}

export type BlogCategory =
  | "Engineering / Personal Journey"
  | "Engineering / Debugging"
  | "Python"
  | "Web Development"
  | "Backend Engineering"
  | "AI and Agentic Systems"
  | "Project Case Studies"
  | "Developer Journey";

export interface BlogPost {
  slug: string;
  title: string;
  subtitle?: string;
  date: string;
  category: BlogCategory;
  excerpt: string;
  cover?: string;
  coverAlt?: string;
  /** Project slugs mentioned in the article. */
  projects: string[];
  readingMinutes: number;
  content: string;
}

export type SocialId = "github" | "linkedin" | "x" | "whatsapp";

export interface SocialLink {
  id: SocialId;
  label: string;
  href: string;
}
