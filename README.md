# Sawariya Car Service Hub

This is the existing Sawariya website, reorganized into smaller JavaScript modules while preserving its vanilla JavaScript + Vite framework, page markup, styles, assets, and features. The uploaded prompt described React, but the project ZIP contains no React components; changing frameworks would be a rebuild and risk changing the working site.

## Run locally

1. Install Node.js LTS.
2. Open PowerShell in this folder.
3. Run `npm install` once.
4. Run `npm run dev` and open the local URL printed by Vite.

The public website and WhatsApp enquiry/appointment forms work without database credentials. Admin editing and uploaded content require Supabase settings in a local `.env`; copy `.env.example` and use the public anon key only. Never commit `.env`.

## Edit the website

Start with [FILE-GUIDE.md](./FILE-GUIDE.md). It maps common edits to the exact source file. Each visual section is in `src/sections/`, the site header/footer are in `src/components/site-shell.js`, business details are in `src/config/business.js`, and service defaults are in `src/data/default-content.js`.

## Build and tests

```powershell
npm test
npm run build
```

The production files are written to `dist/`. Keep the existing Vite `base` setting in `vite.config.js` for GitHub Pages deployment. For other hosting targets, follow [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md) and check that target's required base path before building. Tests cover WhatsApp message formatting and the service-card route links.

## Project map

- `src/main.js` — connects the modules and starts the app.
- `src/app.js` — route selection and safe render handling.
- `src/sections/` — individual page sections and forms.
- `src/components/` — shared header/footer shell, loader, icons, links, and page hero.
- `src/data/` and `src/config/` — editable default content and business settings.
- `src/services/` — optional Supabase client and public content loading.
- `src/utils/` — URL, date, and HTML helpers.
- `src/styles/` — ordered CSS partitions. `src/style.css` imports them in their original cascade order to preserve current appearance.
- `public/` — logos, favicon files, and hosting/static files served as root URLs.
- `supabase/` — database migrations for the optional admin features.
- `tests/` — WhatsApp message URL and date validation tests.
