import aphl from "../assets/work/aphl.jpg";
import adlm from "../assets/work/adlm.jpg";
import acofp from "../assets/work/acofp.jpg";
import wilson from "../assets/work/wilson.jpg";

/* The site lives in a folder (`base` in astro.config.mjs), so internal links go through this. */
export const to = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, "") + path;

export const contact = {
  email: "satrop.io@icloud.com",
  linkedin: "https://www.linkedin.com/in/steven-portas/",
  github: "https://github.com/satrop",
  resumePdf: to("/steve-portas-resume.pdf"),
};

export const nav = [
  { label: "Home", href: to("/") },
  { label: "Work", href: to("/work/") },
  { label: "How I build", href: to("/how-i-build/") },
  { label: "About", href: to("/about/") },
  { label: "Resume", href: to("/resume/") },
];

/* Placeholder copy until the content pass. */
export const lorem = {
  l1: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  l2: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  l3: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  short: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
};

export type Project = {
  title: string;
  employer: string;
  blurb: string;
  url?: string;
  image?: ImageMetadata;
  alt?: string;
  layout?: "split" | "full";
};

/* Order matters: rows alternate image left / text left, the "full" row spans. */
export const featured: Project[] = [
  {
    title: "APHL",
    employer: "Astriata",
    blurb: "The Association of Public Health Laboratories, the people behind the labs that keep communities safe. Built in Astro and SCSS. [WHAT YOU DID]",
    url: "https://aphl.org/",
    image: aphl,
    alt: "APHL home page",
  },
  {
    title: "ADLM",
    employer: "Interactive Strategies",
    blurb: "The Association for Diagnostics and Laboratory Medicine, a global community of lab professionals. Built with Twig, SCSS and jQuery. [WHAT YOU DID]",
    url: "https://myadlm.org/",
    image: adlm,
    alt: "ADLM home page",
  },
  {
    title: "Family Physicians DO More",
    employer: "Astriata",
    blurb: "A campaign site for ACOFP, inviting students into osteopathic family medicine. Built in Astro and SCSS. [WHAT YOU DID]",
    url: "https://acofp.org/family-physicians-do-more",
    image: acofp,
    alt: "Family Physicians DO More campaign page",
    layout: "full",
  },
  {
    title: "Wilson Center",
    employer: "Ingeniux",
    blurb: "A nonpartisan forum on global affairs, with years of research to keep findable. Built with Twig, SCSS and jQuery. [WHAT YOU DID]",
    url: "https://www.wilsoncenter.org/",
    image: wilson,
    alt: "Wilson Center home page",
  },
  {
    title: "A component library",
    employer: "Astriata, 2025 to now",
    blurb: "28 Astro components and the design tokens behind them, documented so the whole team can use them.",
  },
];

export const services = [
  { t: "Design systems and tokens", d: "Component libraries and the token sets behind them, documented so the whole team uses them." },
  { t: "Accessibility from day one", d: "WCAG 2.2 AA built in from the first commit, checked by hand with a keyboard and a screen reader." },
  { t: "Front-end builds", d: "Fast, sturdy sites in Astro and React, with plain, well-structured CSS." },
  { t: "Working with designers", d: "Art-school trained, so I speak design and care about the details." },
];

export const steps = [
  { t: "Sketch it", d: "Start on paper. Agree the shape before any code." },
  { t: "Build it with AI", d: "AI helps me move faster through the routine parts." },
  { t: "Check it by hand", d: "Keyboard, screen reader and contrast, every time." },
  { t: "Document it", d: "Write it down so the next person can pick it up." },
];

export const moreWork = [
  { year: "2024", title: "Lorem ipsum foundation", employer: "Astriata", stack: "Astro, SCSS" },
  { year: "2023", title: "Dolor sit council", employer: "Astriata", stack: "Astro, SCSS" },
  { year: "2022", title: "Amet institute", employer: "Interactive Strategies", stack: "Twig, jQuery" },
  { year: "2021", title: "Consectetur alliance", employer: "Interactive Strategies", stack: "Twig, SCSS" },
  { year: "2019", title: "Adipiscing society", employer: "Ingeniux", stack: "HTML, SCSS" },
  { year: "2018", title: "Elit trust", employer: "Ingeniux", stack: "HTML, jQuery" },
];

export const pad2 = (n: number) => String(n).padStart(2, "0");
