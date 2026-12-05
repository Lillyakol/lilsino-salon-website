# Static websites: Lilsino Beauty Salon and Well

Two static sites in one workspace. Open either `index.html` directly in a browser, or serve the folder with any static server.

- `salon/` — **Lilsino Beauty Salon** (Kicukiro, Kigali): luxury blush-pink & rose-gold one-page site with hero, about, 10 priced services with category filters, 6-photo gallery with lightbox, WhatsApp booking form, live opening-hours status (Africa/Kigali), testimonials, Google Maps embed, and Instagram/Facebook/TikTok links. Tagline: “Beauty • Confidence • Elegance”. Booking opens WhatsApp to +250 788 123 456 with a pre-filled message; no data is stored by the form.
- `well/` — wellness studio template, calm sage/cream style. I interpreted “well” as a wellness studio; rename or retheme it if you meant something else.

## Structure

Each site contains:

- `index.html` — semantic HTML, responsive layout, accessible navigation.
- `styles.css` — no build step, focus styles, reduced-motion support.
- `script.js` — progressive enhancement: mobile menu, scroll-spy, reveal animations, service filters, gallery lightbox, open-now status, booking-to-WhatsApp.

The salon site loads Google Fonts (Playfair Display, Poppins, Great Vibes) and Unsplash photography, with local CC0 salon photos in `salon/assets/images/real/` as fallbacks (see `salon/assets/images/CREDITS.md`). Replace stock photos with the salon’s own permission-cleared photography when publishing.

## Before publishing

- Confirm the social-media handles (currently `lilsinobeautysalon`) point to the real accounts.
- Replace gallery/hero stock images with the salon’s own photos if desired.
- The `well/` site still contains placeholder content — replace its services, prices, hours and contact details before publishing; do not invent credentials, medical claims, or contact details for it.

## Local preview

No dependencies are required. Any of these work:

- open `salon/index.html` or `well/index.html` in a browser;
- `python -m http.server 8000` and visit `http://localhost:8000/salon/` or `http://localhost:8000/well/`;
- any static file server or static hosting provider.

## Accessibility

Semantic landmarks, skip link, visible focus, labeled controls, required fields, responsive layout, `prefers-reduced-motion`, and no meaningful images without text alternatives are included. Replace sample content with accurate text before publishing.
