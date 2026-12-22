"""SEO head tags, structured data, sitemap.xml and robots.txt for bfoundr.com.

Re-run after changing a page title/description, services or projects:
    python3 tools/seo.py
It rewrites the block between <!-- seo --> and <!-- /seo --> in each page's <head>.
"""
import json, os, re, datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://bfoundr.com"
OG = f"{SITE}/assets/og.png"
SOCIAL = ["https://www.facebook.com/share/19khcAoMS4/", "https://www.instagram.com/bfoundr.labs",
          "https://www.linkedin.com/company/bfoundrlabs/"]

PAGES = {
    "": dict(title="Turn Your Idea Into a Business | Apps, Websites & Brands | bfoundr",
             desc="Have a business idea? bfoundr builds it into a real business: the brand, the app or website, and the launch. From Colombo, Sri Lanka to the world.",
             name="Home", prio="1.0"),
    "services/": dict(title="Services: Websites, Mobile Apps, Branding & Marketing | bfoundr",
                      desc="Brand identity, website design, iOS and Android apps, digital marketing, custom software, content and growth strategy from bfoundr in Colombo, Sri Lanka.",
                      name="Services", prio="0.9"),
    "work/": dict(title="Our Work: Web, App & Brand Case Studies | bfoundr",
                  desc="Case studies from bfoundr: ParcelBuddy, onecard., Yarl Creators, Spicylon and Optimrental. Websites, apps and digital products for clients worldwide.",
                  name="Work", prio="0.9"),
    "about/": dict(title="About bfoundr | Creative & Digital Technology Company, Colombo",
                   desc="The story of bfoundr, a creative and digital technology company founded in 2026 in Welivitta, Colombo, Sri Lanka, building brands and digital products beyond borders.",
                   name="About", prio="0.8"),
    "contact/": dict(title="Share Your Idea | Contact bfoundr in Colombo, Sri Lanka",
                     desc="Have an idea? Share it with bfoundr. Call or WhatsApp +94 70 455 1111, email hello@bfoundr.com or send it through our form. Welivitta, Colombo, Sri Lanka.",
                     name="Contact", prio="0.8"),
    "privacy/": dict(name="Privacy Policy", prio="0.3"),
    "terms/": dict(name="Terms of Use", prio="0.3"),
    "cookies/": dict(name="Cookie Policy", prio="0.3"),
}

ORG = {
    "@type": "ProfessionalService", "@id": f"{SITE}/#org", "name": "bfoundr", "url": f"{SITE}/",
    "logo": f"{SITE}/assets/favicon.png", "image": OG,
    "slogan": "Be a Founder. Build Beyond Borders.",
    "description": "Creative and digital technology company building brands, websites, mobile apps and software.",
    "foundingDate": "2026", "telephone": "+94 70 455 1111", "email": "hello@bfoundr.com",
    "address": {"@type": "PostalAddress", "addressLocality": "Welivitta", "addressRegion": "Colombo",
                "addressCountry": "LK"},
    "areaServed": ["LK", "Worldwide"], "sameAs": SOCIAL,
    "contactPoint": {"@type": "ContactPoint", "telephone": "+94 70 455 1111", "email": "hello@bfoundr.com",
                     "contactType": "sales"},
}


def js_list(name):
    """Pull ids/titles/text out of js/data.js (BF.services / BF.projects) without running JS."""
    src = open(os.path.join(ROOT, "js/data.js")).read()
    block = src[src.index(f"BF.{name}"):]
    block = block[:block.index("];")]
    out = []
    for m in re.finditer(r'\{\s*id:"([^"]+)"(.*?)(?=\n\s*\{\s*id:"|\Z)', block, re.S):
        body = m.group(2)
        get = lambda k: (re.search(k + r':"((?:[^"\\]|\\.)*)"', body) or [None, ""])[1]
        out.append(dict(id=m.group(1), title=get("title"), short=get("short"), sub=get("sub"),
                        cat=get("cat"), year=get("year"), url=get("url"), img=get("img")))
    return out


def crumbs(path):
    if not path: return None
    return {"@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Home", "item": f"{SITE}/"},
        {"@type": "ListItem", "position": 2, "name": PAGES[path]["name"], "item": f"{SITE}/{path}"}]}


