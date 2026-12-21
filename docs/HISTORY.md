# History

Dated write-ups of past work, moved out of CLAUDE.md so it stays current-state only. Newest last.

## 2026-05-02

- Audited all `portfolio__attributes` badge lists in `src/pages/index.html` against actual project `package.json` files
- Updated badges for 6 projects:
  - **currency**: Webpack → Vite; removed Sass (no SCSS in project)
  - **markdown**: Gulp → Vite; JavaScript → TypeScript
  - **unixtime**: Tailwind CSS → FontAwesome (Tailwind not in package.json)
  - **colours**: Full stack refresh — replaced HTML5/CSS3/JS/Nunjucks/Gulp with React/TypeScript/Sass/Vite
  - **words**: Gulp → Vite
  - **order**: HTML5/JavaScript → React/TypeScript

## 2026-05-20

- Added **sudoku** portfolio section to `src/pages/index.html` as the last entry
  - Description: browser-based Sudoku game, four difficulty levels, pencil marks, undo, hints, timer
  - Tech badges: TypeScript, Vite, Vitest
  - Screenshot: `src/img/sudoku.png` added
- Removed all `section--alt` from individual `<section>` elements — `<main class="sections--alternating">` handles the alternating pattern via CSS; per-section modifier was redundant

## 2026-10-15

- Added `/.well-known/security.txt` (RFC 9116): source in `src/well-known/`, copied by the `well-known` gulp task
- Contact is `security@craigmcn.com` (covered by the Fastmail `*@craigmcn.com` catch-all)

## 2026-12-08

- Added CI (`.github/workflows/test.yml`): `npm ci` → `npm run build` → `npm run check:proxies`, on PRs, weekly (Mon 06:17 UTC) and manually
- `scripts/check-proxies.mjs` fetches the Netlify origin of every `/<app>/*` rule in `netlify.toml` and fails on any non-2xx

## 2026-12-13

- Added **stimulus-snippets** as the second portfolio section, after Albert CSS (links to stimulus-snippets.dev, not a proxied app), with a 2560×1440 screenshot in `src/img/`
  - Tech badges: Stimulus, Rails, JavaScript, Astro, Vitest
- Reordered the portfolio: Albert CSS, stimulus-snippets, currency, colours, unixtime, markdown, order, math-tiles, number-magic, sudoku, words, cryptogram
- Added **Queen Bee** and **Wordle Helper** at the end (React, TypeScript, Vite, Vitest), with 2560×1440 screenshots of the live apps with an example puzzle entered
- Resume: stimulus-snippets.dev added to Projects and Portfolio; skills gained Hotwire (Turbo, Stimulus), Vitest, Playwright and axe-core

## 2026-12-21

- Rewrote the resume to lead with outcomes and to match the Word/PDF version
  - New summary (React/TypeScript on Rails, team lead, accessibility, documentation) ending with the Animikii results
  - Dropped the Selected Engineering Achievements section and its `achievements.json`/macro: it repeated the Animikii bullets
  - Job bullets now carry numbers (LMS ~1,000 learners/week, team of 3, Rails 3 → 7 in 3 months with ~200 tests, UVic ~100 tests)
  - Expanded Additional Earlier Experience (USask 2009–2011, self-employed/Externalgateway, CIBC 2001–2008)
  - Skills gained Documentation and Languages (English, French) lines
  - JSON-LD: `jobTitle` is "Senior Software Developer", `worksFor` removed (Animikii ended December 2026), `knowsLanguage` added
- Split CLAUDE.md: dated write-ups moved here
