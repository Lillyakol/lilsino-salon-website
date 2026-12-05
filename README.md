# Static websites: lilsino's salon and Well

Two dependency-free static sites in one workspace. Open either `index.html` directly in a browser, or serve the folder with any static server.

- `salon/` — lilsino's salon, warm editorial style, real CC0 photos in `salon/assets/images/real/`.
- `well/` — wellness studio template, calm sage/cream style. I interpreted “well” as a wellness studio; rename or retheme it if you meant something else.

## Structure

Each site contains:

- `index.html` — semantic HTML, responsive layout, accessible navigation, placeholder content, `mailto:` contact form.
- `styles.css` — no build step, no external fonts, local images, no external assets, dark/light contrast, focus styles, reduced-motion support.
- `script.js` — small progressive enhancement for mobile menu, Escape close, and current year.

## Before publishing

Replace all sample content. Do not invent credentials, medical claims, prices, testimonials, hours, addresses, or phone numbers.

Update:

- business name and page title;
- meta description;
- service names, durations, prices, contraindications, and practitioner scope;
- hours, address, phone, and `mailto:` address;
- accessibility details;
- any placeholder gallery images with your own permission-cleared photography; review `salon/assets/images/CREDITS.md` for CC0 stock-photo sources;
- legal notices and privacy language as needed.

The contact forms are static. They use `mailto:`; no data is stored by these files. If you need reliable form delivery, connect a form backend or hosted form service.

## Local preview

No dependencies are required. Any of these work:

- open `salon/index.html` or `well/index.html` in a browser;
- `python -m http.server 8000` and visit `http://localhost:8000/salon/` or `http://localhost:8000/well/`;
- any static file server or static hosting provider.

## Accessibility

Semantic landmarks, skip link, visible focus, labeled controls, required fields, responsive layout, `prefers-reduced-motion`, and no meaningful images without text alternatives are included. Replace sample content with accurate text before publishing.
