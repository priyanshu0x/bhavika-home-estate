// Builds public/sitemap.xml from every index.html in public/. Run: npm run pages
import { globSync, writeFileSync } from "node:fs";

const urls = globSync("**/index.html", { cwd: "public" })
	.map((f) => `https://bhavikahomeestate.com/${f.replaceAll("\\", "/").replace(/index\.html$/, "")}`)
	.sort();
writeFileSync(
	"public/sitemap.xml",
	`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${u}</loc></url>`).join("\n")}\n</urlset>\n`,
);
console.log(`Sitemap: ${urls.length} pages`);
