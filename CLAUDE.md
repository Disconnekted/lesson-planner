# Lesson Planner: rules for every session

Public site: GitHub Pages https://disconnekted.github.io/lesson-planner/ (this repo, `main`, root). Owner: Joseph McLaren, all rights reserved (see LICENSE). Keep the creator credit in the header comment, footer and downloaded file properties.

## What lives here
- `index.html`: Lesson Planner (formerly Lesson Plan Builder), code only. Plain syllabi are NOT built in. Teachers type the school password once per device; the page fetches `syllabi-locked.json`, decrypts it in the browser (PBKDF2-SHA256 10M rounds → AES-256-GCM) and keeps the syllabi plus a non-exportable key in IndexedDB, so later updates of `syllabi-locked.json` arrive without retyping. Loading the private `lesson-plan-syllabi.json` file still works as a fallback.
- `syllabi-locked.json`: the encrypted syllabi, made with `LP_PASSWORD=… node tools/lock-syllabi.js lesson-plan-syllabi.json syllabi-locked.json` (keeps the salt so devices update silently; `--new-salt` when the password changes). The plain file lives in the project files `Lesson plan forms/Builder (GitHub)/` and John's private Drive, never here (`.gitignore` blocks it). Never write the password in this repo, a commit, a PR or project memory.
- `manifest.webmanifest`, `sw.js`, `lesson-planner-*.png`: installable app. `sw.js` never fetches or caches `.json`. Bump `VERSION` in `sw.js` whenever the page or its libs change.
- `libs/`: local copies of the libraries so the app works offline and from file://.
- Old address `disconnekted.github.io/Class-tools/lesson-plan-builder.html` (repo Disconnekted/Class-tools) redirects here.

## Never in this public repo
Plain (unencrypted) syllabi, the syllabus password, books, word tests, answer keys, monthly tests, class lists or any student data.

## Product rules
- iPad first, PC second. Keep taps and typing minimal. Every UI string has a Korean version.
- Must work standalone, offline and from file:// (no claude.ai-only APIs).
- Light mode only (John, 2026-12-22): no dark mode styles. Never remove a feature John uses.

## Working rules
- Work on a branch and open a PR; John says when to merge. Small safe fixes can go ahead, bigger changes need his OK first.
- Verify before reporting: no console errors, screenshots at iPad size and in Korean.
