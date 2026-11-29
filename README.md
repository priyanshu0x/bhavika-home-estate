# Bhavika Home Estate

Website for a property consultancy in Rewari, Haryana. Live at https://bhavikahomeestate.com.

Static HTML on Cloudflare Workers Static Assets, with one small Worker that emails enquiries. There is no
frontend framework and no database.

## Quick start

Needs Node 24.22 or newer (24.14.1 works with a warning).

    npm ci
    cp .dev.vars.example .dev.vars
    npx cf workers types
    npx cf dev

Run the checks:

    npm test -- run
    npx vp check src test cloudflare.config.ts

## Where things are

| Path | What it is |
| --- | --- |
| `public/index.html` | Home page. Styles, script, drawings and fonts are inline |
| `public/blog/`, `public/projects/` | Generated pages. Do not edit by hand |
| `scripts/projects.mjs` | Projects, and the Featured and Upcoming sections of the home page |
| `scripts/blog.mjs` | Blog articles |
| `scripts/site.mjs` | Shared page shell for generated pages |
| `public/img/`, `public/projects-media/`, `public/files/` | Photos, project media and video, PDFs |
| `public/_headers` | Security headers |
| `src/index.ts` | Worker: enquiry endpoint and video range requests |
| `test/index.test.ts` | Worker tests |
| `cloudflare.config.ts` | Worker name, domains, bindings |

## Documentation

- [Editing content](docs/content.md): projects, articles, photos, phone numbers
- [Operations](docs/operations.md): deploy, secrets, email, domain, troubleshooting
- [Architecture](docs/architecture.md): how requests flow, and why it is built this way
- [Compliance and open items](docs/compliance.md): RERA points, unconfirmed facts, photo credits
