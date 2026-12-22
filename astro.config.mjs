import { defineConfig } from "astro/config";

// Served from https://satrop.github.io/portfolio/
export default defineConfig({
  site: "https://satrop.github.io",
  base: "/portfolio",
  // The CSS minifier folds animation-timeline into the animation shorthand, which Chrome
  // rejects, so the built site would lose its scroll motion. The dev server doesn't show this.
  vite: { build: { cssMinify: false } },
});
