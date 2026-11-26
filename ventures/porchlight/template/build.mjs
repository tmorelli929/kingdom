#!/usr/bin/env node
// Builds a one-page website for a local service business from a JSON file.
// Usage: node build.mjs <business.json> [outDir]
// Output: <outDir>/<slug>/index.html, a single self-contained file ready for
// Cloudflare Pages (drag and drop the folder) or any static host.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const [, , input, outArg] = process.argv;
if (!input) {
  console.error("usage: node build.mjs <business.json> [outDir]");
  process.exit(1);
}

const b = JSON.parse(readFileSync(resolve(input), "utf8"));
const required = ["name", "slug", "trade", "town", "phone", "services", "areas"];
const missing = required.filter((k) => !b[k] || (Array.isArray(b[k]) && !b[k].length));
if (missing.length) {
  console.error(`missing fields: ${missing.join(", ")}`);
  process.exit(1);
}

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const telHref = "tel:+1" + b.phone.replace(/\D/g, "").replace(/^1/, "");
const smsHref = "sms:+1" + b.phone.replace(/\D/g, "").replace(/^1/, "");

const palettes = {
  slate: { brand: "#1f3a5f", accent: "#e8a33d", soft: "#eef3f8" },
  green: { brand: "#24513a", accent: "#d9a441", soft: "#eef5f0" },
  navy: { brand: "#14213d", accent: "#2bb3a3", soft: "#edf3f6" },
  clay: { brand: "#5a3825", accent: "#3e8e7e", soft: "#f7f1ec" },
};
const p = palettes[b.palette] ?? palettes.slate;

const services = b.services
  .map((s) => `<li><h3>${esc(s.name)}</h3><p>${esc(s.blurb)}</p></li>`)
  .join("\n");

// Reviews must be real, copied with attribution from a public source the owner controls.
const reviews = (b.reviews ?? [])
  .map(
    (r) =>
      `<figure><blockquote>&ldquo;${esc(r.text)}&rdquo;</blockquote><figcaption>${esc(r.author)}${
        r.source ? ` &middot; ${esc(r.source)}` : ""
      }</figcaption></figure>`,
  )
  .join("\n");

const trust = (b.trust ?? []).map((t) => `<li>${esc(t)}</li>`).join("");
const areas = b.areas.map(esc).join(", ");

const schema = {
  "@context": "https://schema.org",
  "@type": b.schemaType ?? "HomeAndConstructionBusiness",
  name: b.name,
  telephone: b.phone,
  areaServed: b.areas,
  address: { "@type": "PostalAddress", addressLocality: b.town, addressRegion: "NC", addressCountry: "US" },
  ...(b.email ? { email: b.email } : {}),
  ...(b.url ? { url: b.url } : {}),
};

