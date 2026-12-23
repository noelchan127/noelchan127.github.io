# noelchan127.github.io: notes for AI agents

Read this first, whichever AI tool you are (Claude, Codex, Gemini, etc.). `CLAUDE.md` and `GEMINI.md` only point here. `README.md` is for people.

## Working with the owner
- The owner reviews results, not code. Make the changes, check them, push them and report back in plain language; don't ask him to run commands, edit files, merge or tag.
- Commit as `Noel Chan <noelchan127@users.noreply.github.com>`, plus any attribution trailer your tool requires.
- Keep this repo free of personal details: it is public.

## What it is
- The GitHub Pages user site for the owner's account: one static page, `index.html`, plus `images/`, `favicon.svg`, `apple-touch-icon.png` and `robots.txt`. No build step, no external fonts or requests.
- `images/`: each app has light and dark screenshots, `<repo>-light.webp` and `<repo>-dark.webp` at 1200 × 750 and `-800.webp` versions of both at 800 × 500, and an icon, `icon-<repo>.webp` at 96 × 96 (Nitpixel's is inline SVG in the page). `social-preview.png` (1200 × 630) is the link-preview image; it shows the app names and icons, so update it when an app is added or renamed or its icon changes.
- The look: simple, clean and fast. No search box, categories, animations or custom fonts while there are only a few apps.
- Pages source: "Deploy from a branch", `main`, `/ (root)`. `.nojekyll` turns off Jekyll processing.
- Download buttons point to each app's `/releases/latest`, so the page doesn't need changing when an app is released. Change it only when an app is added, removed or renamed, or its description or screenshot needs updating.

## Light/dark button: the only script allowed
- The page follows the device's light or dark setting until the visitor presses the button. The two inline scripts in `index.html` (a one-line one in `<head>` that stops the wrong colours flashing, and one at the end of `<body>`) exist only for this. Don't add other scripts.
- The only thing the page may save is the `localStorage` key `home-theme`, holding `light` or `dark`. It is removed when the visitor picks the same look as their device. Never read, change or clear any other key, and never call `localStorage.clear()`: the apps' saved data is in the same storage.
- The page must work with scripts or storage blocked: the button stays hidden without scripts, and the colours and screenshots still follow the device.
- The Content Security Policy meta tag allows those two scripts by their SHA-256 hashes. After any change to a script, even a space, update its hash, or the browser blocks it. The browser console shows the hash it expects.
- The dark colours are written twice in the CSS (device setting, and button): change both. Printing always uses the light colours and screenshots, so the dark ones are limited to `screen`.
- Don't use a view transition for the switch: it crashed WebKit when graphics acceleration was off.

## Shared origin: important
- Every app's web version (`/quill-calculator/`, `/partscope/`, `/barquill/`, `/silicon-sprint/`, `/nitpixel/`) is served from this same origin, https://noelchan127.github.io.
- Never add a service worker, cache code or browser storage (localStorage, IndexedDB, cookies) to this page, apart from the one `home-theme` key described above: a root-scope service worker would take control of every app's pages, and storage would share space with the apps.
- Never add a top-level folder with the same name as an app repo; it would be hidden by, or clash with, that app's own site.
- `offline-cad-viewer/` and `display-test-patterns/` are the exceptions to the folder rule.
- `display-test-patterns/`: Nitpixel's old address (the repo was renamed from `display-test-patterns`). Its `index.html` forwards to `/nitpixel/`. The old app had no service worker or storage, so nothing else is needed. Keep it; never create a repo named `display-test-patterns`.
- `offline-cad-viewer/`: Partscope's old address (the repo was renamed from `offline-cad-viewer`). Its `index.html` forwards to `/partscope/`, and its `sw.js` replaces the old web version's service worker in browsers that installed it: it clears the old offline copy, unregisters itself and sends open windows to `/partscope/`. Nothing registers it, and its scope can only be `/offline-cad-viewer/`. Keep both files; never create a repo named `offline-cad-viewer`.
- Don't add a root `404.html` without checking it doesn't affect the apps' sites.

## Adding an app
1. Add light and dark screenshots and an icon to `images/`, named and sized as above. Take both screenshots with the app in the same state, using example content and no visible version number.
2. Copy an existing `<li class="app">` in `index.html` and update the name, short label, description (about three lines), platforms and links. Check every claim against the app's README; "Web" means a GitHub Pages version exists, "HTML file" means the release has an offline HTML file. Apps below the first three use `loading="lazy"` on the screenshot.
3. Add it to the list in `README.md`.
4. Update `images/social-preview.png` and the description in the page's `<head>`.
5. Check the page in light and dark mode, at desktop and phone widths, then push to `main`.

## Checks before pushing
- No horizontal scrolling at 320 px wide, light and dark mode, no console or CSP errors. Press the light/dark button, reload, and check the choice and the screenshots are kept.
- If the column widths change, update the `sizes` values on the screenshots to match.
- Lighthouse (`npx lighthouse`) performance, accessibility and best practices should stay at 100.
