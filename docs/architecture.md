# Architecture

    Visitor -> Cloudflare -> static file in public/        (pages, images, PDFs)
                          -> Worker, src/index.ts          (/api/*, *.mp4, unknown addresses)
                                 -> Google SiteVerify
                                 -> Cloudflare Email Sending -> client's inbox

## Enquiry endpoint

`POST /api/enquiry` takes JSON: `name`, `phone`, `inquiry`, `website` (honeypot), `token`. In order it:

1. requires POST, the same Origin and a JSON content type
2. limits each IP to 5 requests a minute
3. rejects bodies over 10 KB
4. answers 200 without sending when the honeypot is filled
5. validates the fields and collapses line breaks in name and phone
6. verifies the token with Google, including the hostname
7. sends the email with HTML escaped

It answers `{ ok: true }`, or `{ ok: false, error, field? }` with a 4xx or 502 status. The page shows `error` as is.
The email binding is locked to one sender and one recipient.

## Video

Static Assets ignore Range requests and Safari needs them, so the Worker slices MP4 files and answers 206.

## Why

- **Static HTML:** fast, free to host, nothing to patch. Generated pages copy the header, footer and styles from the
  home page, so there is one source for them.
- **Same-origin endpoint:** no CORS, and secrets stay on the server.
- **Cloudflare email instead of ZeptoMail:** free for one verified inbox, where ZeptoMail credits expire.
- **reCAPTCHA v2 checkbox:** a clear pass or fail. The script loads only when someone starts the form.
- **`cf` CLI:** Cloudflare's recommendation for new projects when this was built. It is a release candidate, so read
  its release notes before upgrading.

## Known gaps

- No Lighthouse scores have been recorded.
- The video has no captions.
- An unknown address shows a JSON message, not a designed 404 page.
