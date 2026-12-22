# craigmcnaughton portfolio — session notes

CLAUDE.md holds current state only. Put dated write-ups of what a change or `/checkpoint` did in
[docs/HISTORY.md](docs/HISTORY.md), not here.

## Resume

- `src/pages/resume.html` plus `src/templates/data/employment.json` and `technicalSkills.json` (rendered by the macros in `src/templates/macros/`)
- **The Word document is the source of the PDF**, not this page. Craig edits it by hand and keeps the two in sync; when the web resume changes, give him the matching text to paste into Word
- The printed/PDF version must stay **within 2 pages**
- **LinkedIn is the third copy:** its text lives in `~/Documents/Resumes and Cover Letters/LinkedIn.md`, with the same facts and more room (older roles in full, first-person About). Change all three together
- Bullets lead with outcomes and use only numbers Craig has supplied: never invent figures
- Web dates use months ("October 2021 to December 2026"); Word uses years. Intentional
- The Languages skills line (English, French) is on the web page only: it was cut from Word to fit 2 pages
- No "Selected Achievements" section: the summary carries the headline results, so the bullets aren't repeated
- JSON-LD has no `worksFor` while between jobs

## Key Decisions

- Kept **AWS badge on currency** — project uses a custom AWS API Gateway reverse proxy for an HTTP-only exchange rate API
- Replaced HTML5/JavaScript with React/TypeScript for projects that had fully migrated (colours, order) rather than adding alongside the old badges
- Dropped `section--alt` per-section modifier in favour of the parent `sections--alternating` class — cleaner, single source of truth for the alternating style
  - The image side follows it too: `.sections--alternating > .portfolio:nth-of-type(even)` in `src/styles/index.css` uses the same selector albertcss shades with. The old `.section--alt.portfolio` rule silently stopped matching when the classes were removed
- **security.txt served by Netlify, not Cloudflare** — Cloudflare's Security.txt feature only works on proxied hostnames, and apex/`www` are DNS-only to Netlify. Ignore Cloudflare's "Security.txt not configured" alert
- **Renew `Expires` in security.txt before 2027-10-01** — RFC 9116 says it should be under a year out; a stale file is treated as invalid
- **Proxy check skips non-app rules** — `/assets/*` (CDN) and `/api/exchange-rates/*` only serve specific paths, so their root 404s by design; the check covers single-segment `/<app>/*` rules to `*.netlify.app`
- **Weekly CI run matters here** — a proxied app's Netlify site can vanish with no change in this repo; the schedule catches that

## Next / In Progress

- None

## Open Questions

- None currently
