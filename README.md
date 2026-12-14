# souilos.github.io

Personal site of Louis Marquenet, Head of Research & Audits at Opsek. It is plain HTML, one CSS file and two small JS files. There is no framework and no build step, and GitHub Pages serves the repo as is.

```
index.html               English (default)
fr/index.html            French
404.html                 bilingual
sitemap.xml · robots.txt · favicon.ico
assets/css/site.css      design tokens at the top, then base → layout → components → sections
assets/js/site.js        active-section nav, copy button, video facades
assets/fonts/            Switzer 400/500/700 (ITF Free Font License, via Fontshare; stands in for Neue Montreal),
                         JetBrains Mono 400 (OFL, Latin subset); all self-hosted
assets/img/              thumbnails (AVIF/WebP/JPG), OG images, icons
assets/og/og-card.html   source of the OG images
assets/guide-opsec-opsek-v1_11.pdf   ← add the guide here
```

## Preview locally

```sh
python3 -m http.server 8000   # http://localhost:8000/ and http://localhost:8000/fr/
```

The pages use root paths (`/assets/...`), so opening the files directly with `file://` will not work.

## Editing rules

- **Two pages, same structure.** Every change to `index.html` must be mirrored in `fr/index.html`. Sections are marked with comments (`<!-- Experience -->` …). If you add a section to the side nav (`.toc`), give it an `id` and the active-section highlight picks it up automatically.
- **Structure:** profile panel (`<header class="panel">`) → intro → Experience → Expertise → Projects → Talks → Writing → On X → Opsek → About → Reading list → Contact. Keep the focus on the person; Opsek stays a short section near the end.
- **French typography:** use a non-breaking space (`&nbsp;` or U+00A0) before `: ? ! ;` and inside `« »`.
- **Spelling:** the company is **Opsek**, and **OpSec** is the discipline. Before you push, run `grep -rn "OpS[e]k" --exclude-dir=.git .`; it must return nothing (the bracket keeps this README out of the results).
- **Never link to the service deck.** Use the line "Detailed service overview shared after an introductory call."
- **Never name clients**, and do not add logos, testimonials or numbers that have not been approved.
- **Calendly link:** search for `calendly.com` (several per page).
- **SEO:** each page has its own `<title>`, meta description, OG and Twitter tags, and JSON-LD in `<head>`.
- **Sitemap:** after a real content change, update `<lastmod>` in `sitemap.xml`.

## Swap the portrait

The panel shows `assets/img/louis-marquenet.jpg`, the same picture as the X profile (192×192, shown at 88 px). To change it, export a square image and run:

```sh
sips -s format jpeg -s formatOptions 82 -Z 192 portrait.jpg --out assets/img/louis-marquenet.jpg
```

The same file is the `image` of the `Person` JSON-LD and appears on the OG card (`assets/og/og-card.html`); regenerate the OG images after a change.

## Add your tweets (section “On X”)

The three cards are static copies of real posts: the text is verbatim, one `<p>` per paragraph (`<ol>` for numbered lists), and trailing “full write-up” links are dropped. In the French page, keep `lang="en"` on the `<blockquote>`. A card looks like this:

```html
<article class="quote">
  <p class="quote-meta">@theSouilos · <time datetime="2026-10-24">Oct 24, 2026</time></p>
  <blockquote cite="https://x.com/theSouilos/status/1234567890">
    <p>Exact tweet text.</p>
  </blockquote>
  <a href="https://x.com/theSouilos/status/1234567890" target="_blank" rel="noopener noreferrer">View on X<span class="visually-hidden"> (Oct 24, 2026)</span> <span class="arrow" aria-hidden="true">→</span></a>
</article>
```

To get a post's exact text and date, `curl -s https://api.fxtwitter.com/theSouilos/status/<id>` works (X itself blocks scripted fetches).

Do not embed X's widget script. The CSP blocks it on purpose: no third-party scripts.

## Update the PDF guide

Drop the file at `assets/guide-opsec-opsek-v1_11.pdf`. That filename is the PDF's own, so keep it. For a new version, rename it and update the `href` in both pages. If the page count changes, update "25 pages" too.

## Writing, videos

- **Articles:** these are static `<li>` items in the Writing section. Keep the `<time datetime="YYYY-MM-DD">` format.
- **Videos:** a facade is a link with `data-yt="VIDEO_ID"` plus local thumbnails. To add one:
  1. Fetch `https://i.ytimg.com/vi/VIDEO_ID/maxresdefault.jpg`.
  2. Convert it to AVIF, WebP and JPG at 640×360, using the sharp-cli commands above.
  3. Copy an existing `<figure class="video">`.
  4. Add a `VideoObject` to the JSON-LD.

## Regenerate the OG images (1200×630)

Edit `assets/og/og-card.html`, then run from the repo root:

```sh
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
"$CHROME" --headless=new --hide-scrollbars --window-size=1200,630 --screenshot=assets/img/og-en.png "file://$PWD/assets/og/og-card.html#en"
"$CHROME" --headless=new --hide-scrollbars --window-size=1200,630 --screenshot=assets/img/og-fr.png "file://$PWD/assets/og/og-card.html#fr"
```

## Cache busting

The pages load `site.css?v=N` and `site.js?v=N`. After changing either file, bump `N` in all three HTML files so browsers fetch the new version.

## Design tokens

Colors, type scale, spacing (8px system) and radius are CSS custom properties at the top of `site.css`. The content area is white (`--bg`) with two brand blues: `--title` #003f88 for titles and the panel, `--accent` #0d69d8 for buttons and links (white text 5.2:1). Dark mode keeps light titles, a brighter #5a9cff accent and a deeper navy panel (#002a5c). The panel button is outlined because #0d69d8 on #003f88 is only 1.95:1. Dark mode follows the visitor's OS setting through the `prefers-color-scheme: dark` block; there is no manual toggle.

The accent is reserved for CTAs, links and small markers. Keep the identity distinct from opsek.io (orange/indigo) and from other team members’ sites: no numbered section labels, no stat counters, no contact form.

If you add characters outside Latin-1 (for example other currency symbols), re-subset the fonts from the originals with `pyftsubset`, or they will fall back to a system font.

## Privacy and security

- **CSP:** a strict `<meta>` CSP in each page allows only same-origin resources, plus `frame-src https://www.youtube-nocookie.com`. Inline scripts and inline styles are blocked, so put code in `site.js` and styles in `site.css`.
- **No third parties:** no trackers, analytics, cookies or `localStorage`.
- **Links:** every external link has `target="_blank" rel="noopener noreferrer"`.
