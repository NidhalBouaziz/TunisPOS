# Depth and motion layer: brief (v2)

Authored under explicit creative delegation (Nidhal: "do whatever you see best"). Reference: the Instagram reel the owner wants matched: cinematic dark full-bleed heroes, heavy poster type, blurred red and blue light, stacked and scattered cards with big numerals, and a wide curved 3D ring of image cards under a centred headline. v1 (porcelain, thin serif, spiral) was judged "not like the video" and replaced.

## The idea in one line

The Wi-Fi cuts out in front of you and the till keeps ringing up the sale.

## Signature move: "La coupure" (the cut)

The hero till floats in a dark scene with a network badge on its own plane in front. About two seconds in, mid-sale, the signal arcs drop out, a red slash crosses the icon and the badge flips to *Hors ligne* / *بدون إنترنت* / *Offline*. The till keeps ringing up items and the receipt prints anyway. Reduced motion: the still frame already shows *Offline* beside a finished sale and a printed receipt.

## Look

- **Cinematic hero.** Night navy with slowly drifting electric-blue and red light and grain (one small WebGL shader, paused off screen and in hidden tabs; CSS gradient fallback). The till is a floating 3D object: strong perspective, glass sheen that slides with the pointer, deep shadow, slow float, a blue light plane behind it, printer and badge on nearer planes. It settles from a tilted pose to face you as you scroll.
- **Heavy type.** Readex Pro 700, tight tracking, very large, white (Latin and Arabic). No serif.
- **Dark closing call** with the same light.

## Feeling curve (French page; Arabic and landing pages share it)

| Section | Feeling | Device |
| --- | --- | --- |
| Hero | "this is expensive" | floating 3D till, pointer + scroll settle, shader light |
| Hero, 2 s | surprise, then trust | the cut |
| Trades | recognition | panel unfolds in 3D on scroll |
| Try the till | play | hands-on |
| Screens | **peak** | centred headline over a wide curved 3D ring of the real screens plus brand cards (receipt, offline, price paid once, Aa / أ); turns slowly, page scroll and drag spin it, hover or focus stops it face-on, keys and buttons step it |
| Steps | "it's simple" | dark section: the four step cards lie in a scattered pile and fan out into a row on scroll (restack on the way back); big step numerals 1 to 4 |
| Hardware | "it's real kit" | pinned scene, parallax planes |
| Prices | trust | ticket print + hover tilt |
| Questions, order form | calm | none |
| Closing | resolve | words rise over drifting light |

Ring accessibility: Tab to any screen and the ring turns to it; Left/Right on a focused screen moves to the next screen; a side card clicked comes to the front, the front card opens the enlarged view; a drag never opens anything. Reduced motion or no script: the plain strip (French) or grid (English), brand cards hidden; steps stay a still row of dark cards.

## English page

Same hero with the real English till screenshot as the floating screen; the receipt prints the sale on screen (€10.10) after the cut. Same ring (4 screens, 4 brand cards) and deck. Order form, payment, "who we are": no motion.

## Rules kept

- All motion under `prefers-reduced-motion: no-preference`; animates transform, opacity, clip-path (plus the shader). No `transition: all`, no gradient text, no scroll cues, no invented numbers.
- No text, link, id, hook, price or claim changed. Added only decorative `aria-hidden` labels restating existing claims (`net.on`, `net.off`, `sp.from`, `sp.once` in `i18n-ar.json`).
- The owner's two Desktop videos are screen recordings with title cards, so they are not used as backgrounds.
- Files: `assets/css/depth.css`, `assets/js/depth.js` (about 11 KB).

## v3: one site, English first, more motion