def graph(path):
    g = []
    if path == "":
        g += [ORG, {"@type": "WebSite", "@id": f"{SITE}/#site", "url": f"{SITE}/", "name": "bfoundr",
                    "publisher": {"@id": f"{SITE}/#org"}, "inLanguage": "en"}]
    else:
        g.append({"@type": "WebPage", "url": f"{SITE}/{path}", "name": PAGES[path].get("title", PAGES[path]["name"]),
                  "isPartOf": {"@id": f"{SITE}/#site"}, "about": {"@id": f"{SITE}/#org"}})
    if path == "services/":
        g.append({"@type": "ItemList", "name": "bfoundr services", "itemListElement": [
            {"@type": "ListItem", "position": i + 1, "item": {
                "@type": "Service", "name": s["title"], "description": s["short"], "url": f"{SITE}/services/#{s['id']}",
                "provider": {"@id": f"{SITE}/#org"}, "areaServed": "Worldwide"}}
            for i, s in enumerate(js_list("services"))]})
    if path == "work/":
        g.append({"@type": "ItemList", "name": "bfoundr case studies", "itemListElement": [
            {"@type": "ListItem", "position": i + 1, "item": {k: v for k, v in {
                "@type": "CreativeWork", "name": p["title"], "description": p["sub"] or None,
                "genre": p["cat"], "dateCreated": p["year"], "url": f"{SITE}/work/#{p['id']}",
                "sameAs": p["url"] or None, "image": f"{SITE}/assets/work/{p['img']}-d.webp" if p["img"] else None,
                "creator": {"@id": f"{SITE}/#org"}}.items() if v}}
            for i, p in enumerate(js_list("projects"))]})
    if path == "contact/":
        g.append(ORG)
    c = crumbs(path)
    if c: g.append(c)
    return {"@context": "https://schema.org", "@graph": g}


def head(path, html):
    p = PAGES[path]
    title = p.get("title") or re.search(r"<title>(.*?)</title>", html).group(1)
    desc = p.get("desc") or re.search(r'<meta name="description" content="([^"]*)"', html).group(1)
    url = f"{SITE}/{path}"
    e = lambda s: s.replace("&", "&amp;").replace('"', "&quot;")
    ld = json.dumps(graph(path), ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    return f"""<!-- seo -->
<link rel="canonical" href="{url}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta property="og:type" content="website">
<meta property="og:site_name" content="bfoundr">
<meta property="og:locale" content="en_US">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:image" content="{OG}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="bfoundr: Be a Founder. Build Beyond Borders.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{e(title)}">
<meta name="twitter:description" content="{e(desc)}">
<meta name="twitter:image" content="{OG}">
<link rel="manifest" href="/site.webmanifest">
<script type="application/ld+json">{ld}</script>
<!-- /seo -->""", title, desc


def main():
    for path in PAGES:
        f = os.path.join(ROOT, path, "index.html")
        html = open(f).read()
        block, title, desc = head(path, html)
        html = re.sub(r"<title>.*?</title>", lambda m: f"<title>{title}</title>", html, count=1)
        html = re.sub(r'<meta name="description" content="[^"]*">',
                      lambda m: f'<meta name="description" content="{desc.replace(chr(34), "&quot;")}">', html, count=1)
        html = re.sub(r"\n?<!-- seo -->.*?<!-- /seo -->", "", html, flags=re.S)
        html = html.replace('<link rel="apple-touch-icon"', block + '\n<link rel="apple-touch-icon"', 1)
        open(f, "w").write(html)
        print("head:", path or "/")

    today = datetime.date.today().isoformat()
    urls = "".join(f"  <url><loc>{SITE}/{p}</loc><lastmod>{today}</lastmod><priority>{v['prio']}</priority></url>\n"
                   for p, v in PAGES.items())
    open(os.path.join(ROOT, "sitemap.xml"), "w").write(
        f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{urls}</urlset>\n')
    open(os.path.join(ROOT, "robots.txt"), "w").write(
        f"User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n")
    open(os.path.join(ROOT, "site.webmanifest"), "w").write(json.dumps({
        "name": "bfoundr", "short_name": "bfoundr", "start_url": "/", "display": "browser",
        "background_color": "#080808", "theme_color": "#080808",
        "icons": [{"src": "/assets/favicon.png", "sizes": "512x512", "type": "image/png"},
                  {"src": "/assets/apple-touch-icon.png", "sizes": "180x180", "type": "image/png"}]}, indent=2) + "\n")
    print("sitemap.xml, robots.txt, site.webmanifest")


if __name__ == "__main__":
    main()
