# Vihar Agriculture Resort

A responsive, editorial-style static website for **Vihar Agriculture Resort** in Hakkalapura, Gundlupet, Karnataka — built with zero frameworks, fast load times, accessible interactions, and direct WhatsApp & phone enquiry flows.

> **Live URL (after enabling GitHub Pages):** https://bkiran27.github.io/ViharResort/

---

## Highlights & Features

- **Editorial Resort Design** — Forest green, warm cream, and muted gold palette with `Italiana` display serif and `DM Sans` body typography.
- **Fully Responsive** — Tailored layouts for desktop, tablet, and mobile screens with a collapsible mobile navigation menu.
- **Interactive Photo Gallery** — Responsive grid with an accessible lightbox dialog supporting image captions, counter (`1 / 4`), Previous/Next controls, and keyboard navigation (`ArrowLeft`, `ArrowRight`, `Escape`).
- **Direct WhatsApp Enquiry Flow** — Validated enquiry form (name, preferred arrival date, guests, visit type, optional notes) that formats a clean WhatsApp message and includes a one-click **Copy message** fallback.
- **Location Card & One-Click Copy** — Styled map card with Google Maps directions link and a **Copy address** button.
- **Accessibility & Motion Polish** — Skip-to-content link, `aria-expanded` / `aria-live` support, keyboard focus rings, scroll progress bar, active section highlighting, and `prefers-reduced-motion` support.
- **SEO & Social Sharing** — Meta description, canonical URL, Open Graph tags, Twitter Card tags, JSON-LD `Resort` structured data, `robots.txt`, `sitemap.xml`, and a branded `404.html`.
- **Automated Deployment** — GitHub Actions workflow publishes the site cleanly to the `gh-pages` branch on every push to `main`.

---

## Project Structure

```text
ViharResort/
├── index.html                    # Main landing page & structured data
├── 404.html                      # Branded fallback page for broken URLs
├── styles.css                    # Readable, responsive stylesheet
├── script.js                     # Navigation, lightbox, enquiry form & copy helpers
├── robots.txt                    # Search engine crawling instructions
├── sitemap.xml                   # XML sitemap with canonical URL
├── .nojekyll                     # Ensures GitHub Pages serves files as-is
├── assets/
│   ├── favicon.svg               # Vector leaf brand mark icon
│   ├── hero-gateway.webp         # Entrance photo
│   ├── garden-cottages.webp      # Cottages photo
│   ├── poolside.webp             # Swimming pool & pavilion photo
│   └── plantation.webp           # Banana plantation pathway photo
└── .github/workflows/deploy.yml  # GitHub Pages publishing workflow
```

---

## Run Locally

No build step or package installation is required. From the repository root:

```bash
python -m http.server 8000
```

Then open **http://localhost:8000** in your browser.

---

## Hosting & Deployment

### GitHub Pages (Recommended — Pre-configured)

Every push to `main` runs `.github/workflows/deploy.yml`, which builds `_site/` and force-pushes it to the `gh-pages` branch.

To make the site live (one-time setup):

1. Open your repository on GitHub: **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Select Branch: **`gh-pages`** and Folder: **`/ (root)`**, then click **Save**.
4. Wait ~1–2 minutes and visit: **https://bkiran27.github.io/ViharResort/**

> **Why this matters:** The workflow publishes to the `gh-pages` branch (not the GitHub Actions Pages artifact source). Selecting `gh-pages` in Settings → Pages prevents a `404` on the live URL.

### Alternative Static Hosts

Because this is a pure HTML/CSS/JS site, you can also deploy it with zero build command on:

- **Netlify** — Connect the repo, leave build command empty, publish directory `.`.
- **Vercel** — Import the repo with Framework Preset: `Other`, Output Directory: `.`.
- **Cloudflare Pages** — Connect the repo, leave build command empty, output directory `.`.

If you deploy to a custom domain, update the URL in:
- `index.html` (`canonical`, `og:url`, `og:image`, `twitter:image`, and JSON-LD `url`/`image`)
- `robots.txt` (`Sitemap:`)
- `sitemap.xml` (`<loc>`)

---

## Important Note for the Client

### Media Assets
All four resort photographs in `assets/` are optimized high-resolution WebP images:
- `assets/hero-gateway.webp` (`1024×576`)
- `assets/plantation.webp` (`1024×576`)
- `assets/garden-cottages.webp` (`1280×720`)
- `assets/poolside.webp` (`1280×720`)

To swap in new photography later, replace any file with a matching filename (`16:9` aspect ratio recommended) and push to `main`.

### Booking & Content Policy
- The enquiry form **does not** check live room availability, collect payments, or issue automatic booking confirmations. All stays are confirmed directly by the resort team via phone or WhatsApp.
- Room rates, check-in/out timings, cancellation policies, and extra amenities are intentionally omitted until verified details are provided by the resort owner.

---

## Business Details

- **Name:** Vihar Agriculture Resort
- **Phone / WhatsApp:** [+91 95384 24646](tel:+919538424646)
- **Address:** Hakkalapura, Begur, Mysore–Ooty Highway, Gundlupet Taluk, Chamarajanagar District, Karnataka 571109, India
- **Maps:** [Open in Google Maps](https://www.google.com/maps/search/?api=1&query=Vihar+Agriculture+Resort%2C+Hakkalapura%2C+Begur%2C+Gundlupet%2C+Karnataka+571109)

---

## Maintenance Checklist

- [x] Enable **GitHub Pages → Deploy from a branch → `gh-pages`** in repository settings.
- [x] Upgrade `assets/*.webp` to crisp HD resort photographs.
- [ ] Add verified room rates, check-in/out times, and email address (optional).
- [ ] Update `sitemap.xml` `<lastmod>` date whenever major content changes are made.
