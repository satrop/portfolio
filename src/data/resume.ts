/*
 * Resume content. The page at /resume/ renders this, and printing that page
 * (or "Save as PDF") produces the downloadable CV in the same brand.
 * Copy rewritten Dec 2026 (CV thread). Edit wording here.
 */
export const resume = {
  name: "Steve Portas",
  title: "Senior Front-End Developer",
  summary:
    "Senior front-end developer with 20+ years building accessible, component-driven websites. I specialize in design systems, design tokens and CSS architecture: the foundations that let teams ship faster and stay consistent. I have severe dyslexia and Irlen syndrome, which first led me to accessibility years ago, and I've never stopped learning. It's built into everything I make from day one, not bolted on at the end. I use Claude daily to move faster, and I'm the human check that keeps the output accessible. After two decades in agencies, I'm looking for a fully remote, in-house role at a mission-driven organization, working US Eastern hours.",
  skills: [
    { group: "Design systems", items: ["Design tokens", "Component libraries", "CSS architecture", "Documentation"] },
    { group: "Accessibility", items: ["WCAG 2.1 AA", "ADA compliance", "Screen reader testing", "Keyboard UX", "Lighthouse audits"] },
    { group: "Code", items: ["HTML", "CSS / SCSS", "JavaScript (ES6+)", "TypeScript"] },
    { group: "Frameworks", items: ["Astro", "React", "Next.js", "Tailwind CSS"] },
    { group: "Tools", items: ["Git", "pnpm / npm / Yarn", "Webpack", "Gulp", "Figma", "Claude (AI-assisted development)"] },
  ],
  jobs: [
    {
      role: "Senior Front-End Developer",
      company: "Astriata",
      location: "Remote",
      dates: "Mar 2025 – present",
      points: [
        "Architected a 33-component library from scratch in Astro, SCSS and JavaScript, now the foundation for client builds including the National Customs Brokers and Forwarders Association of America and Astriata's own site.",
        "Designed a design token system that generates utility classes, color swatches and WCAG contrast checks from a single hex value, with build-time namespacing that keeps CMS styles from leaking in.",
        "Made the case for Astro as the team's core build tool on my own initiative, and led its adoption on sites for the Association of Public Health Laboratories (APHL) and the American College of Osteopathic Family Physicians (ACOFP).",
        "Moved the team from retrofitting accessibility to accessibility-first components, with WCAG compliance built in at the element level.",
        "Wrote documentation clear enough for a junior developer to onboard and contribute without support.",
        "Used Claude throughout component and documentation work to ship dramatically faster, hand-auditing every component against WCAG before release.",
      ],
    },
    {
      role: "Front-End Web Developer",
      company: "Interactive Strategies",
      location: "Remote",
      dates: "Jun 2023 – Jan 2025",
      points: [
        "Owned accessibility (WCAG 2.1 AA) on every build I worked on, catching and fixing issues before client handoff.",
        "Built CMS-driven SCSS and JavaScript components that integrated cleanly with back-end systems on major site launches, including the Association for Diagnostics & Laboratory Medicine (ADLM) and the Wilson Center, where I was one of several front-end developers.",
        "Kept sites fast and consistent across the latest two versions of every major browser.",
        "Streamlined the CSS workflow with Gulp, automating vendor prefixes and enforcing consistent stylesheets across projects.",
      ],
    },
    {
      role: "Web Development Engineer",
      company: "Ingeniux",
      location: "Walla Walla, WA",
      dates: "Feb 2016 – Jan 2023",
      points: [
        "Broke recurring visual and functional patterns into a shared component set, speeding up front-end work on every new client site.",
        "Wrote and documented the team's front-end coding standards, cutting errors and making code easier for the whole team to read.",
        "Audited and modernized legacy client sites to current ADA guidelines and HTML best practice.",
        "Found and removed manual steps in the site-build process, so launches moved faster.",
      ],
    },
    {
      role: "Web Designer & Front-End Developer",
      company: "Coffey Communications",
      location: "Walla Walla, WA",
      dates: "Feb 2013 – Feb 2016",
      points: [
        "Introduced ADA standards so every new site had clear, keyboard-accessible navigation.",
        "Used design systems and style guides to keep a consistent design language and cut custom design work.",
      ],
    },
    {
      role: "Front-End Developer",
      company: "First Call Group",
      location: "Weston-super-Mare, England",
      dates: "Jan – Aug 2012",
      points: [
        "Audited legacy HTML and led the move to modern standards, giving faster, more stable sites.",
      ],
    },
  ],
  education: [{ name: "Higher National Diploma (HND)", school: "Swindon College of Art & Design", dates: "1998 – 2001" }],
};
