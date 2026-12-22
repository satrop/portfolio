import aphl from "../assets/work/aphl.jpg";
import adlm from "../assets/work/adlm.jpg";
import acofp from "../assets/work/acofp.jpg";
import wilson from "../assets/work/wilson.jpg";
import whitman from "../assets/work/whitman.jpg";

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
  /** Describes the image, or the one still to come. */
  alt?: string;
  layout?: "split" | "full";
};

/* Order matters: rows alternate image left / text left, the "full" row spans. */
export const featured: Project[] = [
  {
    title: "APHL",
    employer: "Astriata",
    blurb: "The Association of Public Health Laboratories, the people behind the labs that keep communities safe. I built every part of the front end in Astro and SCSS. The menu was a beast: lots of levels, full keyboard control, and it had to hold together at every screen size.",
    url: "https://aphl.org/",
    image: aphl,
    alt: "APHL home page",
  },
  {
    title: "ADLM",
    employer: "Interactive Strategies",
    blurb: "The Association for Diagnostics and Laboratory Medicine, a global community of lab professionals. I built the whole front end on my own with Twig, SCSS and jQuery. The challenge was the pace: a lot of components on a tight timeline.",
    url: "https://myadlm.org/",
    image: adlm,
    alt: "ADLM home page",
  },
  {
    title: "Family Physicians DO More",
    employer: "Astriata",
    blurb: "A campaign site for ACOFP, inviting students into osteopathic family medicine. I built all of the front end in Astro and SCSS. It's a lovely design, and the handoff was one of the best I've ever had, which made it a breeze to build.",
    url: "https://acofp.org/family-physicians-do-more",
    image: acofp,
    alt: "Family Physicians DO More campaign page",
    layout: "full",
  },
  {
    title: "Wilson Center",
    employer: "Interactive Strategies",
    blurb: "A nonpartisan forum on global affairs, with years of research to keep findable. I was one of a few front-end developers on this build, and I made many of its components, including cards and heroes, with Twig, SCSS and jQuery.",
    url: "https://www.wilsoncenter.org/",
    image: wilson,
    alt: "Wilson Center home page",
  },
  {
    title: "Whitman College",
    employer: "Ingeniux",
    blurb: "A liberal arts college in Walla Walla, Washington. I built the whole front end myself.",
    url: "https://www.whitman.edu/",
    image: whitman,
    alt: "Whitman College home page",
  },
  {
    title: "A component library",
    employer: "Astriata, 2025 to now",
    blurb: "33 Astro components, built from scratch, and the design tokens behind them. Give it one hex color and it works out the utility classes, the swatches and the contrast checks. It's documented so a junior developer can jump straight in.",
    alt: "component library docs",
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

export const pad2 = (n: number) => String(n).padStart(2, "0");
