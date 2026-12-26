# TunisPOS website

Marketing site for TunisPOS, the point-of-sale software for cafés, restaurants and shops, in Tunisia (dinars) and abroad (euros).
Live: https://tunispos.bouaziznidhal.me (the old tunispos.vercel.app redirects there)

Static HTML, CSS and JavaScript, hosted on Vercel. Every push to `main` redeploys it, and also a copy on GitHub Pages (https://nidhalbouaziz.github.io/TunisPOS/) that names the live address as the original.

## Pages

| URL | Built from |
| --- | --- |
| `/` | English home page for shops outside Tunisia, in euros (`tools/en.template.html`, `EUR_PRICES` in `build.mjs`, `assets/css/en.css`); a bar at the top sends Tunisian visitors to `/fr/` and `/ar/` |
| `/fr/` | French home page, in dinars |
| `/ar/` | Arabic home page (right to left) |
| `/privacy`, `/terms`, `/thank-you`, `/confidentialite` | Legal pages in English and French and the page after a card payment, written by hand; the build only refreshes their file versions. Their layout is the `.legal-*` part of `noir.css` |
| `/thank-you` | Where a buyer lands after paying by card, not indexed (`thank-you.html`) |
| `/arabic-english-epos/`, `/offline-pos-software/` | English landing pages (`pages.mjs`, `heroImg` changes the screen in the hero) |
| `/epos-one-off-payment/` | For the United Kingdom: its till to try sells in pounds (`money: 'gbp'`) |
| `/switch-pos-keep-products/` | For a shop that leaves Loyverse, Square or another monthly till. What it promises is what the program's import does since 1.0.32: sizes, goods by weight, VAT, stock |
| `/butcher-epos-by-weight/`, `/caisse-vente-au-poids/` | For butchers, nut and spice shops: by weight, by amount, scale labels. The till is not wired to a scale, and the page says so |
| `/pos-for-windows-pc/`, `/caisse-pc-windows/` | For people who search "Loyverse for PC": what works on a computer, and TunisPOS. What they say of Loyverse and Square was read on their sites on 2026-12-25 |
| `/arabic-pos/` | For Arab shops outside Tunisia, in euros: the English template with the words of `tools/i18n-ar-abroad.json` (`from: 'en'`). Its text is standard Arabic, not Tunisian. The build stops and lists what is missing when an English sentence changed |
| `/caisse-epicerie-arabe/` | Arabic landing page for grocers, twin of `/logiciel-caisse-epicerie/` |
| `/prix-caisse-enregistreuse-tunisie/` | What a till costs in Tunisia. Hardware prices read online on 2026-12-24: read them again before changing the date |
| `/logiciel-caisse-cafe/` | Café landing page |
| `/logiciel-caisse-restaurant/` | Restaurant landing page |
| `/logiciel-caisse-epicerie/` | Grocery landing page |
| `/free-price-label-maker/`, `/etiquettes-prix-gratuites/`, `/arabic-price-labels/` | A free tool that brings shops to the site: price labels with barcodes from a pasted list, an Excel or CSV file, or a Loyverse or Square export. `tool: 'labels'` in `pages.mjs`, words and layout in `tools/labels.mjs`, the machine in `assets/js/labels.js`, styles in `assets/css/labels.css`. The list stays in the visitor's browser |

The French, Arabic and landing pages are generated from `tools/template.html`, the English one from `tools/en.template.html`. The old `/en` addresses redirect (301) in `vercel.json`. **Edit the template, never the generated `index.html` files.**

## Edit and rebuild

```
cd tools
npm install        # first time only
node build.mjs
```

- `tools/template.html`: the page, in French
- `tools/i18n-ar.json`: the Arabic text, by `data-i18n` key
- `tools/pages.mjs`: titles, descriptions, headlines and articles of each page. `articleFirst: true` puts the article right after the opening; `heroImg` is also what the 3D till shows on its screen; a French page takes the till of its `trade` or `tab`
- `tools/og.cjs`: the picture a shared link shows, one for each page, in `assets/img/share/`. Run it after a change of a title or a screenshot: `node tools/og.cjs [page path]`
- `tools/labels-shot.cjs`: a full sheet of labels in each language, for the pictures of the label pages. Run it, then `og.cjs`, after a change of the label's design
- `tools/build.mjs`: writes the pages, SEO tags, structured data (JSON-LD), `sitemap.xml`, `llms.txt` (the facts for AI assistants) and cache-busting fingerprints

The database counts a visit under the page's own address (`site_hit`, 60 addresses a day at most), so a new page needs nothing there. The sales room shows its name once it stands in `PAGE` of `dashboard/assets/app.js`.

After a push is live, `node tools/indexnow.mjs` tells Bing and the search engines that share its list which pages changed. Google needs Search Console instead.

## Logo

The cart in a ring of gold light. One script draws it everywhere (website, program, setup, sales room): `node tools/release/build-brand-assets.cjs --web <this folder>` in the program's repository. Here it writes `assets/img/logo.svg` (no tile, for dark grounds), `icon.svg`, `apple-touch-icon.png`, `logo-512.png` and `favicon.ico`. Never edit these files by hand.

## Other files

- `assets/css/style.css`: styles; colour tokens at the top
- `assets/css/motion.css`: animations (only for visitors who haven't asked for reduced motion)
- `assets/js/main.js`: tabs, menu, gallery; contact details in `CONTACT`, WhatsApp messages in `WA_MSG`
- `assets/js/motion.js`: animation behaviour
- `assets/css/depth.css`, `assets/js/depth.js`: the motion layer (iris intro, kinetic headlines, receipt-tape strip, the price list that prints, scanner laser on buttons and price cards, parallax). `depth.js` loads `assets/js/scene.js` (WebGL product film: terminal in a gold halo, then printer, scanner, drawer and scale in five scroll scenes; curved gallery) when the browser has WebGL2. Without it the page stays static. Brief in `tools/DESIGN-3D.md`.
- `assets/css/noir.css`: the v6 black-and-gold skin, loaded last on every page.
- `assets/vendor/`: three.js r188 (subset), GSAP 3.15.1 + ScrollTrigger, Lenis 1.3.32, each with its licence. Bundled once with esbuild; edit only to upgrade.
- `assets/fonts/`: Readex Pro and IBM Plex Mono, self-hosted (SIL Open Font License), declared at the top of `style.css`
- The film: `FILM` in `tools/build.mjs` holds the YouTube ids. Our own poster (`assets/img/film-*.webp`) and five-second teaser (`assets/video/`) show first; the player loads from YouTube only on play.
- `assets/js/demo.js`: the playable till ("Essayez la caisse")

## Change prices

Prices appear in `tools/template.html` (the three `.amount` values), `tools/i18n-ar.json` if mentioned in text, `tools/pages.mjs` (descriptions and articles), `tools/build.mjs` (`PRICES`, for structured data) and `assets/js/main.js` (`WA_MSG`). Rebuild after changing them.
