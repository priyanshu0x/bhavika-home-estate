import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig(({ mode }) => ({
	accountId: "c55265066fc50c444b8912509ee29d95",
	worker: {
		name: "bhavika-home-estate",
		compatibilityDate: "2026-11-23",
		entrypoint,
		assets: { runWorkerFirst: ["/api/*", "/projects-media/*.mp4"] },
		domains: ["bhavikahomeestate.com", "www.bhavikahomeestate.com"],
		observability: { enabled: true },
		env: {
			// Google's public test keys always report this hostname, so it is only accepted in development.
			CAPTCHA_HOSTS: bindings.text(
				mode === "production"
					? "bhavikahomeestate.com,www.bhavikahomeestate.com"
					: "testkey.google.com",
			),
			ASSETS: bindings.assets(),
			RECAPTCHA_SECRET: bindings.secret(),
			LIMITER: bindings.rateLimit({ namespace: "29101", simple: { limit: 5, period: 60 } }),
			EMAIL: bindings.sendEmail({
				allowedSenderAddresses: ["enquiry@bhavikahomeestate.com"],
				destinationAddress: "bhavikahomestate@gmail.com",
			}),
		},
	},
}));
