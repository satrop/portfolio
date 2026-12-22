# portfolio

Lives at https://satrop.github.io/portfolio/. Internal links go through `to()` in `src/data/site.ts`, so they keep the `/portfolio` part.

Steve Portas's portfolio and CV, in the "Dusk on the Levels" design. Astro, plain CSS, very little JavaScript.

- `npm run dev`: local dev server
- `npm run build`: static build to `dist/`
- `npm run pdf`: with `npm run preview` running, prints `/resume/` to `public/steve-portas-resume.pdf` (2 pages, US Letter)
- `npm run og`: saves `scripts/og-image.html` as `public/og-image.png`, the picture shown when a link is shared (uses Chrome)

## Where things live

- Tokens (light and dark, fluid sizes): `src/styles/tokens.css`
- Shared styles, page and icon motion: `src/styles/global.css`
- Scroll motion: `src/styles/motion.css`. Add `reveal` to a block that moves as a whole, `parts` to a row that builds up piece by piece, `rule` to a block whose top line draws in, `stagger` to a parent whose items sit side by side, `after` to come in a beat later
- Site copy and projects: `src/data/site.ts`
- Resume content: `src/data/resume.ts` (the `/resume/` page and the PDF both read it)

## JavaScript, and why

CSS does everything it can. JS is only used where CSS can't:

- Theme toggle: remembers your choice (localStorage) and is applied before first paint.
- Theme icon: the click spiral, and the circle of light that grows from or shrinks into it (a same-page view transition). The hover lap is CSS.
- Stats on How I build: count up from zero when they come into view.
- Opening sequence: finds which blocks are on screen at load and gives them a start time, so they play in order after the title.
- Menu: on wide screens it opens in the header bar; on small screens it opens the native `<dialog>` as a modal, which gives focus trapping.

## Motion

All motion is off under `prefers-reduced-motion: reduce`.

- Page-to-page: cross-document view transitions (`@view-transition`), progressive.
- Scroll: headings and text rise in, rows build up piece by piece, screenshots grow, the quote lights up word by word, the closing band opens out. All CSS (`animation-timeline: view()`), inside `@supports`, so browsers without it just show the content.
- Menu: items stagger in, and closing plays it backwards. After following a link from the bar menu, the next page starts with it open and then closes it.
- Nav icons: dots placed by angle and distance (`.orbit-dot`), so moving between states swirls them.
- Hover: link underlines draw in from the left and leave to the right, screenshots go from greyscale to colour, arrows nudge up and right.
