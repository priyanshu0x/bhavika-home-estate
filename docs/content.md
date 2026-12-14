# Editing content

After any change to a project, an article, or the home page header, footer or styles:

    npm run pages

Then check locally, deploy ([Operations](operations.md)) and commit. `npm run pages` deletes and rebuilds
`public/projects/` and `public/blog/`, so edits made there are lost.

## Projects

Edit the `projects` array in `scripts/projects.mjs`.

| Field | Meaning |
| --- | --- |
| `slug` | Page address, `/projects/<slug>/`. Do not change it once shared |
| `name`, `place`, `kind`, `line`, `intro` | Headings and summaries |
| `rera` | RERA registration number and date. Required |
| `qr` | PNG name of the RERA QR code, without extension |
| `notice` | Warning shown under the RERA box |
| `facts` | Rows of the details table |
| `sections` | `[heading, [bullets], optional note]` |
| `table`, `rates` | `[heading, [columns], [rows], optional note]` |
| `plans` | `[image, caption, width, height]` |
| `gallery`, `poster`, `img` | Images in `public/projects-media/` |
| `videos`, `videoNote` | `[video name, caption]`, and the note below. Each needs `<name>.mp4` and `<name>-poster.webp` in `public/projects-media/` |
| `files` | `[file in public/files/, label]` |

A project with `upcoming: true` stays in `projects` but shows "Upcoming", hides the RERA link and the card's enquiry link, and offers "Ask for updates". Short entries without a page go in the `upcoming` array. Those cards carry no enquiry link on purpose. When
the number arrives, move the project to `projects`. See [Compliance](compliance.md).

The "Featured projects with RERA numbers shown" figure on the home page is typed by hand. Update it when the
number of projects changes.

## Articles

Edit the `articles` array in `scripts/blog.mjs`. The first article is the large one on the Blogs page. All
articles share the `DATE` constant at the top of the file; give articles their own dates before adding a new one
on a different day.

## Home page

Everything else is in `public/index.html`. The part between `<!--projects-->` and `<!--/projects-->` is generated.

Phone numbers, addresses and the WhatsApp link appear in several places, including the JSON-LD block and the page
script. Search the whole repository when one changes, including `scripts/projects.mjs`.

## Photos, video and PDFs

- Use WebP, about 1200 to 1440 px wide, quality 70 to 78.
- Cloudflare does not accept a static file over 25 MiB. Compress PDFs with
  `gs -sDEVICE=pdfwrite -dPDFSETTINGS=/ebook -dNOPAUSE -dBATCH -sOutputFile=out.pdf in.pdf`.
- Put MP4 files in `public/projects-media/`. Only MP4s there get range support, which Safari needs.
- Record where each photo came from in [Compliance](compliance.md).
