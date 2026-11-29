# Bhavika Home Estate

Single-page site for bhavikahomeestate.com on Cloudflare Workers Static Assets.

- `public/index.html`: the whole page (styles, scripts, drawings and fonts are inline)
- `src/index.ts`: `POST /api/enquiry` checks reCAPTCHA and emails the enquiry
- `scripts/projects.mjs` and `scripts/blog.mjs`: project and blog pages; run `npm run pages` after editing them or the header, footer or styles
- `cloudflare.config.ts`: Worker name, bindings and domains

## Work on it

    npm install
    npx cf dev
    npm test

Local development uses Google's public reCAPTCHA test keys. Put the secret in `.dev.vars` (never committed):

    RECAPTCHA_SECRET=...

The site key is `data-sitekey` on the form in `public/index.html`.

## Deploy

    npx cf auth login
    npx cf deploy

## Change the reCAPTCHA secret

    npx wrangler secret put RECAPTCHA_SECRET --name bhavika-home-estate

Update `data-sitekey` at the same time, then deploy.

## Email

Enquiries go from enquiry@bhavikahomeestate.com to bhavikahomestate@gmail.com. Sending is free because
that inbox is a verified destination address in the Cloudflare account. To change the inbox, verify
the new address first, then change it in `src/index.ts` and `cloudflare.config.ts`.