// Quote form posts to Web3Forms (free tier, no backend). Without a key, it falls back to email.
const form = b.web3formsKey
  ? `<form action="https://api.web3forms.com/submit" method="POST">
      <input type="hidden" name="access_key" value="${esc(b.web3formsKey)}">
      <input type="hidden" name="subject" value="New quote request from your website">
      <input type="checkbox" name="botcheck" style="display:none">
      <label>Name<input name="name" required autocomplete="name"></label>
      <label>Phone<input name="phone" type="tel" required autocomplete="tel"></label>
      <label>Address or neighborhood<input name="address" autocomplete="street-address"></label>
      <label>What do you need?<textarea name="message" rows="3" required></textarea></label>
      <button type="submit">Get my free quote</button>
    </form>`
  : `<p class="formalt">Text or call <a href="${telHref}">${esc(b.phone)}</a> with your address and what you need${
      b.email ? `, or email <a href="mailto:${esc(b.email)}">${esc(b.email)}</a>` : ""
    }. ${esc(b.responseTime ?? "We get back to you the same day.")}</p>`;

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(b.name)} | ${esc(b.trade)} in ${esc(b.town)}, NC</title>
<meta name="description" content="${esc(b.tagline ?? `${b.trade} in ${b.town} and nearby. Free quotes.`)} Call ${esc(b.phone)}.">
<script type="application/ld+json">${JSON.stringify(schema)}</script>
<style>
:root{--brand:${p.brand};--accent:${p.accent};--soft:${p.soft};--ink:#1b1f24;--muted:#5b6470;--bg:#fff}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;font:17px/1.55 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--ink);background:var(--bg)}
a{color:var(--brand)}img{max-width:100%}
.wrap{max-width:1040px;margin:0 auto;padding:0 20px}
header{background:var(--brand);color:#fff}
.top{display:flex;justify-content:space-between;align-items:center;padding-top:14px;padding-bottom:14px;gap:12px}
.logo{font-weight:800;font-size:20px;letter-spacing:-.01em}
.top a.call{color:#fff;font-weight:700;text-decoration:none;white-space:nowrap}
.hero{padding-top:44px;padding-bottom:56px}
.hero h1{font-size:clamp(30px,6vw,48px);line-height:1.1;margin:0 0 14px;letter-spacing:-.02em}
.hero p{font-size:19px;max-width:620px;opacity:.92;margin:0 0 24px}
.btns{display:flex;flex-wrap:wrap;gap:12px}
.btn{display:inline-block;padding:14px 22px;border-radius:10px;font-weight:700;text-decoration:none}
.btn.primary{background:var(--accent);color:#111}.btn.ghost{border:2px solid rgba(255,255,255,.6);color:#fff}
.trust{display:flex;flex-wrap:wrap;gap:8px 18px;list-style:none;padding:0;margin:26px 0 0;font-size:15px;opacity:.9}
.trust li::before{content:"\\2713  ";color:var(--accent);font-weight:800}
section{padding:56px 0}section.alt{background:var(--soft)}
h2{font-size:30px;margin:0 0 22px;letter-spacing:-.01em}
.services{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px;list-style:none;padding:0;margin:0}
.services li{background:#fff;border:1px solid #e3e7ec;border-radius:14px;padding:20px}
.services h3{margin:0 0 6px;font-size:19px}.services p{margin:0;color:var(--muted)}
.reviews{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px}
figure{margin:0;background:#fff;border-radius:14px;padding:20px;border:1px solid #e3e7ec}
blockquote{margin:0 0 10px}figcaption{color:var(--muted);font-size:15px}
.about{display:grid;gap:24px;grid-template-columns:1fr}
@media(min-width:800px){.about{grid-template-columns:1.2fr 1fr}}
form{display:grid;gap:12px;background:#fff;padding:22px;border-radius:14px;border:1px solid #e3e7ec}
label{display:grid;gap:4px;font-weight:600;font-size:15px}
input,textarea{font:inherit;padding:12px;border:1px solid #c9d0d8;border-radius:8px}
button{font:inherit;font-weight:700;padding:14px;border:0;border-radius:10px;background:var(--brand);color:#fff;cursor:pointer}
.formalt{font-size:19px}
footer{background:#111;color:#cfd3d8;padding:28px 0 90px;font-size:15px}footer a{color:#fff}
.sticky{position:fixed;left:0;right:0;bottom:0;display:flex;gap:1px;background:#111;z-index:10}
.sticky a{flex:1;text-align:center;padding:15px;font-weight:800;text-decoration:none;color:#111;background:var(--accent)}
.sticky a+a{background:#fff}
@media(min-width:800px){.sticky{display:none}footer{padding-bottom:28px}}
</style>
</head>
<body>
<header>
  <div class="wrap top"><div class="logo">${esc(b.name)}</div><a class="call" href="${telHref}">${esc(b.phone)}</a></div>
  <div class="wrap hero">
    <h1>${esc(b.headline ?? `${b.trade} in ${b.town}, done right the first time.`)}</h1>
    <p>${esc(b.tagline ?? `Serving ${areas}. Free quotes, fair prices, and we show up when we say we will.`)}</p>
    <div class="btns"><a class="btn primary" href="#quote">Get a free quote</a><a class="btn ghost" href="${telHref}">Call ${esc(b.phone)}</a></div>
    ${trust ? `<ul class="trust">${trust}</ul>` : ""}
  </div>
</header>
<main>
<section><div class="wrap"><h2>What we do</h2><ul class="services">${services}</ul></div></section>
${reviews ? `<section class="alt"><div class="wrap"><h2>What customers say</h2><div class="reviews">${reviews}</div></div></section>` : ""}
<section${reviews ? "" : ' class="alt"'}><div class="wrap about">
  <div><h2>${esc(b.aboutTitle ?? "Local, owner-run, and easy to reach")}</h2><p>${esc(
    b.about ?? `${b.name} is a local ${b.trade.toLowerCase()} business based in ${b.town}. When you call, you talk to the person who does the work.`,
  )}</p><p><strong>Service area:</strong> ${areas}.</p>${b.hours ? `<p><strong>Hours:</strong> ${esc(b.hours)}</p>` : ""}</div>
  <div id="quote"><h2>Free quote</h2>${form}</div>
</div></section>
</main>
<footer><div class="wrap">&copy; ${new Date().getFullYear()} ${esc(b.name)} &middot; ${esc(b.town)}, NC &middot; <a href="${telHref}">${esc(b.phone)}</a>${
  b.email ? ` &middot; <a href="mailto:${esc(b.email)}">${esc(b.email)}</a>` : ""
}</div></footer>
<nav class="sticky"><a href="${telHref}">Call</a><a href="${smsHref}">Text</a></nav>
</body>
</html>
`;

const outDir = resolve(outArg ?? join(here, "..", "dist"), b.slug);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "index.html"), html);
console.log(`built ${join(outDir, "index.html")} (${(html.length / 1024).toFixed(1)} KB)`);
