// Makes the pages load fast. Run after ANY change to css/, js/ or a page:   node tools/build.mjs
//   1. css/style.css -> css/site.min.css   and   js/consent.js + data.js + main.js -> js/site.min.js
//   2. puts the few styles the top of each page needs straight into its HTML, so it paints without waiting for a file
//   3. the full stylesheet loads right after the first section; the script never holds the page back
// Edit css/style.css and js/*.js, never the .min files or the <style data-critical> block.
// Optional: node tools/build.mjs /path/to/another/site   (needs a site.build.json there)
import { spawn, execFileSync } from "node:child_process";
import { createServer } from "node:http";
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const SITE = process.argv[2] || join(dirname(fileURLToPath(import.meta.url)), "..");
const cfgFile = join(SITE, "site.build.json");
const CFG = existsSync(cfgFile) ? JSON.parse(readFileSync(cfgFile, "utf8")) : {
  js: ["js/consent.js", "js/data.js", "js/main.js"],
  pages: ["", "about/", "services/", "work/", "contact/", "privacy/", "terms/", "cookies/"],
  rootFromPage: true };
const ESB = process.env.ESBUILD ? [process.env.ESBUILD, []] : ["npx", ["--yes", "esbuild@0.25.0"]];
const min = (code, loader) => execFileSync(ESB[0], [...ESB[1], `--loader=${loader}`, "--minify", "--legal-comments=none", "--charset=utf8", loader === "css" ? "--target=chrome90,safari14,firefox90" : "--target=es2018"], { input: code, encoding: "utf8", maxBuffer: 1e8 }).trim();
const hash = s => createHash("sha256").update(s).digest("hex").slice(0, 8);
const read = p => readFileSync(join(SITE, p), "utf8");

const css = min(read("css/style.css"), "css"), js = min(CFG.js.map(read).join("\n;\n"), "js");
writeFileSync(join(SITE, "css/site.min.css"), css); writeFileSync(join(SITE, "js/site.min.js"), js);
const vCss = hash(css), vJs = hash(js);

// tiny server + Chrome, to see which rules the top of each page really uses
const TYPES = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".woff2": "font/woff2" };
const plain = html => html.replace(/<style data-critical>[\s\S]*?<\/style>\n?/, "").replace(/\n?<link rel="stylesheet" href="[^"]*css\/(?:style|site\.min)\.css[^"]*">/g, "");
const srv = createServer((q, r) => { let p = decodeURIComponent(q.url.split("?")[0]); if (p.endsWith("/")) p += "index.html"; const f = join(SITE, p);
  if (!f.startsWith(SITE) || !existsSync(f)) { r.writeHead(404); return r.end(); }
  let b = readFileSync(f); if (extname(f) === ".html") b = plain(b.toString()).replace("</head>", '<link id="full" rel="stylesheet" href="/css/style.css"></head>').replace(/<script[^>]*src=[^>]*><\/script>/g, "");
  r.writeHead(200, { "Content-Type": TYPES[extname(f)] || "application/octet-stream" }); r.end(b); });
await new Promise(r => srv.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${srv.address().port}/`, prof = mkdtempSync(join(tmpdir(), "bf-build-")), port = 9341;
const chrome = spawn("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", ["--headless=new", "--no-first-run", `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, "about:blank"], { stdio: "ignore" });
const sleep = ms => new Promise(r => setTimeout(r, ms));
try {
  let t; for (let i = 0; i < 80 && !t; i++) { try { t = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(x => x.type === "page"); } catch {} if (!t) await sleep(200); }
  const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.addEventListener("open", r));
  let id = 0; const wait = new Map(); ws.addEventListener("message", e => { const m = JSON.parse(e.data); if (m.id) { wait.get(m.id)?.(m.result); wait.delete(m.id); } });
  const send = (method, params = {}) => new Promise(r => { wait.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
  const pick = `(()=>{
    if(document.readyState!=="complete"||!document.getElementById("full")?.sheet) return null;
    const first=document.querySelector("main > section")||document.querySelector("main");
    const set=new Set([document.documentElement,document.body,document.querySelector("main")]);
    for(const r of [document.querySelector(".hdr"),document.querySelector(".menu"),first]) if(r){set.add(r);r.querySelectorAll("*").forEach(e=>set.add(e))}
    // state classes that scripts add later are treated as present, dynamic pseudo classes as always on
    const soften=s=>s.replace(/::?(?:before|after|selection|placeholder|-webkit-[\\w-]+|marker)/g,"").replace(/:(?:hover|focus-visible|focus-within|focus|active|visited)/g,"").replace(/(^|[\\s>+~,(])(?=$|[\\s>+~,)])/g,"$1").trim();
    const uses=sel=>sel.split(/,(?![^(]*\\))/).some(s=>{s=soften(s)||"*";if(/[>+~]$/.test(s))s+="*";try{return [...document.querySelectorAll(s)].some(e=>set.has(e))}catch{return true}});
    const walk=rs=>[...rs].map(r=>{
      if(r instanceof CSSStyleRule) return uses(r.selectorText)?r.cssText:"";
      if(r instanceof CSSMediaRule||r instanceof CSSSupportsRule){const b=walk(r.cssRules);return b?r.cssText.slice(0,r.cssText.indexOf("{"))+"{"+b+"}":""}
      return r.cssText}).join("\\n");
    let out=walk(document.getElementById("full").sheet.cssRules);
    out=out.replace(/@keyframes\\s+([\\w-]+)\\s*\\{(?:[^{}]|\\{[^{}]*\\})*\\}/g,(m,n)=>new RegExp("animation(?:-name)?:[^;}]*\\\\b"+n+"\\\\b").test(out)?m:"");
    return out})()`;
  for (const p of CFG.pages) {
    await send("Page.navigate", { url: base + p }); let crit = null;
    for (let i = 0; i < 60 && !crit; i++) { await sleep(150); const r = await send("Runtime.evaluate", { expression: pick, returnByValue: true }); if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails)); crit = r.result.value; }
    if (!crit) throw new Error("no styles found for /" + p);
    const root = CFG.rootFromPage ? "../".repeat(p.split("/").length - 1) : "/";
    crit = min(crit, "css").replace(/url\((["']?)(?:\.\.\/)+/g, `url($1${root}`);
    const f = join(SITE, p, "index.html"); let html = plain(readFileSync(f, "utf8"));
    html = html.replace("</head>", () => `<style data-critical>${crit}</style>\n</head>`);
    const at = html.indexOf("</section>", html.indexOf("<main")) + 10; if (at < 10) throw new Error("no first section in /" + p);
    html = html.slice(0, at) + `\n<link rel="stylesheet" href="${root}css/site.min.css?v=${vCss}">` + html.slice(at);
    html = html.replace(/(?:<script src="[^"]*js\/(?:consent|data|main|site(?:\.min)?)\.js[^"]*"[^>]*><\/script>\s*)+/, `<script src="${root}js/site.min.js?v=${vJs}" defer></script>\n`);
    if (!html.includes("site.min.js?v=" + vJs)) throw new Error("script tag not found in /" + p);
    writeFileSync(f, html); console.log("/" + p, "inline styles", (crit.length / 1024).toFixed(1) + "KB");
  }
  ws.close();
} finally { chrome.kill(); srv.close(); await sleep(500); rmSync(prof, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }); }
console.log("css", (css.length / 1024).toFixed(1) + "KB", " js", (js.length / 1024).toFixed(1) + "KB");
