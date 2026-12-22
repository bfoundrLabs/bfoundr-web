# bfoundr-web

**bfoundr** — Be a Founder. Build Beyond Borders. *Ideas into Impact.*

Animated multi-page website for bfoundr, a creative and digital technology company in Colombo, Sri Lanka.

## Pages
Home · About · Services · Our Work · Industries · Insights · Contact · Privacy · Terms

## Structure
Clean URLs — every page lives in its own folder:
`/` · `/about/` · `/services/` · `/work/` · `/industries/` · `/insights/` · `/contact/` · `/privacy/` · `/terms/`

- `index.html`, `*/index.html` — pages (`404.html` redirects old `/page.html` links)
- `css/style.css` — shared styles (brand colours: `#FFFFFF`, `#080808`, `#FF6500`, `#F2F2F2`)
- `js/data.js` — editable content: services, projects, industries, articles
- `js/main.js` — header/footer, animations, portfolio, insights, enquiry form
- `assets/` — logo, icon, favicons

## Run locally
Static site, no build step:

```bash
python3 serve.py
```

Then open http://localhost:5173.

> Insights articles in `js/data.js` are drafts — review before launch. Forms are sent via Web3Forms.

+94 70 455 1111 · bfoundr.com · Welivitta, Colombo, Sri Lanka

## SEO
- `python3 tools/seo.py` writes titles, descriptions, canonical, Open Graph/Twitter tags and schema.org data into every page (between `<!-- seo -->` markers), plus `sitemap.xml`, `robots.txt` and `site.webmanifest`. Edit the `PAGES` dict to change titles/descriptions.
- `node tools/prerender.mjs 5191` (with `python3 serve.py 5191` running) bakes the JavaScript-built header, footer, services and work cards into the HTML so search engines can read them. Re-run after editing `js/data.js` or the nav/footer.
- Social share image: `assets/og.png` (1200×630).
