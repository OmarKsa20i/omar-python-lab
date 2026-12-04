# Hosting (free, static)

`npm run build` produces a static site in `dist/`. It uses relative paths (`base: './'`) and hash routes (`#/learn`), so it works on any static host, in a sub-folder, with no server rules. Python runs in the visitor's browser (Pyodide loaded from the jsDelivr CDN), so no backend is needed.

Nothing has been deployed. Pick one option below; each needs a free account that **you** create.

## Option 1 — GitHub Pages (recommended)
1. Create a GitHub repository (public, or private with a paid plan) and push this folder.
2. Repository → Settings → Pages → Source: **GitHub Actions**.
3. Push to `main`. The workflow `.github/workflows/deploy-pages.yml` runs all checks (typecheck, content validation, unit tests, tracer tests, 293 Python checks, build) and publishes only if they pass.
4. The site appears at `https://<username>.github.io/<repo>/`.

## Option 2 — Netlify
- Quick: run `npm run build`, then drag the `dist` folder onto https://app.netlify.com/drop.
- Connected: "Add new site → Import from Git", choose the repo. `netlify.toml` already sets the build command and folder.

## Option 3 — Cloudflare Pages
Workers & Pages → Create → Pages → connect the repo. Build command `npm run build`, output directory `dist`, environment variable `NODE_VERSION=24`.

## After deploying
Open the site, go to **Python Lab**, press **Run**. The first run downloads Python (several MB; the browser caches it afterwards).
