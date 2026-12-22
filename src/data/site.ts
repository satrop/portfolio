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

export type Project = {
  title: string;
  employer: string;
  blurb: string;
  url?: string;
  image?: ImageMetadata; /* without one, the row shows the component library drawing */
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
  },
];

export const services = [
  { t: "Design systems and tokens", d: "Component libraries and the token sets behind them, documented so the whole team uses them." },
  { t: "Accessibility from day one", d: "WCAG 2.2 AA built in from the first commit, checked by hand with a keyboard and a screen reader." },
  { t: "Front-end builds", d: "Fast, sturdy sites in Astro and React, with plain, well-structured CSS." },
  { t: "Working with designers", d: "Art-school trained, so I speak design and care about the details." },
];

/* d is the short version on the home page, body the full one on How I build. */
export const steps = [
  {
    t: "Start with the designer",
    d: "Let them talk me through how it should look, move and behave.",
    body: "I sit down with the designer and let them talk. How should the site behave? How should it move? I ask to see examples of the animations they have in mind, and I get them to point out the tiny details I'd otherwise miss.",
  },
  {
    t: "Get the basics rock solid",
    d: "AI pulls in the variables. I cross-check, and the designer does a QA.",
    body: "AI pulls the variables out of Figma and into a boilerplate I built to go with my component library. Then I cross-check it all, in case anything was missed or misread. I build one page that shows the colors, fonts and icons, and the designer gives it a quick QA before we go any further.",
  },
  {
    t: "Re-skin, then build what's new",
    d: "Reuse what works, and build only what's missing.",
    body: "The designers and I start from the same set of components, which we spent over a year getting ready. They skin the wireframes, and a system I built applies the new look to the code. If something needs more than a new skin, it lets me know and I build a new component.",
  },
  {
    t: "Check it by hand",
    d: "Keyboard and screen reader, on every component.",
    body: "An automated check finds and fixes the simple accessibility issues. Then I tab through to make sure the order makes sense, and listen to each component with a screen reader to make sure everything that should be read aloud is.",
  },
];

export const pad2 = (n: number) => String(n).padStart(2, "0");
