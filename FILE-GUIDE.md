# Sawariya Website File Guide

This guide uses beginner-friendly English. Open the named file in a code editor, make the small change described, then run `npm run dev` to preview it. Save a copy before editing.

## Quick changes

| To change | Open this file |
| --- | --- |
| Business name, phone, WhatsApp, address, Instagram, hours | `src/config/business.js` |
| Services and their descriptions/images/features | `src/data/default-content.js` |
| FAQ questions and answers | `src/data/default-content.js` |
| Header, mobile menu, footer, floating contact bar | `src/components/site-shell.js` |
| Home page content and hero | `src/sections/home.js` |
| About page content | `src/sections/about.js` |
| Service list and detail pages | `src/sections/services.js` and `src/sections/service-card.js` |
| Gallery | `src/sections/gallery.js` |
| Contact details and form placement | `src/sections/contact.js` and `src/sections/forms.js` |
| Appointment page and form | `src/sections/booking.js` and `src/sections/forms.js` |
| Legal pages | `src/sections/legal.js` |
| Admin dashboard and login | `src/admin/panel.js` |
| Loader car and its timing | `src/components/loader.js` |
| Colors, spacing, fonts, responsive rules | CSS files under `src/styles/` |
| Website title, favicon, description | `index.html` |
| Vite build path and plugins | `vite.config.js` (only change when you understand the deployment effect) |

## 1. Website name and contact details

Edit `src/config/business.js`. Example: change `CONTACT_PERSON` to update the contact owner name. The default phone number, WhatsApp number, address, opening hours, and Instagram URL are grouped in `DEFAULT_SETTINGS`.

```js
// CHANGE THE BUSINESS NAME HERE
export const BUSINESS_NAME = "SAWARIYA CAR SERVICE HUB";

// CHANGE THE PHONE OR WHATSAPP DETAILS in DEFAULT_SETTINGS below
contact_number: "+919929937260",
whatsapp_number: "919929937260",
```

Keep the phone in international format for reliable click-to-call and WhatsApp links. The owner name is `CONTACT_PERSON` in the same file.

## 2. Change a logo

Put the image file in `public/`. Public files are served from the site root, so a file at `public/new.png` is referenced as `/new.png` in markup. The header uses `/new.png` in `src/components/site-shell.js`. Other branding (for example the footer/admin mark) is rendered by `src/components/branding.js`; edit only the location you intend to change.

## 3. Edit headings and paragraphs

Page text is currently written in the page module for that section: `src/sections/home.js`, `about.js`, `services.js`, `gallery.js`, `contact.js`, `booking.js`, or `legal.js`. Search within that file for the visible words and change the text inside its template string. Keep HTML tags and `${...}` expressions intact; they insert dynamic content.

## 4. Edit or add a service

Open `src/data/default-content.js` and edit the `serviceEntries` list. Each row has a title, description, icon, Unsplash photo ID, and feature list. Example:

```js
["AUTOMATIC CAR WASHING", "A careful exterior wash.", "✳", "photo-1769641156620-48f014424c4f", ["Exterior wash", "Wheel clean"]],
```

Change the words in the first two positions and the feature strings. Keep the row structure and commas. If the optional Supabase content is configured, published database service rows can replace these defaults.

## 5. Replace images

For a local image, copy it into `public/` and use its root path, such as `/my-car.jpg`, in the relevant data or section file. Service defaults use Unsplash image IDs assembled in `src/data/default-content.js`; `src/components/links.js` contains reusable image URL helpers. Use appropriately sized, optimized images to keep the page fast.

## 6. Prices

The current site does not contain a separate pricing list. If you add prices, put them beside service content in `src/data/default-content.js` and render them in `src/sections/service-card.js` or `services.js`, depending on whether they belong on every card or only the service detail page.

## 7. Colors, fonts, buttons, and layout

CSS is separated into `src/styles/` files, imported in order by `src/style.css`. The CSS was split by contiguous source ranges so the original cascade still applies; a later file may intentionally override an earlier rule. Search the folder for a selector such as `.header`, `.btn`, `.service-card`, or a color value. Change the existing declaration rather than adding a duplicate at the end unless you intentionally want an override. Responsive rules are among these ordered files, including `responsive-foundation.css` and later responsive refinements.

Reusable button links live in `src/components/links.js`. The main button styling is in the CSS rules for `.btn`.

## 8. Navigation and adding/removing a section

Navigation links and mobile menu markup are in `src/components/site-shell.js`. Page selection is in `src/app.js`. To add a page, create a section module in `src/sections/`, import and instantiate it in `src/main.js`, then add its route in `src/app.js`. To remove a page, remove its route and its navigation link; also remove its module wiring only after checking no other page uses it.

## 9. Loader and other animations

The existing car SVG and initial loading timing are in `src/components/loader.js`. Do not change the wheel group coordinates and their CSS together without previewing; the matching wheel positioning and rotation rules are in `src/styles/loader-wheels.css` and `motion-and-loader.css`. Scroll and hover reveal styles are in those same motion CSS partitions, while the observer setup is in `src/components/site-shell.js`.

## 10. Forms and WhatsApp

`src/sections/forms.js` creates the enquiry and appointment form markup. WhatsApp message formatting and validation are in `src/whatsapp.js`. Keep form field names in sync with that formatter. The browser opens WhatsApp with a prefilled message; the customer still presses Send inside WhatsApp.

## 11. Run, test, build, and deploy

From the project directory in PowerShell:

```powershell
npm install       # first setup only
npm run dev       # local preview
npm test          # enquiry/appointment URL checks
npm run build     # production files in dist/
```

Use the deployment notes in `docs/DEPLOYMENT.md`. GitHub Pages requires the configured `/sawariya-car/` base path in `vite.config.js`. Static hosting at the domain root may need a root-base build; do not upload the GitHub Pages build to a different subpath without checking asset paths.

## 12. What the main files do

- `index.html` loads the app entry, page metadata, and favicon references.
- `src/main.js` imports modules, shares site data/helpers, and starts the renderer. It should stay a small wiring file.
- `src/app.js` handles the URL route, renders the matching page, and handles rendering failures.
- `src/components/` holds reusable site chrome and shared UI helpers.
- `src/sections/` holds one page section or page template per file.
- `src/admin/panel.js` holds optional Supabase-powered admin screens and actions.
- `src/services/` handles external data services; defaults still work when Supabase is not configured.
- `src/utils/` holds small functions reused across modules.
- `src/data/site-state.js` stores the editable defaults in memory and is updated when remote content is loaded.
- `src/styles/` contains the ordered style partitions; edit `src/style.css` imports only if you deliberately reorganize the cascade.
- `public/` contains static files copied as-is into the production build.
