# craigmcnaughton portfolio — session notes

## Completed (2026-05-02)

- Audited all `portfolio__attributes` badge lists in `src/pages/index.html` against actual project `package.json` files
- Updated badges for 6 projects:
  - **currency**: Webpack → Vite; removed Sass (no SCSS in project)
  - **markdown**: Gulp → Vite; JavaScript → TypeScript
  - **unixtime**: Tailwind CSS → FontAwesome (Tailwind not in package.json)
  - **colours**: Full stack refresh — replaced HTML5/CSS3/JS/Nunjucks/Gulp with React/TypeScript/Sass/Vite
  - **words**: Gulp → Vite
  - **order**: HTML5/JavaScript → React/TypeScript

## Completed (2026-05-20)

- Added **sudoku** portfolio section to `src/pages/index.html` as the last entry
  - Description: browser-based Sudoku game, four difficulty levels, pencil marks, undo, hints, timer
  - Tech badges: TypeScript, Vite, Vitest
  - Screenshot: `src/img/sudoku.png` added
- Removed all `section--alt` from individual `<section>` elements — `<main class="sections--alternating">` handles the alternating pattern via CSS; per-section modifier was redundant

## Completed (2026-10-15)

- Added `/.well-known/security.txt` (RFC 9116): source in `src/well-known/`, copied by the `well-known` gulp task
- Contact is `security@craigmcn.com` (covered by the Fastmail `*@craigmcn.com` catch-all)

## Completed (2026-12-08)

- Added CI (`.github/workflows/test.yml`): `npm ci` → `npm run build` → `npm run check:proxies`, on PRs, weekly (Mon 06:17 UTC) and manually
- `scripts/check-proxies.mjs` fetches the Netlify origin of every `/<app>/*` rule in `netlify.toml` and fails on any non-2xx

## Completed (2026-12-13)

- Added **stimulus-snippets** as the second portfolio section, after Albert CSS (links to stimulus-snippets.dev, not a proxied app), with a 2560×1440 screenshot in `src/img/`
  - Tech badges: Stimulus, Rails, JavaScript, Astro, Vitest
- Reordered the portfolio: Albert CSS, stimulus-snippets, currency, colours, unixtime, markdown, order, math-tiles, number-magic, sudoku, words, cryptogram
- Added **Queen Bee** and **Wordle Helper** at the end (React, TypeScript, Vite, Vitest), with 2560×1440 screenshots of the live apps with an example puzzle entered
- Resume: stimulus-snippets.dev added to Projects and Portfolio; skills gained Hotwire (Turbo, Stimulus), Vitest, Playwright and axe-core

## Next / In Progress

- None

## Key Decisions

- Kept **AWS badge on currency** — project uses a custom AWS API Gateway reverse proxy for an HTTP-only exchange rate API
- Replaced HTML5/JavaScript with React/TypeScript for projects that had fully migrated (colours, order) rather than adding alongside the old badges
- Dropped `section--alt` per-section modifier in favour of the parent `sections--alternating` class — cleaner, single source of truth for the alternating style
  - The image side follows it too: `.sections--alternating > .portfolio:nth-of-type(even)` in `src/styles/index.css` uses the same selector albertcss shades with. The old `.section--alt.portfolio` rule silently stopped matching when the classes were removed
- **security.txt served by Netlify, not Cloudflare** — Cloudflare's Security.txt feature only works on proxied hostnames, and apex/`www` are DNS-only to Netlify. Ignore Cloudflare's "Security.txt not configured" alert
- **Renew `Expires` in security.txt before 2027-10-01** — RFC 9116 says it should be under a year out; a stale file is treated as invalid

- **Proxy check skips non-app rules** — `/assets/*` (CDN) and `/api/exchange-rates/*` only serve specific paths, so their root 404s by design; the check covers single-segment `/<app>/*` rules to `*.netlify.app`
- **Weekly CI run matters here** — a proxied app's Netlify site can vanish with no change in this repo; the schedule catches that

## Open Questions

- None currently
