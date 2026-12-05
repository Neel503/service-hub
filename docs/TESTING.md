# Testing guide

Run these commands from the project folder:

```powershell
npm install
npm test
npm run build
```

`npm test` runs Node's built-in tests for WhatsApp enquiry and appointment message formatting and input edge cases. `npm run build` checks the Vite production bundle and writes it to `dist/`.

## Browser checks

1. Run `npm run dev`, then open the URL printed by Vite.
2. Visit Home, About, Services, one service detail, Gallery, Contact, Book an appointment, Privacy, Terms, and `/admin`.
3. Check required form fields, then use sample details and confirm WhatsApp opens with all details prefilled. The visitor must press Send in WhatsApp.
4. Check phone, WhatsApp, Maps and Instagram links, mobile navigation, image loading and the initial car loader.
5. Check a narrow phone-sized viewport and a desktop viewport.
6. With Supabase configured, check admin sign-in, password reset, content edits and image uploads.

The public website and WhatsApp forms work without Supabase. Admin and live-host checks require the owner's service accounts. Do not put credentials or `.env` files in Git or a shared ZIP.
