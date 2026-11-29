// Shared page shell. Header, footer and styles come from public/index.html.
import { readFileSync } from "node:fs";

export const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

export const home = readFileSync("public/index.html", "utf8");
const between = (a, b) => home.slice(home.indexOf(a), home.indexOf(b, home.indexOf(a)) + b.length);
const css = between("<style>", "</style>").slice(7, -8);
const icon = home.match(/<link rel="icon".*?>/)[0];
const header = between("<header", "</header>").replaceAll('href="#main"', 'href="/"').replaceAll('href="#', 'href="/#');
const footer = between("<footer>", "</footer>");
const bar = home.slice(home.indexOf('<div class="bar">'), home.indexOf("<script>\n(function"));

export const extra = `
.blog-top{padding-block:clamp(2.5rem,6vw,4.5rem)}
.blog-top h1{font-size:clamp(2.4rem,5vw,3.8rem)}
.blog-top .lead{margin-bottom:0}
.meta{color:var(--soft);font-size:.95rem}
.feat{display:grid;grid-template-columns:7fr 5fr;gap:clamp(1.5rem,4vw,3.5rem);align-items:center;margin-bottom:clamp(3rem,6vw,5rem)}
.feat img,.card img{width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;display:block;border-bottom:5px solid var(--gold)}
.feat h2 a,.card h3 a{text-decoration:none}
.feat h2 a:hover,.card h3 a:hover{text-decoration:underline;text-decoration-color:var(--gold);text-decoration-thickness:3px}
.feat p{margin-top:.9rem}
.grid{display:grid;grid-template-columns:repeat(6,1fr);gap:clamp(2rem,4vw,3.2rem) 2rem}
.card{grid-column:span 2}
.card.wide{grid-column:span 3}
.card h3{font:400 1.5rem/1.25 Marcellus,Georgia,serif;margin:1rem 0 .5rem}
.card p+p{margin-top:.5rem}
.crumb{margin-bottom:1.4rem}
.post{padding-top:clamp(2rem,5vw,3.5rem)}
.post h1{font-size:clamp(2.2rem,5vw,3.8rem);max-width:20ch;margin-bottom:1rem}
.post .intro{font-size:1.25rem;max-width:44rem;margin-bottom:1rem}
.hero-img{width:100%;height:auto;max-height:32rem;object-fit:cover;display:block;border-bottom:5px solid var(--gold);margin:2rem 0 clamp(2rem,5vw,3.5rem)}
.cols{display:grid;grid-template-columns:minmax(0,44rem) minmax(0,20rem);gap:clamp(2rem,6vw,5rem);justify-content:space-between}
.text{font-size:1.125rem;line-height:1.7}
.text h2{font-size:1.75rem;margin:2.4rem 0 .8rem;scroll-margin-top:6rem}
.text h2:first-child{margin-top:0}
.text p+p,.text p+ul,.text ul+p{margin-top:1rem}
.text ul{list-style:disc;padding-left:1.3rem}
.text li+li{margin-top:.35rem}
.text li::marker{color:#a67c00}
.side{align-self:start;position:sticky;top:6.5rem}
.side h2{font-size:1.4rem;margin-bottom:.6rem}
.side ol{margin:0 0 2rem;padding-left:1.2rem}
.side li+li{margin-top:.3rem}
.ask{background:var(--ink);color:#fff;padding:1.5rem}
.ask p{margin-bottom:1rem}
.ask .btn{width:100%;margin-top:.6rem}
.ask .btn:not(.main){color:#fff;border-color:#fff}
.ask .btn.main:hover{background:#fff;border-color:#fff;color:var(--ink)}
.facts{width:100%;border-collapse:collapse;margin:1.2rem 0}
.facts th,.facts td{text-align:left;vertical-align:top;padding:.7rem 1rem .7rem 0;border-bottom:1px solid var(--line)}
.facts th{width:38%;font-weight:600}
.scroll{overflow-x:auto}
.pic{margin:1.5rem 0 0}.pic img{width:100%;height:auto;display:block}
.pic figcaption{font-size:.92rem;color:var(--soft);margin-top:.5rem}
.gal{display:grid;grid-template-columns:repeat(2,1fr);gap:1rem;margin-top:1.2rem}
.gal img{width:100%;height:100%;aspect-ratio:16/10;object-fit:cover;display:block}
.vids{display:grid;grid-template-columns:repeat(2,1fr);gap:1rem;margin:1.2rem 0 1rem}
.vids figure{margin:0}.vids video{width:100%;height:auto;aspect-ratio:9/16;display:block;background:var(--ink)}
.vids figcaption{font-size:.92rem;color:var(--soft);margin-top:.5rem}
.rera{display:flex;gap:1.2rem;align-items:center;margin-top:1.2rem;padding:1.1rem 1.2rem;background:var(--mist);border-left:5px solid var(--gold)}
.cols>*{min-width:0}.rera p{min-width:0;overflow-wrap:anywhere}.facts td{overflow-wrap:anywhere}
.rera img{width:8.5rem;height:auto;flex:none}
@media (max-width:60rem){.feat,.cols{grid-template-columns:1fr}.side{position:static}.side nav{display:none}.card,.card.wide{grid-column:span 3}}
@media (max-width:44rem){.vids{grid-template-columns:1fr}.rera{flex-direction:column;align-items:flex-start}.card,.card.wide{grid-column:1/-1}}
`;

export function page({ title, description, path, image, main, ld }) {
	return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} | Bhavika Home Estate</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="https://bhavikahomeestate.com${path}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="https://bhavikahomeestate.com${path}">
<meta property="og:image" content="https://bhavikahomeestate.com${image}">
<meta name="twitter:card" content="summary_large_image">
${icon}
${ld ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>` : ""}
<style>${css}${extra}</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${header}
<main id="main">${main}</main>
${footer}
${bar}</body>
</html>
`;
}

