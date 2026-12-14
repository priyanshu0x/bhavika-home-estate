// Builds public/blog/ from the articles below, reusing the header, footer and styles of public/index.html.
// Run: npm run blog
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { esc, page } from "./site.mjs";

const DATE = { iso: "2026-11-29", text: "29 November 2026" };

// body: [heading, ...paragraphs]. A paragraph that is an array becomes a list.
const articles = [
	{
		slug: "how-to-calculate-the-value-of-a-plot",
		img: "a-plots",
		alt: "Laid-out plots and roads seen from above",
		posters: ["insight-plot-value"],
		title: "How to calculate the value of a plot",
		intro: "A simple way to estimate what a plot is worth, with our valuation of Antriksh Central Greens in Sector 22, Rewari.",
		body: [
			["The formula", "Plot value = base rate × area × (1 + premium for location and other advantages).", "The base rate is what similar plots nearby sell for. The premium reflects what makes this plot better or worse than the average."],
			["What changes the premium", ["Location within the sector", "Connectivity and infrastructure", "Development around the site", "The builder's reputation", "Demand and expected growth", "Amenities and green space"], "Better location usually means a higher value. A poor approach road, a power line or a drain next to the plot can mean a discount."],
			["Our valuation of Antriksh Central Greens", "For plots in Antriksh Central Greens, Sector 22, Rewari, we take a market base rate of ₹70,000 to ₹75,000 per sq yd. We add about 15% for the location in a well-inhabited sector, the developer, and connectivity to NH-71 and NH-8.", "That gives our estimate of ₹80,500 to ₹86,250 per sq yd.", "This is Bhavika Home Estate's own estimate, not the developer's price and not a promise. The project is awaiting RERA registration, and no booking is being taken until it is registered."],
			["Use it yourself", "Find recent sale prices of similar plots in the same sector, not asking prices. Decide on a premium or discount for the specific plot, and multiply. If the asking price is far above your figure, ask why."],
		],
	},
	{
		slug: "why-rewari-real-estate",
		posters: ["insight-rewari"],
		img: "a-rewari",
		alt: "Artist's impression of towers beside NH-71 in Sector 22, Rewari",
		title: "Why buyers are looking at Rewari",
		intro: "Highways, industry and a planned rapid rail corridor are bringing attention to Rewari. Here is what is driving it, and what to check.",
		body: [
			["Where Rewari sits", "Rewari is in the National Capital Region, on the road and rail routes between Gurgaon, Narnaul and Rajasthan. NH-48 (the old NH-8), NH-11 and NH-352, still widely called NH-71, all serve the area.", "Many newer sectors, including 22, 33 and 34, lie close to the highway junctions on the Narnaul bypass side."],
			["Work brings housing demand", "IMT Bawal and Dharuhera are established industrial areas. Factories, warehouses and logistics firms need staff, and staff need homes, shops and schools. Plans for more industrial and logistics space would add to this if they are built."],
			["What is planned", ["A rapid rail (RRTS) corridor from Delhi towards Alwar, with stations proposed in the Rewari area", "A greenfield expressway between Delhi and Jaipur", "Further industrial and warehousing zones"], "Planned is not the same as built. Routes and dates change, so check the current status with the authority before you pay a premium for it."],
			["What you can buy", "Licensed plotted colonies, including DDJAY plots, are common in the newer sectors. There are also high-street shops, affordable group housing, industrial plots in Bawal and farmland around the city."],
			["Our view: the next Gurgaon", "We see Rewari as the next growth hotspot in NCR and on the path to becoming the next Gurgaon over the next five to ten years. Industry, logistics, the proposed RRTS and new highways are the reasons.", "This is the view of Bhavika Home Estate, not an official statistic or a promise. Returns are not guaranteed and prices can fall."],
			["Buy with care", "We believe in Rewari, and we still tell clients the same thing: prices can fall as well as rise. Choose a RERA-registered project, check access and services on the ground, and buy what you can afford to hold."],
		],
	},
	{
		slug: "why-invest-in-residential-plots",
		posters: ["insight-plots"],
		img: "a-resplots",
		alt: "Row of new houses beside open land",
		title: "Why invest in residential plots",
		intro: "A plot gives you land, freedom to build and low upkeep. It also needs patience. Here are both sides.",
		body: [
			["Land does not wear out", "A building ages and needs repair. Land does not. In a good location the supply of plots is limited, and that scarcity is what buyers hope will support the price over time."],
			["Freedom to build", "You decide when to build, how to build and how to use the house, within the approved rules. You can live in it, rent it, or keep the land until you are ready."],
			["Low holding cost", "There is no lift, no clubhouse and no repainting to pay for on an empty plot. Budget for maintenance in a gated colony, local taxes and keeping the boundary safe."],
			["Our view on growth", "Our figure for long-term growth in residential plots is 12–18% CAGR, and 14–18% over the next three to five years for plots in Tier-II cities like Rewari.", "This is the view of Bhavika Home Estate, not an official statistic or a promise. Returns are not guaranteed and prices can fall."],
			["What can go wrong", ["An empty plot earns no rent", "Selling can take time", "An unapproved colony can block registration, loans and electricity", "Prices move in cycles and no return is guaranteed"]],
			["Choose well", "Prefer a licensed and RERA-registered project. Match the plot number to the approved layout, confirm the facing and road width, and check water, sewer and power at the site."],
		],
	},
	{
		slug: "real-estate-in-your-portfolio",
		posters: ["insight-growth", "insight-real-estate", "insight-asset-class"],
		img: "a-portfolio",
		alt: "Handshake over a model house and keys",
		title: "Where property fits in your savings",
		intro: "Property can balance a portfolio of deposits, gold and shares. How much to hold depends on your needs, not on a slogan.",
		body: [
			["What property does well", ["It is a tangible asset you can use", "Rent can give a regular income", "Over long periods, prices and rents often move with inflation", "It does not swing from day to day like shares"]],
			["Our view on returns", "Our figure for Indian real estate is 12–18% CAGR over the long term. In our outlook for the next three to five years we put gold at 8–10%, fixed deposits at 7–9%, equity at 6–8%, commercial property at 10–12% and Tier-II residential plots at 14–18%.", "Our poster also suggests 40–50% of a wealthy portfolio in real estate, 20–30% in equity, and 10–20% each in gold and in cash or deposits. This is the view of Bhavika Home Estate, not an official statistic or a promise. Returns are not guaranteed and prices can fall."],
			["What it does badly", "Property is slow to sell, costly to buy and hard to split. One home can hold most of a family's money in a single place, which is a risk of its own."],
			["Decide your share", "There is no single right percentage. Keep an emergency fund first. Then count your home loan, other debts, income and the years you can wait. A financial adviser can help you set a limit."],
			["Plot, flat, shop or land", "A plot suits patience and a future home. A flat suits use or rent. A shop suits income and needs more study. Farmland needs the closest look at records and access."],
			["Review it", "Look at your property every year: rent, tax, upkeep and what similar places have sold for. Our portfolio management service helps clients keep this record and decide what to hold or sell."],
		],
	},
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

const words = (a) => [a.intro, ...a.body.flat(2)].join(" ").split(/\s+/).length;
const minutes = (a) => `${Math.max(2, Math.round(words(a) / 200))} min read`;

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
<div class="grid">${rest.map((a, i) => card(a, i < 2)).join("")}</div></div>`,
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
			main: `<article class="wrap post"><p class="crumb"><a href="/blog/">All blogs</a></p><h1>${esc(a.title)}</h1><p class="intro">${esc(a.intro)}</p><p class="meta">Bhavika Home Estate, ${DATE.text}, ${minutes(a)}</p><img class="hero-img" src="/img/${a.img}.webp" width="1200" height="675" alt="${esc(a.alt)}"><div class="cols"><div class="text">${text}${(a.posters ?? []).map((f) => `<figure class="pic"><img src="/projects-media/${f}.webp" width="1000" height="1050" loading="lazy" alt="Bhavika Home Estate insight poster"><figcaption>Our view. Figures are not guaranteed.</figcaption></figure>`).join("")}<p class="meta" style="margin-top:2.5rem">This is general information, not legal or tax advice. Rules and rates change, so confirm them with the authority or a professional before you act.</p></div><aside class="side"><nav aria-label="In this article"><h2>In this article</h2><ol>${a.body.map(([h]) => `<li><a href="#${id(h)}">${esc(h)}</a></li>`).join("")}</ol></nav><div class="ask"><h2>Have a property in mind?</h2><p>Talk to our Rewari office before you decide.</p><a class="btn main" href="/#enquire">Send an enquiry</a><a class="btn" href="tel:+919729861211">Call 97298 61211</a></div></aside></div></article><section><div class="wrap"><h2 style="margin-bottom:2rem">Read next</h2><div class="grid">${related.map((r) => card(r)).join("")}</div></div></section>`,
		}),
	);
});
console.log(`Built ${articles.length} articles`, articles.map((a) => `${a.slug}: ${words(a)} words`));
