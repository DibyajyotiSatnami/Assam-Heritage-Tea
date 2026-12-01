# Axom Heritage Tea — Website

Premium single-page website for **Axom Heritage Tea** (অসম হেৰিটেজ চাহ) — *Tradition in Every Sip*.

## Files
- `index.html` — page content and sections
- `styles.css` — brand styles (forest green, antique gold, cream — taken from the logo)
- `script.js` — WhatsApp links, mobile menu, scroll animations
- `assets/img/` — logo and product photography

## Set the WhatsApp number
Open `script.js` and change one line:

```js
const WHATSAPP_NUMBER = "919999999999"; // country code + number, digits only
```

Every "Order on WhatsApp" button and the floating WhatsApp button use this number, each with its own pre-filled message.

## Run locally
Open `index.html` in a browser, or host the folder on any static host (GitHub Pages, Netlify, Vercel).
