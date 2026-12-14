// Builds public/projects/ and the "Featured projects" section of public/index.html.
// Run: npm run pages
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { esc, page } from "./site.mjs";

const M = "/projects-media/";

const projects = [
	{
		slug: "antriksh-central-greens-rewari",
		name: "Antriksh Central Greens",
		place: "Sector 22, Rewari",
		kind: "Upcoming DDJAY residential plots",
		upcoming: true,
		img: "antriksh-gate",
		line: "188 plots of about 92 to 179 sq yd on 10.49 acres. Licence received, RERA registration awaited.",
		intro: "An upcoming affordable plotted colony under the Deen Dayal Jan Awas Yojana, by Antriksh India Projects, in Sector 22, Rewari.",
		rera: "Awaited. Licence 213 of 2026 dated 03-11-2026",
		notice: "This project has a licence but is not yet registered with RERA. This page is information only. No booking or payment is being taken until it is registered. Ask us to tell you when it is.",
		facts: [["Developer", "Antriksh India Projects Pvt. Ltd."], ["Location", "Sector 22, Rewari, Haryana"], ["Type", "Affordable residential plotted colony under DDJAY, 2016"], ["Licence", "213 of 2026 dated 03-11-2026"], ["Layout plan", "Drawing no. 12695 dated 04-11-2026"], ["Total area", "10.4875 acres"], ["Residential plots", "188, about 92 to 179 sq yd (77 to 150 sq m). Most are about 141 to 169 sq yd"], ["Commercial", "0.4195 acre"], ["Community area", "1.04875 acres"], ["Green area", "0.787 acre, 7.5% of the scheme"], ["Roads", "24 metre roads on the edges and through the colony, 9 metre internal roads"], ["RERA", "Registration awaited"]],
		sections: [
			["Highlights", ["All plots east or west facing", "Wide internal roads, street lights and landscaped avenues", "Parks and green spaces", "Near NH-11, NH-71 and NH-8, with a proposed Delhi-Rewari-Alwar RRTS", "In the same sector as Swarnim and the Tathastu township"]],
			["Also on the layout plan", ["An 11 kV power line and an 11 karam nala along the south-west side", "Revenue rastas of 3 and 5 karam along the edges, which must stay open", "LED street lighting and solar power plant conditions set by the licence"], "Check where a plot sits relative to these before choosing it."],
		],
		table: ["Plot sizes on the layout plan", ["Plots", "Sq m", "Sq yd", "Number"], [["1-26", "105.369", "126.0", "26"], ["27-60", "141.000", "168.6", "34"], ["61-64", "120.318", "143.9", "4"], ["65", "108.000", "129.2", "1"], ["66", "150.000", "179.4", "1"], ["67-73", "126.900", "151.8", "7"], ["74", "116.799", "139.7", "1"], ["75", "96.780", "115.7", "1"], ["76", "77.000", "92.1", "1"], ["77-128", "126.900", "151.8", "52"], ["129-170", "117.900", "141.0", "42"], ["171-181", "121.140", "144.9", "11"], ["182-185", "127.440", "152.4", "4"], ["186", "149.940", "179.3", "1"], ["187", "109.722", "131.2", "1"], ["188", "82.000", "98.1", "1"]], "Square yards are converted from the square metres on the plan."],
		plans: [["antriksh-layout", "Approved layout plan", 3000, 2134]],
		gallery: [],
		files: [["antriksh-central-greens-layout-plan.pdf", "Layout plan (PDF, 1 MB)"]],
		read: ["/blog/how-to-calculate-the-value-of-a-plot/", "Our valuation of Antriksh Central Greens plots"],
	},
	{
		slug: "pyramid-emerald-estate-rewari",
		name: "Pyramid Emerald Estate",
		place: "Sector 22 and 33, Rewari",
		kind: "Residential plots, DDJAY",
		img: "emerald-villa",
		line: "East-facing, corner and park-adjacent plots are available. The developer's layout shows plots from about 117 to 179 sq yd.",
		intro: "A gated, RERA-registered plotted colony by Pyramid Infratech beside the junction of NH-71 and the NH-11 bypass.",
		rera: "HRERA-PKL-RWR-494-2023 dated 22/09/2023",
		facts: [["Developer", "Pyramid Infratech Pvt. Ltd."], ["Location", "Sector 22 and 33, Rewari, Haryana"], ["Type", "Residential plots under DDJAY"], ["Licence", "153 of 2023 dated 26/07/2023"], ["Internal roads", "12 metres wide"], ["Facing", "East and west"], ["Available with us", "Exclusive east-facing, corner and park-adjacent plots. This selection is offered exclusively through Bhavika Home Estate."]],
		sections: [
			["Highlights", ["Secure gated community with visitor management", "Community facility area and kids play area", "Designer light poles with LED lamps", "Smart drip and sprinkler irrigation", "Decorative paver roads and grass-concrete sidewalks", "Dual-piping water supply", "Power backup provision, and electricity load as per DHBVN norms", "Sewage treatment plant"]],
			["Nearby, as stated by the developer", ["RPS School, 7 minutes", "JRM Kids School and Rewari Public School, 10 minutes", "Delhi Public School, 15 minutes", "BMG Mall and Phone x Mall, 10 minutes", "Pushpanjali Hospital, 10 minutes", "Ganga Sahai Multispeciality Hospital, 12 minutes", "Proposed rapid rail station, 5 minutes"], "The brochure gives these as approximate times based on aerial distance."],
		],
		table: ["Plot sizes", ["Type", "Sq m", "Sq yd"], [["P1", "149.926", "179.31"], ["P2", "149.969", "179.36"], ["P3", "149.916", "179.30"], ["P4", "97.638", "116.77"], ["P5", "144.919", "173.32"], ["P6", "122.751", "146.81"], ["P7", "144.00", "172.22"]]],
		plans: [["emerald-layout", "Layout plan", 1600, 1620], ["emerald-map", "Location map", 1400, 1418]],
		gallery: ["emerald-design"],
		poster: ["emerald-poster", 900, 961],
		files: [["emerald-estate-brochure.pdf", "Brochure (PDF, 3 MB)"]],
	},
	{
		slug: "maadhav-greens-rewari",
		name: "Maadhav Greens",
		place: "Sector 34, Rewari",
		kind: "Residential plots, DDJAY",
		img: "maadhav-front",
		line: "Plots from 100 to 179 sq yd near NH-8 and NH-71, with a 25,000 sq ft clubhouse and swimming pool.",
		intro: "A DDJAY plotted township by Azumi with a clubhouse, pool, parks and a row of shop-cum-office plots at the entrance.",
		rera: "HRERA-PKL-RWR-604-2024 dated 11-07-2024",
		facts: [["Developer", "Azumi Developer Pvt. Ltd."], ["Location", "Sector 34, Sangwari, Rewari 123401, at the intersection of NH-8 and NH-71"], ["Type", "Residential plots under DDJAY"], ["Plot sizes", "100 to 179 sq yd"], ["Layout", "Plots numbered 1 to 160, and 13 SCO plots"], ["Internal roads", "9 metres wide"], ["Availability", "Limited plots"]],
		sections: [["Amenities", ["25,000 sq ft clubhouse", "Swimming pool", "Suites", "Full-length jogging track", "Green parks with pergolas", "Kids play area", "Gated entrance"]]],
		plans: [["maadhav-layout", "Site layout plan", 1600, 1548]],
		gallery: ["maadhav-a", "maadhav-b", "maadhav-c"],
		poster: ["maadhav-poster", 900, 1349],
		files: [["maadhav-greens-flyer.pdf", "Flyer (PDF, 4 MB)"]],
	},
	{
		slug: "swarnim-sector-22-rewari",
		name: "Swarnim, Sector 22",
		place: "Sector 22, Bypass Road, Rewari",
		kind: "Commercial high-street retail",
		img: "swarnim-street",
		line: "High-street shops in the Tathastu Rewari township, planned for 3,500+ families.",
		intro: "High-street retail by Tathastu Realty on the bypass side of Rewari, inside the Tathastu township.",
		rera: "HRERA-PKL-RWR-748-2025 dated 14.08.2025",
		qr: "swarnim-qr",
		facts: [["Developer brand", "Tathastu Realty"], ["Promoter on RERA certificate", "Jai Ganga Castle Pvt. Ltd."], ["Registered project", "Tathastu I, Affordable Group Housing Colony, 21.106 acres"], ["Licence", "47 of 2025 dated 04.04.2025, valid up to 03.04.2030"], ["Location", "Village Mandhya Kalan, Sector 22, Bypass Road, Rewari"], ["Type", "Commercial, high-street retail"], ["Township", "Tathastu Rewari, about 3,500+ families"], ["Registration window", "28 September to 25 October 2026, now closed. Ask us for current availability."]],
		sections: [
			["Highlights", ["Shops, food court and entertainment", "Wide internal roads and green spaces", "Proposed 45 metre and 24 metre roads beside the project", "Near NH-71, NH-11 and NH-8, with a proposed RRTS corridor", "Developer plans events such as a handicraft market, Diwali mela, mango festival and food festival"]],
			["Nearby projects", ["Tathastu affordable group housing", "Pyramid Emerald Estate plotted development", "Praise Green 1", "Solitaire affordable group housing", "Tathastu high-street retail market"]],
			["How to apply", ["Fill in the application form with your details", "Upload PAN and Aadhaar for KYC", "Pay through the payment gateway by card, UPI or net banking", "Keep your application number, sent to your registered email"], "Contact us first. We will confirm whether applications are open."],
		],
		table: ["Sample payment plan from the developer's brochure", ["Stage", "Amount (₹)"], [["At registration", "49,000"], ["At allotment (booking amount)", "9,51,000"], ["Within 30 days of allotment: 40% of BSP + EDC/IDC + GST, plus 100% PLC if applicable", "10,93,619.53"], ["24 months after booking: 30% of BSP + EDC/IDC + GST", "15,70,214.65"], ["On applying for OC: 25% of BSP + 30% of EDC/IDC + GST", "13,13,795.98"], ["On possession: 5% of BSP", "2,56,418.66"], ["Total for a 296.01 sq ft unit at ₹16,500 per sq ft BSP", "52,34,048.82"]], "The brochure gives this as the October 2026 rate. Confirm the current price before you decide."],
		plans: [["swarnim-map", "Location map from the developer's brochure", 1440, 810]],
		gallery: ["swarnim-aerial", "swarnim-view", "swarnim-plaza", "swarnim-court", "swarnim-front"],
		rates: ["Developer's projected rates", ["Month", "Rate (₹ per sq ft)"], [["October 2026", "16,500"], ["November 2026", "17,000"], ["December 2026", "17,500"], ["March 2027", "20,000"]], "These are the developer's projections from its brochure. They are not a promise of price or profit, and actual rates may differ."],
		videos: [["swarnim-video-1", "Swarnim Central, Sector 22: project video"], ["swarnim-video-2", "Swarnim commercial shops: size, rate and registration"]],
		videoNote: "These videos were made for the registration period, which closed on 25 October 2026. Rates, the ₹49,000 registration amount, its refund terms and availability may have changed. Confirm them in writing before you pay.",
		files: [["swarnim-sector-22-brochure.pdf", "Brochure (PDF)"]],
	},
	{
		slug: "swarnim-central-rewari",
		name: "Swarnim Central",
		place: "Sector 22, Rewari",
		kind: "Commercial high-street retail",
		img: "central-hero",
		line: "High-street retail by Tathastu Realty beside the Tathastu II towers on the NH-71 side of Sector 22.",
		intro: "The commercial pocket of Tathastu II, planned as a high street on the NH-71 side of Sector 22, Rewari.",
		rera: "HRERA-PKL-RWR-747-2025 dated 14.08.2025",
		qr: "central-qr",
		notice: "The RERA certificate says the promoter must first submit approved building plans for the commercial pocket (FAR 2,791.079 sq m), and may not sell any commercial unit until then. Ask the developer for written confirmation that this is done before you pay anything.",
		facts: [["Developer brand", "Tathastu Realty"], ["Promoter on RERA certificate", "Jai Ganga Castle Pvt. Ltd."], ["Registered project", "Tathastu II, Affordable Group Housing Colony, 5.247 acres"], ["Licence", "46 of 2025 dated 04.04.2025, valid up to 03.04.2030"], ["Location", "Village Mandhya, Sector 22, Rewari"], ["Type", "Commercial, high-street retail"], ["Roads", "Beside the 150 metre NH-71, with a proposed 12 metre service road"], ["Registration opened", "28 September 2026, as stated in the brochure. Ask us for current status."]],
		sections: [["Highlights", ["Two-level high-street shops with open plazas", "Entry gate, guard house and drop-off", "Four-wheeler and two-wheeler parking", "Near NH-352/71, NH-8 and the Narnaul-Mahendergarh bypass road", "Developer plans a handicraft and textile market, Diwali mela, mango festival and food festival"]]],
		plans: [],
		gallery: ["central-corner", "central-plaza", "central-front", "central-entry"],
		files: [["swarnim-central-brochure.pdf", "Brochure (PDF)"]],
	},
	{
		slug: "pyramid-whitefield-sector-85-gurgaon",
		name: "Pyramid Whitefield",
		place: "Sector 85, Gurgaon",
		kind: "Premium gated plotted development",
		img: "whitefield-card",
		line: "98 plots on 11.5 acres, mostly 181 to 320 sq yd, with 12 metre internal roads.",
		intro: "A premium gated plotted development in Sector 85, Gurgaon, with possession targeted within one year.",
		rera: "RC/REP/HARERA/GGM/1102/834/2026/74 dated 06/11/2026",
		facts: [["Location", "Sector 85, Gurgaon"], ["Type", "Premium gated plotted development"], ["Land area", "11.5 acres"], ["Inventory", "98 residential plots"], ["Plot sizes", "Mostly 181 to 320 sq yd. The master plan also has some larger plots."], ["Internal roads", "12 metres wide"], ["Approach roads", "84 metres and 24 metres. The master plan labels the main sector road as 75 metres."], ["Development", "Gated community"], ["Power backup", "Yes"], ["Possession", "Targeted within 1 year"], ["RERA", "Received"]],
		sections: [["On the master plan", ["Commercial and high street", "Greens and lawn area", "Senior citizen area", "Yoga deck and recreational lawn", "Tot-lot and kids zone", "Open gym", "Landscaped greens", "Community area for future development"]]],
		table: ["Plot sizes on the master plan", ["Plots", "Sq m", "Sq yd"], [["01", "484.458", "579.406"], ["02", "580.544", "694.325"], ["03", "724.906", "866.980"], ["04", "869.268", "1039.635"], ["05", "316.590", "378.638"], ["06-09", "263.365", "314.982"], ["10", "262.773", "314.273"], ["11", "350.049", "418.655"], ["12 and 14-17", "265.178", "317.150"], ["18", "260.720", "311.819"], ["19", "226.660", "271.083"], ["20-26", "265.178", "317.150"], ["27", "256.536", "306.814"], ["28", "274.484", "328.281"], ["29-37", "266.024", "318.162"], ["38", "262.990", "314.533"], ["39", "152.386", "182.252"], ["40", "357.615", "427.704"], ["41", "205.261", "245.490"], ["42-49", "165.643", "198.107"], ["50-59", "159.570", "190.844"], ["60-70", "151.395", "181.066"], ["71-78", "157.464", "188.326"], ["79-86", "165.979", "198.509"], ["87", "158.050", "189.026"], ["88-95", "158.149", "189.144"], ["96", "158.395", "189.439"], ["97-99", "303.714", "363.239"]]],
		plans: [["whitefield-plan", "Master plan", 2000, 1414]],
		gallery: [],
		files: [["pyramid-whitefield-master-plan.pdf", "Master plan (PDF, 0.7 MB)"]],
	},
];

