# Operations

## Deploy

    npx cf auth login        # once per machine
    npm run pages
    npm test -- run
    npx cf deploy --secrets-file .dev.vars --message "What changed"

`--secrets-file` uploads the value in `.dev.vars` to production. **Make sure it holds the real reCAPTCHA secret,
not the test one**, or the live form will reject everyone. Pushing to GitHub does not deploy.

To go back, check out an earlier commit and deploy it. `npx cf workers deployments list` shows past deployments,
and the Cloudflare dashboard can also restore an earlier version.

## Local development and the form

The page carries the real site key, and Google does not accept it on localhost. To try the form locally,
temporarily set `data-sitekey` in `public/index.html` to Google's test key
`6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI` and use the test secret from `.dev.vars.example`. Put the real site key
back before committing. Local email is written to `.cloudflare/tmp/email/` and is not sent.

In development the Worker accepts only the test-key hostname. In production it accepts only the two real domains.

## reCAPTCHA

Type: v2 checkbox. Create or manage keys at https://www.google.com/recaptcha/admin. Use the **legacy secret key**,
because the Worker calls SiteVerify. To rotate:

1. Create the new key for `bhavikahomeestate.com`.
2. Put the site key in `data-sitekey` and the secret in `.dev.vars`.
3. Run `npm run pages` and deploy.

Free up to 10,000 checks a month.

## Email

Enquiries go from `enquiry@bhavikahomeestate.com` to `bhavikahomestate@gmail.com` through Cloudflare Email Sending.
On the free plan it can send only to verified destination addresses. The inbox was verified on 29 November 2026.

To change the inbox: verify the new address in Cloudflare (Email, destination addresses), then change it in both
`src/index.ts` and `cloudflare.config.ts`, and deploy.

The form does not collect an email address, so enquiries cannot be answered with Reply. Call or WhatsApp instead.

## Domain

DNS is on Cloudflare. A Redirect Rule sends `www` to the bare domain, and Always Use HTTPS is on. Email Sending
added `cf-bounce` records and `_dmarc` with `p=reject`, so any other service that sends mail as this domain must
pass DKIM or SPF first. The ZeptoMail records are unused by this site and were left in place.

## Cost

Static files are free. The Worker runs for `/api/*`, MP4 files, and addresses that match no file.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| "The robot check expired" | Tick again. If it always fails, the secret and site key do not match, or the hostname is missing in `CAPTCHA_HOSTS` |
| "The robot check is not responding" | Worker logs for `captcha misconfigured` or `captcha unreachable` |
| "Your enquiry could not be sent" | Worker logs for `email failed` and its code. Check that the destination is still verified |
| "Too many enquiries" | More than 5 in a minute from one IP |
| Script or frame blocked | Content-Security-Policy in `public/_headers` |

Logs: `npx wrangler tail bhavika-home-estate`, or the Worker's Logs tab. They hold error codes, not customer details.
One console error from `static.cloudflareinsights.com` is expected: the CSP blocks Cloudflare's analytics script.