- **Addresses.** `/` is the English page (EUR, countries, order form), `/fr/` French, `/ar/` Arabic (DT). Legal pages at `/privacy` and `/terms`. `vercel.json` sends the old `/en` addresses there with a 301. A slim bar on top of the English page sends Tunisian visitors to the French and Arabic pages; there is no automatic redirect by browser language.
- **Intro.** On load the hero opens like an iris out of the dark, the header drops in, the till rises into place.
- **Kinetic headlines.** Every section headline rises word by word from a mask, once, when it enters (Arabic: by word, never by letter).
- **Big word.** "Offline" / "Hors ligne" / "بدون إنترنت" on ruled paper, outlined at first, filling and growing with the scroll (from the right in Arabic).
- **Features strip.** A tilted red band of features (scanner, ticket printer, cash drawer, sale by weight, several tills, kridi, stock, Telegram alerts) loops slowly; hover or its button stops it. Reduced motion: a still, wrapped list.
- **Depth.** Backgrounds drift slower than the page and foreground cards faster (paper, headlines, mock screens, price tickets).
- **Language pages** cross-fade into each other (cross-document View Transitions).
- **Fonts** are self-hosted (`assets/fonts`, OFL) and preloaded, so no late font swap shifts the hero.

## v4 and v5: WebGL, thermal paper and Tunisian details
- Palette: midnight navy #07131F, thermal-paper white #F7F4EC, signal red #E21B2D, Sidi Bou Said blue #1F5FA8, laser red #FF2A3D. Numbers in IBM Plex Mono.
- `scene.js` (ES module, booted by `depth.js` from `data-gl`): 12k points (6k on phones) drawn as digits, Arabic digits, €, DT, %, ×. They fly in and assemble the till, then follow the scroll through the pinned morph: Wi-Fi that breaks (Offline), a scale with fruit (By weight), the blue Sidi Bou Said door with studs (Made in Sfax), the price (€590 on English, 490 DT on French/Arabic). Curved gallery with RGB split on drag. Lenis smooth scroll.
- Reduced motion keeps the particles and the scroll morph, calm: 0.6 s fade, no pointer push, no drift, no aberration, no Lenis, static strip, no laser.
- No WebGL2: `gl` class removed, the v3 static page shows (hero picture, ring gallery, cards).
- Hero facts are frosted glass in WebGL mode so particles pass behind text.
- Price list prints out of a slot as it scrolls in (feeds in steps); static it is fully printed. Price cards: laser sweep, barcode flash, price counts up (fine pointer only).
- Eight-point star hairline (`.tile-rule`) at the top of the prices and the footer.
- Budget: three 137 KB, GSAP 46 KB, Lenis 7 KB, own scripts 25 KB gzip.

## v6: noir product film (replaces the v4/v5 particles and the door morph)
- Look: black #050505 and graphite, champagne gold #C9A46A / #E6C989 for headlines, hairlines and the halo; red only for the logo and Buy. Skin in `assets/css/noir.css`.
- `scene.js`: modelled in code (three r188 + RoundedBoxGeometry, RoomEnvironment, EffectComposer, UnrealBloomPass, ShaderPass, OutputPass): 15" terminal with the page's real screenshot under dark glass, thermal printer with cutter, knurled scanner, drawer with gold seams, scale with mirror plate and a barcoded pack. Selective bloom: only halo, Wi-Fi, laser and LEDs glow.
- Scroll s: 0..1 while the hero leaves, 1..6 across `.film` (five captions `.fs`): 1 the setup floats then assembles, 2 a receipt prints (same total as the screen), 3 the laser reads the pack and the price lands on the screen, 4 lights dim, Wi-Fi goes out, PAID and the drawer opens, 5 the terminal returns to the halo with the CTAs. Words alternate sides; Arabic mirrors the layout of the counter, not the meshes.
- Phones: no bloom, no turntable. Reduced motion: one still per scene with a short dip between scenes, native scroll. No WebGL2: the static black-and-gold page (screenshot hero, five cards).
- Door of Sidi Bou Said survives as a gold line icon next to "Made in Sfax".
- Budget: about 234 KB gzip of JS in all.
