// Builds public/blog/ from the articles below, reusing the header, footer and styles of public/index.html.
// Run: npm run blog
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const DATE = { iso: "2026-11-29", text: "29 November 2026" };

// body: [heading, ...paragraphs]. A paragraph that is an array becomes a list.
const articles = [
	{
		slug: "documents-to-check-before-buying-property-haryana",
		img: "a-documents",
		alt: "Person signing papers at a table",
		title: "Documents to check before buying property in Haryana",
		intro: "A property is only as good as its papers. Here is what to ask for, what each document tells you, and when to walk away.",
		body: [
			["Start with the sale deed and its history", "The registered sale deed shows how the present owner got the property. One deed is not enough. Ask for the earlier deeds too, so you can follow ownership from one person to the next without a gap.", "Compare names, shares, boundaries and area across the deeds. If the area grows from one deed to the next, or a name appears with no document behind it, ask for an explanation in writing and show it to a lawyer."],
			["For land, read the jamabandi and mutation", "The jamabandi is Haryana's record of rights. It lists the recorded owners, their shares and the land's khewat and khasra numbers. The state publishes it online at jamabandi.nic.in.", "Mutation, called intkal, is the entry that records a change of owner. Check that the last sale or inheritance has been mutated. Where land is held jointly, confirm whether it has been partitioned, because a co-owner may be selling a share and not a particular piece of ground."],
			["Look for loans, disputes and unpaid dues", "Ask for an encumbrance search at the sub-registrar's office and a lawyer's title report. These help show mortgages, charges and court cases that a seller may not mention.", ["Latest property tax receipt", "Electricity and water bills with no arrears", "Loan closure letter and the original deed, if the property was mortgaged", "No-dues certificate from the society or builder, for a resale flat"]],
			["For a new project, check its registration", "Search for the project on the Haryana RERA website. Compare the registered name, land, phase and completion date with what you are being shown.", "Under the RERA Act a promoter cannot take more than 10 percent of the price before a written, registered agreement for sale. If you are asked for more than that on a receipt alone, stop."],
			["Before you pay", ["Match the seller's identity and PAN with the deed", "If someone else signs, verify the power of attorney at the office where it was registered", "Put every promise in the agreement", "Pay through the bank and keep receipts", "Have your own lawyer read the final draft"]],
		],
	},
	{
		slug: "buying-a-plot-in-rewari-checklist",
		img: "a-plots",
		alt: "Laid-out plots and roads seen from above",
		title: "Buying a plot in Rewari: a ground-level checklist",
		intro: "Plots look simple, which is why problems get missed. Use this list on your first and second visits.",
		body: [
			["Know what kind of plot it is", "A plot in a licensed or approved colony, a plot inside the old village boundary and a piece of farmland cut into plots are three different things. They differ in building permission, services, loan eligibility and resale.", "Ask which one it is before you ask the price. Then ask for the document that proves it: the licence, the approved layout plan or the land record."],
			["Find the exact piece of ground", "Take the layout plan with you and locate the plot by its number, not by a painted board. Measure the sides. Note the road in front and check its width against the plan.", "If the plot is part of a larger khasra number, ask for a demarcation so that the boundary on paper and the boundary on the ground agree."],
			["Check services where you stand", ["Is the approach road public, and is it built?", "Where do the water and sewer lines end today?", "Is there an electricity connection nearby?", "Where does rainwater go? Visit after rain if you can", "Is there a high-tension line or a drain next to the plot?"]],
			["Think about the area, not only the plot", "Rewari sits on the road and rail routes south of Gurgaon, with the Dharuhera and Bawal industrial areas close by. Announced projects can influence prices for years before anything opens.", "Pay for what exists today. Treat a planned road or station as a possibility, and check its status with the authority that is building it."],
			["Plan the exit before you enter", "Ask what similar plots have actually sold for, and how long they took to sell. A corner plot on a narrow lane can be harder to sell than a smaller plot on a good road.", "If you may build later, confirm the permitted use, floors and setbacks before you buy, because these decide what the land is worth to you."],
		],
	},
	{
		slug: "cost-of-buying-property-haryana",
		img: "a-costs",
		alt: "House keys held above small model houses",
		title: "The full cost of buying property in Haryana",
		intro: "The price on the brochure is the first number, not the last. Budget for these before you agree to anything.",
		body: [
			["Stamp duty", "Stamp duty is paid to the state when the deed is registered. Commonly quoted 2026 rates in Haryana are below. Within municipal limits they are higher than outside.", ["Municipal areas: 7 percent for men, 5 percent for women, 6 percent for joint ownership", "Rural areas: 5 percent for men, 3 percent for women, 4 percent for joint ownership"], "It is worked out on the agreed price or the collector rate, whichever is higher. Look up the collector rate for the exact location and confirm the current percentage with the registration office before you budget."],
			["Registration fee", "A separate fee is charged to register the deed. It follows a slab based on the property's value, so it does not rise evenly with the price. Check the current slab when you book your appointment."],
			["Tax you deduct from the seller", "If the price or stamp duty value is ₹50 lakh or more and the seller is resident in India, the buyer deducts 1 percent tax and deposits it with the Income Tax Department. Where several people buy together, the total value counts.", "Different rules apply when the seller is a non-resident. Speak to a chartered accountant before the first payment, because the duty to deduct is yours."],
			["Costs that are easy to forget", ["Lawyer's title search and drafting", "Bank processing, valuation and legal charges on a loan", "Brokerage, agreed in writing at the start", "Parking, club, power back-up and preferred-location charges in a new project", "Maintenance deposit and transfer fees", "GST on an under-construction home, where it applies"]],
			["Make one sheet", "Write down the price, every charge above, and when each one is due. Ask the seller or builder to confirm it by email. A home that fits your budget at the booking stage should still fit on the day you register."],
		],
	},
	{
		slug: "agricultural-land-haryana-change-of-land-use",
		img: "a-farmland",
		alt: "Combine harvester working in a field",
		title: "Agricultural land: what you can and cannot do with it",
		intro: "Farmland near a growing town is tempting. Its value depends on records, access and the use the law allows.",
		body: [
			["Records come first", "Get a recent copy of the jamabandi and check the owner's name, share and the type of land. Ask for the mutation that brought the land to the present owner and for the girdawari, the crop and possession record.", "Joint holdings need care. If several family members own a share, find out whether all of them will sign, or whether the land has been formally partitioned."],
			["Access decides usefulness", "Walk from the public road to the field. If you must cross someone else's land, ask what right of way exists and where it is recorded. A path that people use out of habit is not the same as a recorded one.", "Look at the source of water, the electricity connection and how the land drains."],
			["Change of land use", "You cannot assume farmland may be used for houses, a warehouse or a factory. In a controlled area of Haryana, permission for change of land use, known as CLU, is required before such a project is carried out. Applications are made online to the competent authority.", "Permission depends on the development plan, the road and the proposed use. A seller saying that CLU is easy here is not a permission. Ask to see the order, and read its conditions."],
			["Small pieces and unapproved colonies", "Be careful when a field is sold as small residential plots. Without a licence or approval, you may face trouble with registration, electricity, loans and building plans. Ask the town planning office about the exact khasra number before you pay anything."],
			["Questions for the seller", ["Is any part under acquisition or litigation?", "Is there a tenant or someone else cultivating it?", "Is there a bank loan against the land?", "Which khasra numbers are included, and has the land been demarcated?", "Will every co-owner be present at registration?"]],
		],
	},
	{
		slug: "how-to-choose-a-shop-or-commercial-space",
		img: "a-shops",
		alt: "Busy market street with shops and scooters",
		title: "How to choose a shop or commercial space",
		intro: "A shop earns from the people who pass it. Judge the footfall and the paperwork with the same care.",
		body: [
			["Count people before you count square feet", "Stand outside on a weekday morning, a weekday evening and a Sunday. Note who passes, whether they stop, and where they park. Ten minutes of watching will tell you more than a brochure.", "Compare the same shop on both sides of the road. A divider, a drain or a missing turn can cut a location in half."],
			["Understand the area you pay for", "Ask for carpet area, the usable floor inside the walls, as well as the super area being charged. Two shops with the same super area can have very different usable space.", "Check the frontage, ceiling height, signage space, water point and power load. These matter more to a tenant than the total size."],
			["Permitted use and approvals", ["Is commercial use allowed on this plot and this floor?", "Has the building received its occupation certificate?", "Are there limits on food, storage or late hours?", "Is fire safety in place?", "For a new project, is it registered with RERA?"]],
			["If there is a tenant already", "Read the lease. Check the rent, the deposit, the lock-in, who pays maintenance and tax, and how rent increases. Ask for bank entries that show the rent being received.", "A high rent from a tenant who may leave next month is not a return. Look at what nearby shops actually rent for."],
			["Assured return offers", "Some sellers promise a fixed monthly return until possession. Ask who pays it, from what money, and what happens if they stop. Value the shop without the promise, and then decide."],
		],
	},
	{
		slug: "industrial-property-what-to-check",
		img: "a-industrial",
		alt: "Aisle between tall racks in a warehouse",
		title: "Industrial sheds and warehouses: what to check",
		intro: "For a factory or warehouse, the wrong road or power load can cost more than the land.",
		body: [
			["Begin with your operation", "Write down what the building must do: floor load, height, number of docks, truck size, power, water, staff and storage. A cheap shed that cannot take your machines is not cheap.", "Leave space for growth, and for trucks to wait without blocking the road."],
			["Zoning and permission", "Confirm that industrial or warehousing use is allowed at the exact location. In an industrial estate, ask for the allotment letter, the transfer rules, and any deadline for building or starting production.", "Outside an estate, check the land use permission and its conditions. Ask whether your activity needs pollution-control consent, and at what stage."],
			["Roads, power and water", ["Road width from the highway to the gate, including the narrowest point", "Turning space for your longest vehicle", "Sanctioned power load, and the time and cost to raise it", "Water source, drainage and effluent disposal", "Mobile and data connectivity"]],
			["Inspect the building", "Have an engineer look at the structure, roof, floor and wiring. Ask for approved plans, the completion or occupation certificate and fire approval. Unapproved extensions can cause trouble with insurance and loans."],
			["Compare the whole cost", "Put rent or price beside transport, power, labour and the time to become operational. Bawal, Dharuhera and the Gurgaon belt each suit different businesses. A location that is a little dearer but saves an hour per truck may win over a year."],
		],
	},
];

