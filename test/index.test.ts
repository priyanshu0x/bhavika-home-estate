import { afterEach, beforeEach, describe, expect, it, vi } from "vite-plus/test";
import worker from "../src/index.ts";

const SITE = "https://bhavikahomeestate.com";
const valid = {
	name: "Asha Rao",
	phone: "+91 98765 43210",
	inquiry: "Looking for a 200 sq yd plot.\nNear Sector 22.",
	website: "",
	token: "good-token",
};

let sent: any[];
let logged: unknown[][];
let env: any;
let google: any;
let googleCalls: { url: string; body: string }[];

beforeEach(() => {
	sent = [];
	googleCalls = [];
	google = { success: true, hostname: "bhavikahomeestate.com" };
	env = {
		CAPTCHA_HOSTS: "bhavikahomeestate.com,www.bhavikahomeestate.com",
		RECAPTCHA_SECRET: "s3cret",
		LIMITER: { limit: async () => ({ success: true }) },
		EMAIL: {
			send: async (m: any) => {
				sent.push(m);
				return { messageId: "1" };
			},
		},
	};
	vi.stubGlobal("fetch", async (url: any, init: any) => {
		googleCalls.push({ url: String(url), body: String(init.body) });
		if (google instanceof Error) throw google;
		return Response.json(google);
	});
	logged = [];
	vi.stubGlobal("console", { ...console, error: (...args: unknown[]) => logged.push(args) });
});
afterEach(() => {
	vi.unstubAllGlobals();
	vi.restoreAllMocks();
});

function post(body: unknown = valid, headers: Record<string, string> = {}) {
	return worker.fetch(
		new Request(`${SITE}/api/enquiry`, {
			method: "POST",
			headers: { "content-type": "application/json", origin: SITE, ...headers },
			body: typeof body === "string" ? body : JSON.stringify(body),
		}),
		env,
	);
}

describe("request checks", () => {
	it("returns 404 for other API paths", async () => {
		expect((await worker.fetch(new Request(`${SITE}/api/other`), env)).status).toBe(404);
	});
	it("rejects GET", async () => {
		const r = await worker.fetch(new Request(`${SITE}/api/enquiry`), env);
		expect(r.status).toBe(405);
		expect(r.headers.get("allow")).toBe("POST");
	});
	it("rejects another origin", async () => {
		expect((await post(valid, { origin: "https://evil.example" })).status).toBe(403);
	});
	it("rejects a malformed origin", async () => {
		expect((await post(valid, { origin: "null" })).status).toBe(403);
	});
	it("rejects non-JSON content", async () => {
		expect((await post("a=b", { "content-type": "text/plain" })).status).toBe(415);
	});
	it("rejects a body over 10 KB", async () => {
		expect((await post({ ...valid, inquiry: "x".repeat(11000) })).status).toBe(413);
	});
	it("measures the body limit in bytes", async () => {
		expect((await post({ ...valid, inquiry: "अ".repeat(4000) })).status).toBe(413);
	});
	it.each(["{oops", "null", "[]", '"x"'])("rejects body %s", async (b) => {
		expect((await post(b)).status).toBe(400);
	});
	it("returns 429 when rate limited", async () => {
		env.LIMITER.limit = async () => ({ success: false });
		expect((await post()).status).toBe(429);
		expect(googleCalls).toHaveLength(0);
	});
	it("rate limits by visitor IP", async () => {
		const keys: string[] = [];
		env.LIMITER.limit = async ({ key }: any) => (keys.push(key), { success: true });
		await post(valid, { "cf-connecting-ip": "203.0.113.9" });
		expect(keys).toEqual(["203.0.113.9"]);
	});
});

describe("fields", () => {
	it("accepts a filled honeypot without sending", async () => {
		expect((await post({ ...valid, website: "http://spam" })).status).toBe(200);
		expect(sent).toHaveLength(0);
		expect(googleCalls).toHaveLength(0);
	});
	it.each([
		["name", ""],
		["name", 5],
		["name", "x".repeat(101)],
		["phone", "12"],
		["phone", "call me maybe"],
		["inquiry", "x".repeat(2001)],
		["inquiry", 7],
		["inquiry", "  "],
	])("rejects %s = %s", async (field, value) => {
		const r = await post({ ...valid, [field]: value });
		expect(r.status).toBe(400);
		expect(((await r.json()) as any).field).toBe(field);
		expect(googleCalls).toHaveLength(0);
	});
});

