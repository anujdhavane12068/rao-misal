# Rav Misal (राव मिसळ) — Narhe, Pune

A responsive, static-first website and searchable digital menu for **Rav Misal (राव मिसळ)**, a 100% Pure Veg Kolhapuri & Maharashtrian misal house in Narhe, Pune, Maharashtra.

- **Live URL:** https://rao-misal.pages.dev *(preserved existing Cloudflare URL and routes)*

## Design System

Warm orange, cream, and roasted brown palette sampled directly from the original **Rav Special Misal Thali** photograph (`images/rav-special-misal-original.jpg`):

- Cream canvas: `#FAF4EC`
- Burnt orange (buttons, active nav, links, focus ring): `#B84700` (hover `#963700`)
- Saffron amber highlight: `#F2B134` / `#F8C935`
- Deep roasted brown (info strip, footer, QR card): `#3B1508`
- Readable dark brown text: `#2C1810`
- Standard FSSAI green pure veg mark: `#227A42` *(preserved)*

## Pages & Files

- `index.html` — Split hero featuring the complete unaltered portrait photo beside the headline on desktop and below it on mobile, 4-column info strip, Signature Plates (`Rav Special Misal Thali` original photo + text-only cards for dishes awaiting original photos), text-only Misal House section, printable QR table card banner, and split location + Leaflet map card
- `menu.html` — Searchable, category-filterable digital menu (English & Marathi) with print-friendly `@media print` view and full-size lightbox for original dish photography
- `style.css` — Shared design system and responsive layout
- `app.js` — Header scroll elevation, mobile drawer, scroll reveal, and toast notifications
- `menu.js` — 20 pure veg items across 5 categories, search, category filters, and lightbox
- `location-map.js` — Interactive Leaflet map pinned to Narhe, Pune (`18.4475, 73.8232`)
- `table-card.js` — Live QR table card preview and downloadable high-res PNG (`Rav-Misal-Table-QR.png`)
- `Rav-Misal.vcf` — Downloadable vCard 3.0 contact file
- `images/rav-special-misal-original.jpg` — Original supplied portrait photograph

## House Notes

- **Parcel Charges:** ₹30
- **Sharing Rule:** Single misal thali cannot be shared between two people (extra ₹50 charge applies)

## Local Preview

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/`.
