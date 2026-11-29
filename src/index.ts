const TO = "bhavikahomestate@gmail.com";
const FROM = { email: "enquiry@bhavikahomeestate.com", name: "Bhavika Home Estate website" };
const MAX_BYTES = 10 * 1024;
const INTERESTS = ["Buy", "Sell", "Consultation", "Investment advice", "Portfolio management"];
const PROPERTY_TYPES = ["", "Residential", "Commercial", "Industrial", "Agricultural"];

type Enquiry = Record<
	"name" | "phone" | "email" | "interest" | "propertyType" | "area" | "message",
	string
>;

const fail = (status: number, error: string, extra: object = {}, headers?: HeadersInit) =>
	Response.json({ ok: false, error, ...extra }, { status, headers });

const oneLine = (s: string) => s.replace(/\s+/g, " ").trim();

const ENTITIES: Record<string, string> = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	'"': "&quot;",
	"'": "&#39;",
};
const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ENTITIES[c]);

function parse(body: Record<string, unknown>): Enquiry | { field: string; error: string } {
	const rules: [keyof Enquiry, (v: string) => boolean, string][] = [
		["name", (v) => v.length >= 2 && v.length <= 100, "Enter your name."],
		[
			"phone",
			(v) => /^\+?[\d\s()-]{8,20}$/.test(v) && v.replace(/\D/g, "").length >= 8,
			"Enter a valid phone number.",
		],
		[
			"email",
			(v) => v === "" || (v.length <= 254 && /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(v)),
			"Check the email address, or leave it empty.",
		],
		["interest", (v) => INTERESTS.includes(v), "Choose what you need help with."],
		["propertyType", (v) => PROPERTY_TYPES.includes(v), "Choose a property type from the list."],
		["area", (v) => v.length <= 100, "Keep the area under 100 characters."],
		["message", (v) => v.length <= 2000, "Keep the message under 2,000 characters."],
	];
	const out = {} as Enquiry;
	for (const [field, ok, error] of rules) {
		const raw = body[field] ?? "";
		if (typeof raw !== "string") return { field, error };
		const value = field === "message" ? raw.trim() : oneLine(raw);
		if (!ok(value)) return { field, error };
		out[field] = value;
	}
	return out;
}

async function checkCaptcha(
	token: string,
	ip: string | null,
	env: Env,
): Promise<"ok" | "rejected" | "unavailable"> {
	try {
		const body = new URLSearchParams({ secret: env.RECAPTCHA_SECRET, response: token });
		if (ip) body.set("remoteip", ip);
		const response = await fetch("https://www.google.com/recaptcha/api/siteverify", {
			method: "POST",
			headers: { "content-type": "application/x-www-form-urlencoded" },
			body: body.toString(),
			signal: AbortSignal.timeout(8000),
		});
		const result = (await response.json()) as {
			success?: boolean;
			hostname?: string;
			"error-codes"?: string[];
		};
		const codes = result["error-codes"] ?? [];
		if (codes.some((c) => c.endsWith("-input-secret"))) {
			console.error("captcha misconfigured", codes.join(","));
			return "unavailable";
		}
		const hosts: string[] = env.CAPTCHA_HOSTS.split(",");
		return result.success === true && hosts.includes(result.hostname ?? "") ? "ok" : "rejected";
	} catch (e) {
		console.error("captcha unreachable", e instanceof Error ? e.name : "unknown");
		return "unavailable";
	}
}

async function sendEnquiry(q: Enquiry, env: Env): Promise<void> {
	const rows = [
		["Name", q.name],
		["Phone", q.phone],
		["Email", q.email],
		["Looking to", q.interest],
		["Property type", q.propertyType],
		["Area", q.area],
		["Message", q.message],
	].map(([k, v]) => [k, v || "Not given"]);
	await env.EMAIL.send({
		to: TO,
		from: FROM,
		...(q.email ? { replyTo: q.email } : {}),
		subject: `Website enquiry: ${q.interest}, ${q.name}`,
		text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
		html: `<table cellpadding="8" style="font:15px/1.5 Arial,sans-serif;border-collapse:collapse">${rows
			.map(
				([k, v]) =>
					`<tr><th align="left" valign="top">${k}</th><td style="white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
			)
			.join("")}</table>`,
	});
}

async function handleEnquiry(request: Request, env: Env): Promise<Response> {
	if (request.method !== "POST") return fail(405, "Use POST.", {}, { allow: "POST" });
	if (request.headers.get("origin") !== new URL(request.url).origin)
		return fail(403, "Send the form from our website.");
	if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json"))
		return fail(415, "Send JSON.");

	const ip = request.headers.get("cf-connecting-ip");
	const { success } = await env.LIMITER.limit({ key: ip ?? "unknown" });
	if (!success) return fail(429, "Too many enquiries. Wait a minute and try again, or call us.");

	if (Number(request.headers.get("content-length") ?? 0) > MAX_BYTES)
		return fail(413, "That message is too long.");
	const bytes = await request.arrayBuffer();
	if (bytes.byteLength > MAX_BYTES) return fail(413, "That message is too long.");

	let body: unknown;
	try {
		body = JSON.parse(new TextDecoder().decode(bytes));
	} catch {
		return fail(400, "The form could not be read.");
	}
	if (typeof body !== "object" || body === null || Array.isArray(body))
		return fail(400, "The form could not be read.");
	const data = body as Record<string, unknown>;

	if (data.website) return Response.json({ ok: true });

	const enquiry = parse(data);
	if ("error" in enquiry) return fail(400, enquiry.error, { field: enquiry.field });

	if (typeof data.token !== "string" || !data.token)
		return fail(400, "Tick the “I’m not a robot” box.", { field: "captcha" });
	const captcha = await checkCaptcha(data.token, ip, env);
	if (captcha === "rejected")
		return fail(400, "The robot check expired. Tick the box again.", { field: "captcha" });
	if (captcha === "unavailable")
		return fail(502, "The robot check is not responding. Call or WhatsApp us instead.");

	try {
		await sendEnquiry(enquiry, env);
	} catch (e) {
		console.error("email failed", (e as { code?: string }).code ?? "unknown");
		return fail(502, "Your enquiry could not be sent. Call or WhatsApp us instead.");
	}
	return Response.json({ ok: true });
}

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		if (new URL(request.url).pathname === "/api/enquiry") return handleEnquiry(request, env);
		return fail(404, "Not found.");
	},
};
