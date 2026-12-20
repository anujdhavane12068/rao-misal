# Rao Misal (राव मिसळ) — Narhe, Pune

A responsive, static-first website and searchable digital menu for **Rao Misal**, a 100% Pure Veg Kolhapuri & Maharashtrian misal house in Narhe, Pune, Maharashtra.

## Pages & Structure

- `index.html` — Landing page with hero, 4-column info strip, signature dish cards, storefront section, printable table QR card promo banner, and split location card with an interactive Leaflet map
- `menu.html` — Searchable, category-filterable digital menu (English & Marathi) with dish photo thumbnails, click-to-zoom lightbox preview, print-friendly `@media print` view, and terracotta house-rules notice bar
- `style.css` — Shared design system (`#FAF8F4` warm cream, `#1E3D2A` deep forest green, `#142A1D` dark forest strip, `#E4B258` brass/gold italics, `#B54D28` terracotta accents, `Cormorant Garamond` + `DM Sans` + `Noto Sans Devanagari`)
- `app.js` — Shared header scroll state, mobile drawer, scroll reveal, and toast feedback
- `menu.js` — Structured menu dataset (20 items across 5 categories), search, pill filters, deep-link query support (`?cat=misal`), and dish lightbox
- `location-map.js` — Interactive Leaflet map pinned to Narhe, Pune (`18.4475, 73.8232`) with custom marker and offline fallback
- `table-card.js` — Live QR table card preview and downloadable high-res PNG (`Rao-Misal-Table-QR.png`)
- `Rao-Misal.vcf` — Downloadable vCard 3.0 contact file
- `images/` — Optimized WebP/JPEG dish and storefront photography (replace any file with the same filename to swap in your own photography)

## House Notes

- **Parcel Charges:** ₹30
- **Sharing Rule:** Single misal thali cannot be shared between two people (extra ₹50 charge applies)

## Local Preview

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/`.

## Deploy on Cloudflare Pages

This is a zero-build static site (output directory is `.`).

```bash
npx wrangler login
npx wrangler pages deploy . --project-name=rao-misal
```

Or connect this GitHub repository directly in the Cloudflare Dashboard under **Workers & Pages → Create → Pages → Connect to Git** with:
- **Framework preset:** None
- **Build command:** *(leave empty)*
- **Build output directory:** `/`
