# satrop.github.io

Steve Portas's portfolio and CV, in the "Dusk on the Levels" design. Astro, plain CSS, very little JavaScript.

- `npm run dev`: local dev server
- `npm run build`: static build to `dist/`
- `npm run pdf`: with `npm run preview` running, prints `/resume/` to `public/steve-portas-resume.pdf` (2 pages, US Letter)

## Where things live

- Tokens (light and dark, fluid sizes): `src/styles/tokens.css`
- Shared styles, page and icon motion: `src/styles/global.css`
- Scroll motion: `src/styles/motion.css` (add `reveal` to anything that should rise in, `stagger` to its parent if items sit side by side)
- Site copy and projects: `src/data/site.ts` (lorem ipsum marks copy still to write)
- Resume content: `src/data/resume.ts` (the `/resume/` page and the PDF both read it)

## JavaScript, and why

CSS does everything it can. JS is only used where CSS can't:

- Theme toggle: remembers your choice (localStorage) and is applied before first paint.
- Theme icon: the click spiral, and the circle of light that grows from or shrinks into it (a same-page view transition). The hover lap is CSS.
- Menu: on wide screens it opens in the header bar; on small screens it opens the native `<dialog>` as a modal, which gives focus trapping.

## Motion

All motion is off under `prefers-reduced-motion: reduce`.

- Page-to-page: cross-document view transitions (`@view-transition`), progressive.
- Scroll: headings and rows rise in, screenshots grow, the quote lights up word by word, the closing band opens out. All CSS (`animation-timeline: view()`), inside `@supports`, so browsers without it just show the content.
- Menu: items stagger in, and closing plays it backwards. After following a link from the bar menu, the next page starts with it open and then closes it.
- Nav icons: dots placed by angle and distance (`.orbit-dot`), so moving between states swirls them.
- Hover: screenshots go from greyscale to colour, arrows nudge up and right.
