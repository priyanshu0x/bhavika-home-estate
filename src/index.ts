const TO = "bhavikahomestate@gmail.com";
const FROM = { email: "enquiry@bhavikahomeestate.com", name: "Bhavika Home Estate website" };
const MAX_BYTES = 10 * 1024;

type Enquiry = Record<"name" | "phone" | "inquiry", string>;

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
			"inquiry",
			(v) => v.length >= 2 && v.length <= 2000,
			"Tell us what you are looking for, in up to 2,000 characters.",
		],
	];
	const out = {} as Enquiry;
	for (const [field, ok, error] of rules) {
		const raw = body[field] ?? "";
		if (typeof raw !== "string") return { field, error };
		const value = field === "inquiry" ? raw.trim() : oneLine(raw);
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
		["Inquiry", q.inquiry],
	];
	await env.EMAIL.send({
		to: TO,
		from: FROM,
		subject: `Website enquiry from ${q.name}`,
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

// Static assets ignore Range headers, and Safari needs them to play video.
async function serveVideo(request: Request, env: Env): Promise<Response> {
	const asset = await env.ASSETS.fetch(new Request(request.url));
	if (!asset.ok) return asset;
	const headers = new Headers(asset.headers);
	headers.set("accept-ranges", "bytes");
	const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("range") ?? "");
	if (!range || (!range[1] && !range[2]))
		return new Response(request.method === "HEAD" ? null : asset.body, { headers });

	const file = await asset.arrayBuffer();
	const size = file.byteLength;
	const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
	const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
	if (start > end) {
		return new Response(null, { status: 416, headers: { "content-range": `bytes */${size}` } });
	}
	headers.set("content-range", `bytes ${start}-${end}/${size}`);
	headers.set("content-length", String(end - start + 1));
	headers.delete("etag");
	return new Response(request.method === "HEAD" ? null : file.slice(start, end + 1), {
		status: 206,
		headers,
	});
}

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		const { pathname } = new URL(request.url);
		if (pathname === "/api/enquiry") return handleEnquiry(request, env);
		if (pathname.endsWith(".mp4")) return serveVideo(request, env);
		return fail(404, "Not found.");
	},
};
