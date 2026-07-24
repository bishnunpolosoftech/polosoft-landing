# Polosoft Technologies website

## Run locally

Open `index.html` directly, or from this folder run any static server, for example:

```powershell
npx serve .
```

No build step is required. Google Fonts and Lucide icons require an internet connection.

## Content and theme

- Edit page content in the individual HTML files.
- Change brand colors and shared spacing in the `:root` block at the top of `css/custom.css`.
- Shared header, tabs, mobile navigation and ecosystem interactions live in `js/main.js`.
- The carousel timing is set to 6000 ms in `js/carousel.js`.
- Form submission is intentionally local-only. Replace the documented timeout in `js/form-validation.js` with a secure API or CRM request.

## Images

The generated telecom hero source is `assets/images/hero-telecom-source.png`. Its flat key background is removed at runtime by the canvas routine in `js/carousel.js` so the project remains dependency-free. For production, replace it with an optimized alpha WebP named `hero-telecom-transparent.webp`, then point the image source in `index.html` to that file and remove the canvas conversion block.

Recommended production assets:

- `assets/images/hero-telecom-transparent.webp`
- `assets/images/hero-gis-lidar-transparent.webp`
- `assets/images/hero-ai-automation-transparent.webp`
- `assets/images/hero-industrial-transparent.webp`

Use transparent, text-free, watermark-free 3D engineering visuals. Compress images before deployment and keep explicit dimensions to reduce layout shift.

## Before publishing

Replace illustrative metrics and the clearly marked placeholder testimonial with verified company information. Replace the example canonical domain, social metadata, legal links and any unverified award/certification language with approved corporate content.
