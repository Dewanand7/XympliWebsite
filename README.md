# Xympli — EDI Services Website

A modern, zero-dependency EDI services website for **Xympli (AI • Integration • QA)** where customers can browse available EDI work, inspect supported standards/documents, estimate scope, and submit service requests to start EDI services right away.

## Files

- `index.html` — Page structure and semantic markup
- `styles.css` — Design system and responsive styles
- `data.js` — **Single config file** for your brand name, contact details, services, EDI transaction sets, pricing plans, use cases, and FAQs
- `app.js` — Interactive EDI transaction preview, filters, live search, scope estimator, intake form validation, `localStorage` request history drawer, and downloadable `.txt` summaries

## Run Locally

Open `index.html` directly in a browser, or run a quick local server:

```powershell
python -m http.server 8765
```

Then visit `http://localhost:8765`.

## Customize Your Business

Edit `data.js` (`window.EDI_DATA.config`) to update:
- `brandName` / `brandSuffix`
- `email` / `phone` / `location` / `supportHours`
- `services`, `standardsTabs`, `plans`, and `faqs`

## Connecting a Real Backend / Email Delivery

Submitted service requests currently persist in browser `localStorage` under `xympli_edi_requests_v1` so customers can review or download their scope summary immediately. To receive requests directly in your email or CRM:
1. Replace or extend `handleFormSubmit()` in `app.js` to `fetch()` your backend endpoint, Formspree form URL, or EmailJS API.
2. Host the folder on Netlify, Vercel, Cloudflare Pages, GitHub Pages, or any static web host.
