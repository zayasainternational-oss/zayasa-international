# Zayasa International — Website

Static HTML, CSS, and JavaScript website for **Zayasa International** (agricultural import & export: peanuts, maize, chickpeas / Bengal gram, bajra / pearl millet, rice, spices, and oilseeds).

## Deploy to Vercel

### Option 1: Vercel Dashboard (via GitHub)
1. Unzip this archive and upload the files (with `index.html` and `vercel.json` at the repo root) to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new), import the repository, and click **Deploy**.
   - **Framework Preset:** `Other`
   - **Build Command:** *(leave empty)*
   - **Output Directory:** *(leave empty / `.`)*

### Option 2: Vercel CLI
```bash
npm i -g vercel
vercel --prod
```
Run this inside the unzipped folder containing `index.html` and `vercel.json`.

## After Deployment
1. Replace `YOUR-DOMAIN.COM` in `robots.txt` and `sitemap.xml` with your live domain.
2. Optionally update `og:image` and `twitter:image` in `index.html` to `https://YOUR-DOMAIN.COM/assets/og-preview.jpg` for reliable WhatsApp/LinkedIn link previews.

## Editing Later
- **Text, address, phone numbers, email, registrations & spec table:** `index.html`
- **Modal specs, container load estimator, WhatsApp/email targets:** `script.js` (`DESK_EMAIL` and `DESK_WHATSAPP`)
- **Colors, fonts & spacing:** `styles.css`
- **Images & logo:** replace files in `assets/` using the same filenames
