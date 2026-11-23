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