const mannat = [
	["things-to-check-before-buying-a-property-in-gurgaon-2026-buyers-guide", "Things to Check Before Buying a Property in Gurgaon (2026 Buyer’s Guide)", "April 1, 2026", "b-1"],
	["sobha-crescent-63a", "Best Investment Opportunities in Sobha Crescent 63A", "July 19, 2026", "b-2"],
	["benefits-of-investing-in-plots", "Benefits of Investing in Plots: A Complete Guide for Smart Real Estate Investors", "July 19, 2026", "b-3"],
	["commercial-projects-in-noida-expressway", "Upcoming Commercial Projects in Noida Expressway", "September 18, 2025", "b-4"],
	["list-of-top-10-builders-in-gurgaon", "List of Top 10 Builders in Gurgaon", "September 16, 2025", "b-6"],
	["noida-greater-noida-expressway-projects-upcoming", "Upcoming Real Estate Projects on Noida-Greater Noida Expressway", "September 8, 2025", "b-7"],
];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const words = (a) => [a.intro, ...a.body.flat(2)].join(" ").split(/\s+/).length;
const minutes = (a) => `${Math.max(2, Math.round(words(a) / 200))} min read`;

const home = readFileSync("public/index.html", "utf8");
const between = (a, b) => home.slice(home.indexOf(a), home.indexOf(b, home.indexOf(a)) + b.length);
const css = between("<style>", "</style>").slice(7, -8);
const icon = home.match(/<link rel="icon".*?>/)[0];
const header = between("<header", "</header>").replaceAll('href="#main"', 'href="/"').replaceAll('href="#', 'href="/#');
const footer = between("<footer>", "</footer>");
const bar = home.slice(home.indexOf('<div class="bar">'), home.indexOf("<script>\n(function"));