describe("captcha", () => {
	it("rejects a missing token", async () => {
		expect((await post({ ...valid, token: "" })).status).toBe(400);
	});
	it("sends the secret, token and IP to Google", async () => {
		await post(valid, { "cf-connecting-ip": "203.0.113.9" });
		expect(googleCalls[0].url).toBe("https://www.google.com/recaptcha/api/siteverify");
		const p = new URLSearchParams(googleCalls[0].body);
		expect([p.get("secret"), p.get("response"), p.get("remoteip")]).toEqual([
			"s3cret",
			"good-token",
			"203.0.113.9",
		]);
	});
	it("rejects a failed check", async () => {
		google = { success: false, "error-codes": ["timeout-or-duplicate"] };
		expect((await post()).status).toBe(400);
		expect(sent).toHaveLength(0);
	});
	it("rejects a token from another hostname", async () => {
		google = { success: true, hostname: "evil.example" };
		expect((await post()).status).toBe(400);
		expect(sent).toHaveLength(0);
	});
	it("reports our own secret problem as a server error", async () => {
		google = { success: false, "error-codes": ["invalid-input-secret"] };
		expect((await post()).status).toBe(502);
	});
	it("returns 502 when Google is unreachable", async () => {
		google = new Error("down");
		expect((await post()).status).toBe(502);
		expect(sent).toHaveLength(0);
	});
});

describe("email", () => {
	it("sends the enquiry", async () => {
		const r = await post();
		expect(r.status).toBe(200);
		expect(await r.json()).toEqual({ ok: true });
		expect(sent).toHaveLength(1);
		const m = sent[0];
		expect(m.to).toBe("bhavikahomestate@gmail.com");
		expect(m.from.email).toBe("enquiry@bhavikahomeestate.com");
		for (const v of [valid.name, valid.phone, valid.inquiry]) expect(m.text).toContain(v);
	});
	it("strips line breaks from the name and subject", async () => {
		await post({ ...valid, name: "Asha\r\nBcc: x@evil.example" });
		expect(sent[0].subject).not.toMatch(/[\r\n]/);
		expect(sent[0].text).toContain("Asha Bcc: x@evil.example");
	});
	it("puts the name in the subject", async () => {
		await post();
		expect(sent[0].subject).toBe("Website enquiry from Asha Rao");
	});
	it("escapes HTML", async () => {
		await post({ ...valid, inquiry: `<img src=x onerror="a()"> & 'q'` });
		expect(sent[0].html).not.toContain("<img");
		expect(sent[0].html).toContain("&lt;img src=x onerror=&quot;a()&quot;&gt; &amp; &#39;q&#39;");
	});
	it("returns 502 and logs no customer data when sending fails", async () => {
		env.EMAIL.send = async () => {
			throw Object.assign(new Error("boom Asha Rao"), { code: "E_DAILY_LIMIT_EXCEEDED" });
		};
		expect((await post()).status).toBe(502);
		const log = JSON.stringify(logged);
		expect(log).toContain("E_DAILY_LIMIT_EXCEEDED");
		expect(log).not.toContain("Asha Rao");
	});
});

describe("video ranges", () => {
	const get = (range?: string) => {
		env.ASSETS = {
			fetch: async () =>
				new Response(new Uint8Array([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]), {
					headers: { "content-type": "video/mp4" },
				}),
		};
		return worker.fetch(
			new Request(`${SITE}/projects-media/a.mp4`, { headers: range ? { range } : {} }),
			env,
		);
	};
	it.each([
		["bytes=0-1", "bytes 0-1/10", [0, 1]],
		["bytes=7-", "bytes 7-9/10", [7, 8, 9]],
		["bytes=-2", "bytes 8-9/10", [8, 9]],
		["bytes=8-99", "bytes 8-9/10", [8, 9]],
	])("serves %s", async (range, contentRange, bytes) => {
		const r = await get(range);
		expect(r.status).toBe(206);
		expect(r.headers.get("content-range")).toBe(contentRange);
		expect(r.headers.get("content-type")).toBe("video/mp4");
		expect([...new Uint8Array(await r.arrayBuffer())]).toEqual(bytes);
	});
	it.each(["bytes=10-", "bytes=5-2", "bytes=-0"])("rejects %s", async (range) => {
		const r = await get(range);
		expect(r.status).toBe(416);
		expect(r.headers.get("content-range")).toBe("bytes */10");
	});
	it("serves the whole file without a range", async () => {
		const r = await get();
		expect(r.status).toBe(200);
		expect(r.headers.get("accept-ranges")).toBe("bytes");
	});
	it("passes through a missing file", async () => {
		env.ASSETS = { fetch: async () => new Response(null, { status: 404 }) };
		const r = await worker.fetch(
			new Request(`${SITE}/projects-media/x.mp4`, { headers: { range: "bytes=0-1" } }),
			env,
		);
		expect(r.status).toBe(404);
	});
});
