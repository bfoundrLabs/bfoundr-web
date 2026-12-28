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
- Titles, descriptions and schema.org data live in the `<!-- seo -->` block of each page. Edit them there.
- Do not run `tools/seo.py`: it is older than the pages and would overwrite the current titles, FAQ data and company data.
- The FAQ structured data must say the same as the visible FAQ. Change both together.
- `llms.txt` is a plain summary for AI assistants. Update it when services, projects or contact details change.
- `node tools/prerender.mjs 5191` (with `python3 serve.py 5191` running) bakes the JavaScript-built header, footer, services and work cards into the HTML so search engines can read them. Re-run after editing `js/data.js` or the nav/footer.
- Social share image: `assets/og.png` (1200×630).

## Speed build
After any change to `css/`, `js/` or a page, run:

    node tools/build.mjs

It makes `css/site.min.css` and `js/site.min.js`, and puts the styles for the top of each page into its HTML so it shows at once. Edit `css/style.css` and `js/*.js`, never the `.min` files or the `<style data-critical>` block. If you also run `tools/prerender.mjs`, run it first.
