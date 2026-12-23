# noelchan127.github.io: notes for AI agents

Read this first, whichever AI tool you are (Claude, Codex, Gemini, etc.). `CLAUDE.md` and `GEMINI.md` only point here. `README.md` is for people.

## Working with the owner
- The owner reviews results, not code. Make the changes, check them, push them and report back in plain language; don't ask him to run commands, edit files, merge or tag.
- Commit as `Noel Chan <noelchan127@users.noreply.github.com>`, plus any attribution trailer your tool requires.
- Keep this repo free of personal details: it is public.

## What it is
- The GitHub Pages user site for the owner's account: one static page, `index.html`, plus screenshots in `images/` (WebP: `<repo>.webp` at 1200 × 750 and `<repo>-600.webp` at 600 × 375, used through `srcset`), `favicon.svg`, `apple-touch-icon.png`, `images/social-preview.png` (1200 × 630 link-preview image; it includes small pictures of Quill Calculator, Partscope and Silicon Sprint, so update it when one of those screenshots changes) and `robots.txt`. No build step, no JavaScript, no external fonts or requests. A Content Security Policy meta tag enforces this; keep it.
- Pages source: "Deploy from a branch", `main`, `/ (root)`. `.nojekyll` turns off Jekyll processing.
- Download buttons point to each app's `/releases/latest`, so the page doesn't need changing when an app is released. Change it only when an app is added, removed or renamed, or its description or screenshot needs updating.

## Shared origin: important
- Every app's web version (`/quill-calculator/`, `/partscope/`, `/barquill/`, `/silicon-sprint/`, `/nitpixel/`) is served from this same origin, https://noelchan127.github.io.
- Never add a service worker, browser storage (localStorage, IndexedDB, cookies) or cache code to this page: a root-scope service worker would take control of every app's pages, and storage would share space with the apps.
- Never add a top-level folder with the same name as an app repo; it would be hidden by, or clash with, that app's own site.
- `offline-cad-viewer/` and `display-test-patterns/` are the exceptions to the folder rule.
- `display-test-patterns/`: Nitpixel's old address (the repo was renamed from `display-test-patterns`). Its `index.html` forwards to `/nitpixel/`. The old app had no service worker or storage, so nothing else is needed. Keep it; never create a repo named `display-test-patterns`.
- `offline-cad-viewer/`: Partscope's old address (the repo was renamed from `offline-cad-viewer`). Its `index.html` forwards to `/partscope/`, and its `sw.js` replaces the old web version's service worker in browsers that installed it: it clears the old offline copy, unregisters itself and sends open windows to `/partscope/`. Nothing registers it, and its scope can only be `/offline-cad-viewer/`. Keep both files; never create a repo named `offline-cad-viewer`.
- Don't add a root `404.html` without checking it doesn't affect the apps' sites.

## Adding an app
1. Add screenshots `images/<repo-name>.webp` (1200 × 750) and `images/<repo-name>-600.webp` (600 × 375). Cards below the first row use `loading="lazy"`.
2. Copy an existing `<article class="card">` in `index.html` and update the name, description, platform chips and links. Check every claim against the app's README; "Web" means a GitHub Pages version exists, "Single HTML file" means the release has an offline HTML file.
3. Add it to the list in `README.md`.
4. Check the page in light and dark mode, at desktop and phone widths, then push to `main`.

## Checks before pushing
- No horizontal scrolling at 320 px wide, light and dark mode, no console or CSP errors.
- Lighthouse (`npx lighthouse`) performance, accessibility and best practices should stay at 100.