// Upcoming projects have a licence but no RERA number yet. The RERA Act does not allow bookings or
// invitations to buy before registration, so these cards carry information only, with no enquiry link.
const upcoming = [
	{ name: "DDJAY plots on NH-71", place: "Sector 22, Rewari", img: "up-plots", points: ["Plot sizes 125 to 180 sq yd", "Clubhouse and kids play area", "24x7 security, parks and wide roads", "Near NH-8 and NH-11, with a proposed RRTS"] },
];

const live = projects;
const url = (p) => `/projects/${p.slug}/`;
const list = (xs) => `<ul>${xs.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;

rmSync("public/projects", { recursive: true, force: true });
for (const p of live) {
	mkdirSync(`public/projects/${p.slug}`, { recursive: true });
	const table = [p.table, p.rates]
		.filter(Boolean)
		.map(
			([title, heads, rows, note]) =>
				`<h2>${esc(title)}</h2><div class="scroll"><table class="facts"><thead><tr>${heads.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${note ? `<p>${esc(note)}</p>` : ""}`,
		)
		.join("");
	const ask = `/?about=${encodeURIComponent(p.upcoming ? `RERA updates for ${p.name}, ${p.place}` : `${p.name}, ${p.place}`)}#enquire`;
	writeFileSync(
		`public/projects/${p.slug}/index.html`,
		page({
			title: p.name.includes("Sector") ? `${p.name}, Rewari` : `${p.name}, ${p.place}`,
			description: p.line,
			path: url(p),
			image: `${M}${p.img}.webp`,
			main: `<article class="wrap post"><p class="crumb"><a href="/#properties">All projects</a></p><h1>${esc(p.name)}</h1><p class="intro">${esc(p.intro)}</p><p class="meta">${esc(p.kind)}, ${esc(p.place)}</p><img class="hero-img" src="${M}${p.img}.webp" width="1440" height="810" alt="${esc(p.name)}"><div class="cols"><div class="text"><h2>Project details</h2><table class="facts"><tbody>${p.facts.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</tbody></table><div class="rera">${p.qr ? `<img src="${M}${p.qr}.png" width="360" height="360" loading="lazy" alt="RERA QR code for this project">` : ""}<p><b>HRERA registration</b><br>${esc(p.rera)}${p.upcoming ? "" : `<br><a href="https://haryanarera.gov.in" rel="noopener">Check on haryanarera.gov.in</a>`}</p></div>${p.notice ? `<p class="rera"><b>${esc(p.notice)}</b></p>` : ""}${p.sections.map(([h, xs, note]) => `<h2>${esc(h)}</h2>${list(xs)}${note ? `<p>${esc(note)}</p>` : ""}`).join("")}${table}${p.plans.map(([f, c, w, h]) => `<figure class="pic"><a href="${M}${f}.webp"><img src="${M}${f}.webp" width="${w}" height="${h}" loading="lazy" alt="${esc(c)} of ${esc(p.name)}"></a><figcaption>${esc(c)}. Select the image to enlarge it.</figcaption></figure>`).join("")}${p.gallery.length ? `<h2>Gallery</h2><div class="gal">${p.gallery.map((g) => `<a href="${M}${g}.webp"><img src="${M}${g}.webp" width="1440" height="900" loading="lazy" alt="${esc(p.name)}, artist's impression"></a>`).join("")}</div>` : ""}${p.videos ? `<h2>Videos</h2><div class="vids">${p.videos.map(([f, c]) => `<figure><video controls preload="none" playsinline width="720" height="1280" poster="${M}${f}-poster.webp" aria-label="${esc(c)}"><source src="${M}${f}.mp4" type="video/mp4"><a href="${M}${f}.mp4">Watch the video</a></video><figcaption>${esc(c)}</figcaption></figure>`).join("")}</div><p>${esc(p.videoNote)}</p>` : ""}${p.poster ? `<figure class="pic"><img src="${M}${p.poster[0]}.webp" width="${p.poster[1]}" height="${p.poster[2]}" loading="lazy" alt="Bhavika Home Estate poster for ${esc(p.name)}"></figure>` : ""}${p.read ? `<p><a href="${p.read[0]}">${esc(p.read[1])}</a></p>` : ""}${p.files.length ? `<h2>Downloads</h2><ul>${p.files.map(([f, t]) => `<li><a href="/files/${f}">${esc(t)}</a></li>`).join("")}</ul>` : ""}<p class="meta" style="margin-top:2.5rem">Details come from the developer's material. Images are artist's impressions, reference images or plans and are not to scale. Verify everything with the developer and RERA before you pay. This page is not a legal offer.</p></div><aside class="side"><div class="ask">${p.upcoming ? `<h2>Want an update?</h2><p>We will tell you when this project is registered with RERA.</p><a class="btn main" href="${ask}">Ask for updates</a>` : `<h2>Interested in this project?</h2><p>Ask for price, availability and a site visit.</p><a class="btn main" href="${ask}">Send an enquiry</a>`}<a class="btn" href="tel:+919729861211">Call 97298 61211</a><a class="btn" href="https://wa.me/919729861211?text=${encodeURIComponent(`Hello, I am interested in ${p.name}, ${p.place}.`)}" rel="noopener">WhatsApp</a></div></aside></div></article><section></section>`,
		}),
	);
}

