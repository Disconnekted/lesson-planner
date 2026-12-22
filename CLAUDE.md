# Lesson Planner: rules for every session

Public site: GitHub Pages https://disconnekted.github.io/lesson-planner/ (this repo, `main`, root). Owner: Joseph McLaren, all rights reserved (see LICENSE). Keep the creator credit in the header comment, footer and downloaded file properties.

## What lives here
- `index.html`: Lesson Planner (formerly Lesson Plan Builder), code only. Syllabi are NOT built in: each teacher loads the private `lesson-plan-syllabi.json` once (kept in IndexedDB on that device; shared with the old Class-tools address because it is the same origin). That file lives in the project files `Lesson plan forms/Builder (GitHub)/` and John's private Drive, never here (`.gitignore` blocks it). To change syllabi, update the JSON, not the page.
- `manifest.webmanifest`, `sw.js`, `lesson-planner-*.png`: installable app. `sw.js` never fetches or caches `.json`. Bump `VERSION` in `sw.js` whenever the page or its libs change.
- `libs/`: local copies of the libraries so the app works offline and from file://.
- Old address `disconnekted.github.io/Class-tools/lesson-plan-builder.html` (repo Disconnekted/Class-tools) redirects here.

## Never in this public repo
Syllabi, books, word tests, answer keys, monthly tests, class lists or any student data.

## Product rules
- iPad first, PC second. Keep taps and typing minimal. Every UI string has a Korean version.
- Must work standalone, offline and from file:// (no claude.ai-only APIs).
- Light mode only (John, 2026-12-22): no dark mode styles. Never remove a feature John uses.

## Working rules
- Work on a branch and open a PR; John says when to merge. Small safe fixes can go ahead, bigger changes need his OK first.
- Verify before reporting: no console errors, screenshots at iPad size and in Korean.
