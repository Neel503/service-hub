# Hostinger Single static deployment

This is a Vite frontend. Build it on your computer, then upload the contents of `dist/` into Hostinger's `public_html` folder. This static website does not need a running Node.js server on Hostinger.

## Build for your domain root

The checked-in Vite configuration uses `/sawariya-car/` as the GitHub Pages base path. To deploy to a Hostinger domain root, use a temporary configuration override or change `base` to `/` in `vite.config.js` in this delivery copy, then run `npm run build`. Keep the GitHub Pages base if publishing to that subpath. Check the generated `dist/index.html` references before uploading.

Upload everything inside `dist/`, including dotfiles such as `.htaccess`, directly into `public_html`. Do not upload the `dist` folder as a nested directory. Keep a backup of the current hosted files before replacing them.

## Supabase admin

The public pages and WhatsApp enquiry/appointment forms work without a database. The admin dashboard, editable content, and image uploads require a Supabase project. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in a local `.env`, apply migrations from `supabase/migrations/`, then rebuild. Never put a `service_role` key in this frontend or include `.env` in the ZIP.

## Verify after upload

Open the domain over HTTPS and check the home page, navigation, services, contact links, WhatsApp forms, mobile layout, and browser console. When testing a form, review the prefilled WhatsApp message; the customer must still press Send. For admin, also verify sign-in and permitted dashboard actions after configuring Supabase redirect URLs.