const cards = live
	.map((p) => `<li><a href="${url(p)}" tabindex="-1" aria-hidden="true"><img src="${M}${p.img}.webp" width="1200" height="675" loading="lazy" alt=""></a><h3><a href="${url(p)}">${esc(p.name)}</a></h3><p class="st">${esc(p.place)}. ${esc(p.kind)}</p><p>${esc(p.line)}</p><p class="st">${p.upcoming ? "Upcoming. " : ""}RERA: ${esc(p.rera)}</p>${p.qr ? `<img class="qr" src="${M}${p.qr}.png" width="360" height="360" loading="lazy" alt="RERA QR code for this project">` : ""}<p class="pa"><a class="btn" href="${url(p)}">View details</a>${p.upcoming ? "" : `<a href="#enquire" data-about="${esc(`${p.name}, ${p.place}`)}">Enquire</a>`}</p></li>`)
	.join("");
const ups = upcoming
	.map((u) => `<li><img src="${M}${u.img}.webp" width="1200" height="675" loading="lazy" alt="Representative image"><h3>${esc(u.name)}</h3><p class="st">${esc(u.place)}. Upcoming. Licence received, RERA awaited</p>${list(u.points)}</li>`)
	.join("");
const file = "public/index.html";
const html = readFileSync(file, "utf8");
const out = html.replace(/<!--projects-->[\s\S]*<!--\/projects-->/, () => `<!--projects--><section id="properties"><div class="wrap"><h2>Featured projects</h2><ul class="pj">${cards}</ul></div></section>\n<section class="areas" id="upcoming"><div class="wrap"><h2>Upcoming highlights</h2><p class="lead">Licence received, RERA registration awaited. This is information only. No booking or payment is being taken for these projects until they are registered. Images are representative.</p><ul class="pj">${ups}</ul></div></section><!--/projects-->`);
if (!out.includes('class="pj"')) throw new Error("Project marker missing in public/index.html");
writeFileSync(file, out);
console.log(`Built ${live.length} projects`);
