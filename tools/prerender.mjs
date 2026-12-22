// Bakes the JavaScript-built parts of each page (header, footer, services, work cards) into the HTML,
// so search engines and link previews can read them without running JS. main.js replaces them on load.
// Run with the local server up (python3 serve.py 5191):   node tools/prerender.mjs [port]
import { spawn } from "node:child_process";
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PORT = process.argv[2] || "5191";
const PAGES = ["", "about/", "services/", "work/", "contact/", "privacy/", "terms/", "cookies/", "gitsetgo/"];
// containers that main.js fills with innerHTML
const FILL = ["[data-home-services]", '[data-work="home"]', '[data-work="all"]', ".filters", "[data-svc-cards]", ".svc-side ol", "[data-services]"];

const sleep = ms => new Promise(r => setTimeout(r, ms));
const chrome = spawn("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ["--headless=new", "--remote-debugging-port=9334", `--user-data-dir=${mkdtempSync(join(tmpdir(), "bf-pr-"))}`,
   "--window-size=1440,900", "about:blank"], { stdio: "ignore" });
let ws;
for (let i = 0; i < 60 && !ws; i++) {
  try { const t = await (await fetch("http://127.0.0.1:9334/json")).json(); const p = t.find(x => x.type === "page" && x.url === "about:blank"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {}
  await sleep(250);
}
if (ws.readyState !== 1) await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
let id = 0; const pend = {};
ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pend[m.id]) { pend[m.id](m.result); delete pend[m.id]; } };
const send = (method, params = {}) => new Promise((r, j) => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); setTimeout(() => j(new Error("CDP timeout: " + method)), 20000); });
await send("Page.enable");
// reduced motion: no loader, no reveal classes, final numbers
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });

const clean = h => h
  .replace(/\s(data-rv|data-rv-on)(="")?/g, "")
  .replace(/\sclass="([^"]*)"/g, (m, c) => { const k = c.split(/\s+/).filter(x => x && x !== "rv-in").join(" "); return k ? ` class="${k}"` : ""; })
  .replace(/\sstyle="--d:[^"]*"/g, "");

for (const path of PAGES) {
  await send("Page.navigate", { url: `http://localhost:${PORT}/${path}` });
  await sleep(2500);
  const expr = `JSON.stringify({
    hdr: (document.querySelector("header.hdr")||{}).outerHTML||"",
    menu: (document.querySelector("div.menu")||{}).outerHTML||"",
    ftr: (document.querySelector("footer.ftr")||{}).outerHTML||"",
    fill: ${JSON.stringify(FILL)}.map(s => { const el = document.querySelector(s); return el ? el.innerHTML : null; })
  })`;
  const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true });
  const d = JSON.parse(r.result.value);
  const file = join(ROOT, path, "index.html");
  let html = readFileSync(file, "utf8");
  // header + menu right after <body>, footer right after </main>
  html = html.replace(/\n?<!-- pre:hdr -->[\s\S]*?<!-- \/pre:hdr -->/, "").replace(/\n?<!-- pre:ftr -->[\s\S]*?<!-- \/pre:ftr -->/, "");
  html = html.replace(/(<body[^>]*>)/, `$1\n<!-- pre:hdr -->${clean(d.hdr)}${clean(d.menu)}<!-- /pre:hdr -->`);
  html = html.replace("</main>", `</main>\n<!-- pre:ftr -->${clean(d.ftr)}<!-- /pre:ftr -->`);
  // containers: put the content right after the opening tag, between <!--pre--> markers
  const OPEN = { "[data-home-services]": /<div [^>]*data-home-services[^>]*>/, '[data-work="home"]': /<div [^>]*data-work="home"[^>]*>/,
    '[data-work="all"]': /<div [^>]*data-work="all"[^>]*>/, ".filters": /<div class="filters"[^>]*>/,
    "[data-svc-cards]": /<div [^>]*data-svc-cards[^>]*>/, ".svc-side ol": /<aside class="svc-side"[^>]*><ol>/, "[data-services]": /<div data-services>/ };
  FILL.forEach((sel, i) => {
    if (d.fill[i] == null) return;
    const m = OPEN[sel].exec(html); if (!m) { console.warn("  no tag:", path, sel); return; }
    const at = m.index + m[0].length;
    let end = at;
    if (html.startsWith("<!--pre-->", at)) end = html.indexOf("<!--/pre-->", at) + "<!--/pre-->".length;
    html = html.slice(0, at) + `<!--pre-->${clean(d.fill[i])}<!--/pre-->` + html.slice(end);
  });
  writeFileSync(file, html);
  console.log("prerendered", path || "/");
}
ws.close(); chrome.kill(); process.exit(0);