const extra = `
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
.sister{background:var(--mist)}
.sister .card h3{font-size:1.25rem}
.sister .card img{border:0}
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
@media (max-width:60rem){.feat,.cols{grid-template-columns:1fr}.side{position:static}.side nav{display:none}.card,.card.wide{grid-column:span 3}}
@media (max-width:44rem){.card,.card.wide{grid-column:1/-1}}
`;

function page({ title, description, path, image, main, ld }) {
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

const url = (a) => `/blog/${a.slug}/`;
const card = (a, wide) => `<article class="card${wide ? " wide" : ""}"><a href="${url(a)}" tabindex="-1" aria-hidden="true"><img src="/img/${a.img}.webp" width="1200" height="675" loading="lazy" alt=""></a><h3><a href="${url(a)}">${esc(a.title)}</a></h3><p>${esc(a.intro)}</p><p class="meta">${DATE.text}, ${minutes(a)}</p></article>`;

rmSync("public/blog", { recursive: true, force: true });
mkdirSync("public/blog", { recursive: true });

const [first, ...rest] = articles;
writeFileSync(
	"public/blog/index.html",
	page({
		title: "Blogs",
		description: "Guides to buying plots, homes, shops, land and industrial property in Rewari and Haryana.",
		path: "/blog/",
		image: `/img/${first.img}.webp`,
		main: `<div class="wrap blog-top"><h1>Blogs</h1><p class="lead">Guides for buying, selling and investing in property in Rewari, Gurgaon and Delhi NCR.</p></div>
<div class="wrap" style="padding-bottom:clamp(4rem,8vw,6.5rem)">
<article class="feat"><a href="${url(first)}" tabindex="-1" aria-hidden="true"><img src="/img/${first.img}.webp" width="1200" height="675" alt=""></a><div><h2><a href="${url(first)}">${esc(first.title)}</a></h2><p>${esc(first.intro)}</p><p class="meta">${DATE.text}, ${minutes(first)}</p><p><a class="btn" href="${url(first)}">Read article</a></p></div></article>
<div class="grid">${rest.map((a, i) => card(a, i < 2)).join("")}</div></div>
<section class="sister"><div class="wrap"><h2>From Mannat Home Estate</h2><p class="lead">More reading on our sister firm’s website.</p><div class="grid">${mannat
			.map(([u, t, d, i]) => `<article class="card"><a href="https://mannathomeestate.com/${u}/" rel="noopener" tabindex="-1" aria-hidden="true"><img src="/img/${i}.webp" width="640" height="360" loading="lazy" alt=""></a><h3><a href="https://mannathomeestate.com/${u}/" rel="noopener">${esc(t)}</a></h3><p class="meta">${d}</p></article>`)
			.join("")}</div></div></section>`,
	}),
);

articles.forEach((a, n) => {
	const id = (h) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
	const text = a.body
		.map(([h, ...ps]) => `<h2 id="${id(h)}">${esc(h)}</h2>${ps.map((p) => (Array.isArray(p) ? `<ul>${p.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : `<p>${esc(p)}</p>`)).join("")}`)
		.join("");
	const related = [1, 2, 3].map((k) => articles[(n + k) % articles.length]);
	mkdirSync(`public/blog/${a.slug}`);
	writeFileSync(
		`public/blog/${a.slug}/index.html`,
		page({
			title: a.title,
			description: a.intro,
			path: url(a),
			image: `/img/${a.img}.webp`,
			ld: { "@context": "https://schema.org", "@type": "BlogPosting", headline: a.title, description: a.intro, datePublished: DATE.iso, image: `https://bhavikahomeestate.com/img/${a.img}.webp`, author: { "@type": "Organization", name: "Bhavika Home Estate" }, publisher: { "@type": "Organization", name: "Bhavika Home Estate" } },
			main: `<article class="wrap post"><p class="crumb"><a href="/blog/">All blogs</a></p><h1>${esc(a.title)}</h1><p class="intro">${esc(a.intro)}</p><p class="meta">Bhavika Home Estate, ${DATE.text}, ${minutes(a)}</p><img class="hero-img" src="/img/${a.img}.webp" width="1200" height="675" alt="${esc(a.alt)}"><div class="cols"><div class="text">${text}<p class="meta" style="margin-top:2.5rem">This is general information, not legal or tax advice. Rules and rates change, so confirm them with the authority or a professional before you act.</p></div><aside class="side"><nav aria-label="In this article"><h2>In this article</h2><ol>${a.body.map(([h]) => `<li><a href="#${id(h)}">${esc(h)}</a></li>`).join("")}</ol></nav><div class="ask"><h2>Have a property in mind?</h2><p>Talk to our Rewari office before you decide.</p><a class="btn main" href="/#enquire">Send an enquiry</a><a class="btn" href="tel:+919729861211">Call 97298 61211</a></div></aside></div></article><section><div class="wrap"><h2 style="margin-bottom:2rem">Read next</h2><div class="grid">${related.map((r) => card(r)).join("")}</div></div></section>`,
		}),
	);
});
console.log(`Built ${articles.length} articles`, articles.map((a) => `${a.slug}: ${words(a)} words`));
