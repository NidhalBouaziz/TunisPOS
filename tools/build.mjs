// Builds the static pages of the TunisPOS site from tools/template.html.
//   cd tools && npm install && node build.mjs
// Output: index.html (English, the home page), fr/index.html, ar/index.html, logiciel-caisse-*/index.html, sitemap.xml
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { JSDOM } from 'jsdom';

const here = dirname(fileURLToPath(import.meta.url));
const site = join(here, '..');
// The site's official address, the one in the ads and emails: search engines are told to show this one.
// Vercel serves it; GitHub Pages keeps a copy that points here. When a domain is bought: add it to the Vercel
// project, set it here (with a trailing slash), rebuild, push. Everything else follows from this one line.
const BASE = process.env.SITE_URL || 'https://tunispos.bouaziznidhal.me/';
const BASE_PATH = new URL(BASE).pathname;
// vercel.json: "trailingSlash": false, so /fr/ redirects to /fr. Name the final address, not the redirect.
const pub = (path) => BASE + (BASE.includes('github.io') ? path : path.replace(/\/$/, ''));
const TODAY = new Date().toISOString().slice(0, 10);
const template = readFileSync(join(here, 'template.html'), 'utf8');
const enTemplate = readFileSync(join(here, 'en.template.html'), 'utf8');
const AR = JSON.parse(readFileSync(join(here, 'i18n-ar.json'), 'utf8'));
const AR_ABROAD = JSON.parse(readFileSync(join(here, 'i18n-ar-abroad.json'), 'utf8'));
const { pages, articles } = await import('./pages.mjs');
const TOOLS = { labels: await import('./labels.mjs'), scale: await import('./scale.mjs'), count: await import('./count.mjs') };
// French writes a space before : ; ? ! and inside « »: it must never end a line.
const french = (html, lang) => (lang === 'fr' ? html.replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0') : html);
// "2 934", "490 DT" and "490 دينارًا" stay in one piece at the end of a line. In Arabic the plain space also turned "2 934" round.
const UNIT = 'DT|TND|EUR|GBP|USD|€|£|%|kg|g|L|cl|ml|cm|mm|GB|Go|minutes?|min|h|jours?|days?|ans?|years?|دينار|دينارًا|دينارا|دنانير|د\\.ت|يورو|دولار|كغ|غ|مم|سم|دقيقة|يوم|يومًا';
const whole = (text) => text.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0').replace(/(\+\d{2,3}) (?=\d)/g, '$1\u00a0').replace(new RegExp(`(\\d) (?=(?:${UNIT})(?![\\p{L}\\d]))`, 'gu'), '$1\u00a0');

const PRICES = [
  { key: 'epicerie', name: 'TunisPOS Épicerie', price: '490', desc: 'Licence à vie pour un poste, installation et prise en main incluses. Matériel sur commande.' },
  { key: 'cafe', name: 'TunisPOS Café', price: '590', desc: 'Licence à vie pour un poste, installation et prise en main incluses. Matériel sur commande.' },
  { key: 'restaurant', name: 'TunisPOS Restaurant', price: '790', desc: 'Licence à vie pour un poste, installation et prise en main incluses. Matériel sur commande.' }
];
// Outside Tunisia (the English home page), set by the owner's floor of 500 US dollars (2026-12-21).
const EUR_PRICES = [
  { key: 'shop', name: 'TunisPOS Shop', price: '590' },
  { key: 'cafe', name: 'TunisPOS Café', price: '690' },
  { key: 'restaurant', name: 'TunisPOS Restaurant', price: '790' }
];
// The film, on YouTube (channel @tunispos). No id: the film section is left out of that language's pages.
// The poster and the five-second teaser are ours: YouTube is contacted only when the visitor presses play.
const FILM = {
  fr: { id: '_7ZyKDAdbe8', date: '2026-12-24', poster: 'assets/img/film-fr.webp', teaser: 'assets/video/teaser-fr.mp4', name: 'TunisPOS : Karim, son épicerie et sa caisse', desc: "Une soirée dans une épicerie tunisienne, en 55 secondes : scanner, vendre au poids, rendre la monnaie, fermer la caisse, avec ou sans internet." },
  en: { id: 'opQT-NbnW1Y', date: '2026-12-24', poster: 'assets/img/film-en.webp', teaser: 'assets/video/teaser-en.mp4', name: 'TunisPOS: Karim, his shop and his till', desc: 'One evening in a grocery shop, in 55 seconds: scan, sell by weight, give change, close the till, with or without internet.' },
  ar: { id: 'EAV5FWqF20w', date: '2026-12-24', poster: 'assets/img/film-ar.webp', teaser: 'assets/video/teaser-ar.mp4', name: 'TunisPOS: كريم وحانوته وكاسته', desc: 'سهرية في حانوت تونسي، في 55 ثانية: مسح الباركود، البيع بالميزان، إرجاع الصرف وغلق الصندوق، بالإنترنت أو من دونه.' },
  switch: { lang: 'en', id: 'c-ubhKmt_ZM', date: '2026-12-26', length: 'PT46S', poster: 'assets/img/film-switch.webp', teaser: 'assets/video/teaser-switch.mp4', name: 'Moving from Loyverse or Square? Keep your product list', desc: 'Export your item list, give the file to TunisPOS as it is, check every line, one click: 121 products, ready to sell.' },
  windows: { lang: 'en', id: 'P0hn5MPzxDQ', date: '2026-12-26', length: 'PT44S', poster: 'assets/img/film-windows.webp', teaser: 'assets/video/teaser-windows.mp4', name: 'Loyverse on a Windows PC: what works and what does not', desc: 'Loyverse POS is an app for phones and tablets, and a PC gets its Back Office in the browser. TunisPOS is a till for the PC itself.' },
  weight: { lang: 'en', id: 'zOjtBVlSyhE', date: '2026-12-26', length: 'PT47S', poster: 'assets/img/film-weight.webp', teaser: 'assets/video/teaser-weight.mp4', name: 'Butcher and grocery till: sell by weight, amount or scale label', desc: 'Five pounds of almonds: type the amount, type the weight, or scan the label your scale prints.' },
  offline: { lang: 'en', id: 'tpAKYGoIdQ4', date: '2026-12-26', length: 'PT47S', poster: 'assets/img/film-offline.webp', teaser: 'assets/video/teaser-offline.mp4', name: 'No internet? This till keeps selling', desc: 'A sale from the first scan to the receipt, with no internet connection: scan, weigh, give change, print.' },
  two: { lang: 'en', id: 'o6n2P7y8JO0', date: '2026-12-26', length: 'PT47S', poster: 'assets/img/film-two.webp', teaser: 'assets/video/teaser-two.mp4', name: 'One till in Arabic and English', desc: 'Each person signs in, and the same till opens in Arabic or in English.' }
};
const REEL = {
  fr: { h: 'Karim, en une minute.', p: 'Une soirée dans une épicerie, du premier cri au café. Les écrans du film sont ceux de la vraie caisse.', play: 'Voir le film', len: '55 s', aria: 'Voir le film TunisPOS, 55 secondes', note: 'Voir le film' },
  en: { h: 'Karim, in one minute.', p: 'One evening in a grocery shop, from the first shout to the coffee. The screens in the film are the real till.', play: 'Watch the film', len: '55 s', aria: 'Watch the TunisPOS film, 55 seconds', note: 'Watch the film' },
  ar: { h: 'كريم، في دقيقة واحدة.', p: 'أمسية في حانوت، من أول «يا كريم!» إلى فنجان القهوة. الشاشات في الفيلم هي شاشات الصندوق الحقيقية.', play: 'شاهد الفيلم', len: '55 ث', aria: 'شاهد فيلم TunisPOS، 55 ثانية', note: 'شاهد الفيلم' },
  switch: { h: 'See the move in 46 seconds.', p: 'A list of 121 products, from the export file to the till. The screens are the real program.', play: 'Watch the film', len: '46 s', aria: 'Watch how a product list moves into TunisPOS, 46 seconds', note: 'Watch the film' },
  windows: { h: 'Loyverse on a Windows PC?', p: 'What loyverse.com says, and a till made for the PC, in 44 seconds. The TunisPOS screens are the real program.', play: 'Watch the film', len: '44 s', aria: 'Watch: Loyverse on a Windows PC, 44 seconds', note: 'Watch the film' },
  weight: { h: 'Five pounds of almonds, please.', p: 'By amount, by weight and by the scale\'s label, in 47 seconds. The screens are the real program.', play: 'Watch the film', len: '47 s', aria: 'Watch how TunisPOS sells by weight, 47 seconds', note: 'Watch the film' },
  offline: { h: 'The internet goes down. Watch.', p: 'A whole sale, from the first scan to the receipt, in 47 seconds. The screens are the real program.', play: 'Watch the film', len: '47 s', aria: 'Watch TunisPOS sell without internet, 47 seconds', note: 'Watch the film' },
  two: { h: 'One till, two languages.', p: 'The same shop in English and in Arabic, in 47 seconds. The screens are the real program.', play: 'Watch the film', len: '47 s', aria: 'Watch one TunisPOS till in Arabic and English, 47 seconds', note: 'Watch the film' }
};
// A page may have a film of its own (film: 'switch' in pages.mjs), or none (film: false); else the one of its language.
const filmOf = (p) => (p.tool || p.film === false ? null : FILM[p.film]?.id ? FILM[p.film] : FILM[p.lang].id ? FILM[p.lang] : FILM.fr.id ? FILM.fr : null);
const reelOf = (p) => (FILM[p.film]?.id ? REEL[p.film] : REEL[p.lang]);
function reel(p) {
  const f = filmOf(p), t = reelOf(p);
  return !f ? '' : `<section class="section reel" id="reel" aria-labelledby="reel-title">
      <div class="wrap">
        <div class="section-head"><h2 id="reel-title">${t.h}</h2><p>${t.p}</p></div>
        <a class="reel-frame" href="https://www.youtube.com/watch?v=${f.id}" data-film="${f.id}" target="_blank" rel="noopener" aria-label="${t.aria}">
          <video class="reel-loop" muted playsinline preload="none" poster="${f.poster}" data-src="${f.teaser}" width="1280" height="720" aria-hidden="true" tabindex="-1"></video>
          <span class="reel-btn"><i aria-hidden="true"></i><b>${t.play}</b><span dir="auto">${t.len}</span></span>
        </a>
      </div>
    </section>`;
}
const SCREENS = ['cafe-caisse', 'tables', 'epicerie-caisse', 'imprimantes', 'carte-restaurant', 'catalogue', 'ventes-serveur'];
const ALT_AR = {
  'cafe-caisse': 'صندوق TunisPOS في وضع المقهى: مشروبات مثبّتة بأسعارها بالدينار',
  tables: 'مخطط القاعة: ثلاث طاولات مشغولة، مع النادل والمدة والمبلغ لكل واحدة',
  'epicerie-arabe': 'صندوق البقالة بالعربية مع سلة بقيمة 18,500 دينار، منها 250 غ من اللوز',
  imprimantes: 'صفحة الطابعات: طابعة المطبخ وطابعة البار، وأي عائلة تذهب إلى أي قسم',
  'carte-restaurant': 'صندوق المطعم: أطباق القائمة بصورها وعملية بيع بقيمة 27,000 دينار',
  catalogue: 'استيراد قائمة مزوّد: 370 منتجًا من 371 مرتّبة في 8 عائلات',
  'ventes-serveur': 'تقرير المبيعات حسب النادل ليوم واحد'
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// The picture a link shows on WhatsApp, Facebook and the rest: one for each page, drawn by tools/og.cjs.
const share = (p) => `assets/img/share/${p.path.replace(/\/$/, '') || 'home'}.jpg`;

function headTags(p) {
  const url = pub(p.path);
  const locale = p.locale ? p.locale : p.from ? 'ar_AR' : p.lang === 'ar' ? 'ar_TN' : p.lang === 'en' ? 'en_GB' : 'fr_TN';
  const altLocale = p.from ? 'en_GB' : p.lang === 'fr' ? 'ar_TN' : 'fr_TN';
  const alternates = p.hreflang
    ? `
  <link rel="alternate" hreflang="en" href="${BASE}">
  <link rel="alternate" hreflang="fr" href="${pub('fr/')}">
  <link rel="alternate" hreflang="ar" href="${pub('ar/')}">
  <link rel="alternate" hreflang="x-default" href="${BASE}">`
    : (p.alts || []).map(([l, path]) => `\n  <link rel="alternate" hreflang="${l}" href="${pub(path)}">`).join('');
  // Google Search Console, owner's account (2026-12-21). Removing it cancels the verification.
  const google = p.path === '' ? '\n  <meta name="google-site-verification" content="m4fUV2Shi4Z7Az6-66fgy8asFmHubM82-iwFpWdcF5Q">' : '';
  return `<title>${esc(p.title)}</title>
  <meta name="description" content="${esc(p.description)}">${google}
  <link rel="canonical" href="${url}">${alternates}
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="TunisPOS">
  <meta property="og:locale" content="${locale}">
  <meta property="og:locale:alternate" content="${altLocale}">
  <meta property="og:title" content="${esc(p.ogTitle || p.title)}">
  <meta property="og:description" content="${esc(p.description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${BASE}${share(p)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc('TunisPOS: ' + (p.h1 || (p.lang === 'ar' ? 'الصندوق الذي يحسب حتى المليم' : p.lang === 'en' ? 'Every cent. Every sale.' : 'La caisse qui compte en millimes')))}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(p.ogTitle || p.title)}">
  <meta name="twitter:description" content="${esc(p.description)}">
  <meta name="twitter:image" content="${BASE}${share(p)}">`;
}

function jsonLd(p, doc) {
  const url = pub(p.path);
  const org = {
    '@type': 'Organization',
    '@id': BASE + '#org',
    name: 'TunisPOS',
    url: BASE,
    logo: BASE + 'assets/img/logo-512.png',
    slogan: 'Smart Retail. Tunisian Touch.',
    email: 'contact@bouaziznidhal.me',
    sameAs: ['https://www.facebook.com/tunispos', 'https://www.youtube.com/@tunispos'],
    areaServed: { '@type': 'Country', name: 'Tunisie' },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+216-46-298-360',
      contactType: 'sales',
      areaServed: 'TN',
      availableLanguage: ['French', 'Arabic']
    }
  };
  const website = { '@type': 'WebSite', '@id': BASE + '#website', url: BASE, name: 'TunisPOS', inLanguage: ['fr', 'ar', 'en'], publisher: { '@id': BASE + '#org' } };
  const software = {
    '@type': 'SoftwareApplication',
    '@id': BASE + '#software',
    name: 'TunisPOS',
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Point of sale',
    operatingSystem: 'Windows 10, Windows 11',
    inLanguage: ['fr', 'ar', 'en'],
    description: 'Logiciel de caisse pour cafés, restaurants et épiceries en Tunisie : tables et serveurs, ticket cuisine, code-barres et stock, en dinars à trois décimales, sans internet.',
    screenshot: SCREENS.map((s) => BASE + 'assets/img/screens/' + s + '.webp'),
    featureList: ['Plan de salle et serveurs', 'Ticket bar et ticket cuisine', 'Addition partagée', 'Code-barres et vente au kilo', 'Import Excel', 'Étiquettes EAN-13', 'Inventaire et dates de péremption', 'Interface en français, arabe et anglais', 'Fonctionne sans internet'],
    publisher: { '@id': BASE + '#org' },
    offers: PRICES.map((o) => ({
      '@type': 'Offer',
      name: o.name,
      price: o.price,
      priceCurrency: 'TND',
      description: o.desc,
      availability: 'https://schema.org/InStock',
      url: pub(o.key === 'cafe' ? 'logiciel-caisse-cafe/' : o.key === 'restaurant' ? 'logiciel-caisse-restaurant/' : 'logiciel-caisse-epicerie/'),
      seller: { '@id': BASE + '#org' }
    }))
  };
  if (p.lang === 'en' || p.from === 'en') {
    delete org.areaServed;
    org.contactPoint.areaServed = undefined;
    website.inLanguage = ['en', 'ar', 'fr'];
    org.contactPoint.availableLanguage = ['English', 'French', 'Arabic'];
    software.description = 'Offline point-of-sale software for food shops, cafés and restaurants: barcodes, sale by weight, stock, tables and kitchen tickets, in English, French and Arabic.';
    if (p.from) software.description = 'برنامج كاشير يعمل بدون إنترنت للمتاجر والمقاهي والمطاعم: باركود وبيع بالوزن ومخزون وطاولات وطلبات مطبخ، بالعربية والإنجليزية والفرنسية.';
    software.screenshot = ['en-till', 'en-pay', 'en-shift', 'en-bytill'].map((s) => BASE + 'assets/img/screens/' + s + '.webp');
    software.featureList = ['Works offline', 'Table plan and waiters', 'Bar and kitchen tickets', 'Split bills', 'Barcodes and sale by weight', 'Excel import', 'English, French and Arabic'];
    software.offers = EUR_PRICES.map((o) => ({ '@type': 'Offer', name: o.name, price: o.price, priceCurrency: 'EUR', description: 'One payment for one till, with remote help for the installation. Hardware not included.', availability: 'https://schema.org/InStock', url: BASE + '#prices', seller: { '@id': BASE + '#org' } }));
  }
  const webpage = {
    '@type': 'WebPage',
    '@id': url + '#webpage',
    url,
    name: p.title,
    description: p.description,
    inLanguage: p.lang,
    isPartOf: { '@id': BASE + '#website' },
    about: { '@id': BASE + '#software' },
    primaryImageOfPage: BASE + share(p)
  };
  const faq = {
    '@type': 'FAQPage',
    '@id': url + '#faq',
    inLanguage: p.lang,
    mainEntity: [...doc.querySelectorAll('.faq details')].map((d) => ({
      '@type': 'Question',
      name: d.querySelector('summary').textContent.trim(),
      acceptedAnswer: { '@type': 'Answer', text: d.querySelector('p').textContent.trim() }
    }))
  };
  const graph = [org, website, software, webpage, faq];
  if (p.tool) graph.push({ '@type': 'WebApplication', '@id': url + '#tool', name: p.crumb, url, description: p.description, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', browserRequirements: 'Requires JavaScript', inLanguage: p.lang, isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }, publisher: { '@id': BASE + '#org' } });
  const film = filmOf(p);
  if (film) {
    webpage.video = { '@id': url + '#film' };
    graph.push({ '@type': 'VideoObject', '@id': url + '#film', name: film.name, description: film.desc, thumbnailUrl: [BASE + film.poster, `https://i.ytimg.com/vi/${film.id}/maxresdefault.jpg`], uploadDate: film.date + 'T18:00:00+01:00', duration: film.length || 'PT55S', embedUrl: 'https://www.youtube.com/embed/' + film.id, url: 'https://www.youtube.com/watch?v=' + film.id, inLanguage: film.lang || Object.keys(FILM).find((k) => FILM[k] === film), publisher: { '@id': BASE + '#org' } });
  }
  if (p.crumb) {
    webpage.breadcrumb = { '@id': url + '#breadcrumb' };
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': url + '#breadcrumb',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: homeOf(p).name, item: pub(homeOf(p).path) },
        { '@type': 'ListItem', position: 2, name: p.crumb, item: url }
      ]
    });
  }
  return `<script type="application/ld+json">\n${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2)}\n  </script>`;
}

// Breadcrumbs of the landing pages
const homeOf = (p) => (p.from ? { ...HOME.ar, path: '' } : HOME[p.lang]); // the Arabic page for abroad belongs to the English home page
const HOME = { fr: { name: 'Accueil', path: 'fr/', aria: "Fil d'Ariane" }, ar: { name: 'الصفحة الرئيسية', path: 'ar/', aria: 'مسار الصفحة' }, en: { name: 'Home', path: '', aria: 'Breadcrumb' } };

function translate(doc) {
  doc.querySelectorAll('[data-i18n]').forEach((el) => { const v = AR[el.dataset.i18n]; if (v) el.textContent = v; });
  doc.querySelectorAll('[data-i18n-html]').forEach((el) => { const v = AR[el.dataset.i18nHtml]; if (v) el.innerHTML = v; });
  doc.querySelectorAll('[data-i18n-aria]').forEach((el) => { const v = AR[el.dataset.i18nAria]; if (v) el.setAttribute('aria-label', v); });
  const set = (sel, attr, val) => doc.querySelectorAll(sel).forEach((e) => e.setAttribute(attr, val));
  set('.brand[href="#top"]', 'aria-label', 'TunisPOS، الصفحة الرئيسية');
  set('#nav-links', 'aria-label', 'القائمة الرئيسية');
  set('.lightbox', 'aria-label', 'لقطة شاشة مكبّرة');
  set('.hero-visual', 'aria-label', AR['hero.visual']);
  doc.querySelectorAll('img[src*="screens/"]').forEach((img) => {
    const key = img.getAttribute('src').split('/').pop().replace('.webp', '');
    if (ALT_AR[key] && img.getAttribute('alt')) img.setAttribute('alt', ALT_AR[key]);
  });
  const cb = doc.querySelector('[data-i18n-cb]');
  if (cb) ['missing', 'done', 'failed'].forEach((k) => cb.setAttribute('data-' + k, AR['cb.' + k]));
  const contact = doc.querySelector('.contact-line');
  if (contact) contact.setAttribute('dir', 'ltr');
}

// The English page rewritten sentence by sentence: into Arabic for shops abroad (every sentence and label must be in
// i18n-ar-abroad.json, or the build stops), and on a country's page with that page's own sentences (say: in pages.mjs,
// keyed by the English of the template). A sentence of "say" that the template no longer has stops the build too.
function rewrite(doc, p) {
  const missing = new Set(), own = p.say || {}, unused = new Set(Object.keys(own)), clean = (s) => s.trim().replace(/\s+/g, ' ');
  const say = (text) => {
    const key = clean(text);
    if (key in own) { unused.delete(key); return own[key]; }
    if (!p.from) return text;
    const v = AR_ABROAD[key];
    if (v === undefined) missing.add(key);
    return v ?? text;
  };
  const walk = (el) => {
    if (['SCRIPT', 'STYLE', 'SVG'].includes(el.tagName.toUpperCase()) || el.closest('.seo-copy, .reel')) return; // these two are written in their language already
    if ([...el.childNodes].some((n) => n.nodeType === 3 && /\p{L}/u.test(n.textContent))) {
      if (el.tagName === 'OPTION' && el.closest('select') && el.value !== '') el.setAttribute('value', el.value); // the order arrives in English
      el.innerHTML = say(el.innerHTML);
    } else [...el.children].forEach(walk);
  };
  walk(doc.body);
  if (p.from) doc.body.querySelectorAll('[aria-label],[alt],[placeholder]').forEach((el) => ['aria-label', 'alt', 'placeholder'].forEach((a) => { const v = el.getAttribute(a); if (v && /[a-z]{2}/i.test(v) && !el.closest('.seo-copy, .reel')) el.setAttribute(a, say(v)); }));
  if (missing.size) throw new Error('i18n-ar-abroad.json lacks:\n' + [...missing].join('\n'));
  if (unused.size) throw new Error((p.path || '/') + ': "say" has sentences the template no longer has:\n' + [...unused].join('\n'));
  if (p.from) {
    doc.querySelector('.tn-bar').setAttribute('lang', 'ar');
    doc.documentElement.setAttribute('data-money', 'eur'); // the till to try counts in euros
  }
}

// The money a page's till counts in, when it is not its language's: what the empty till shows.
const ZERO = { gbp: ['£0.00', '£0.00'], lyd: ['LYD 0.000', '0.000 LYD'], aed: ['AED 0.00', '0.00 AED'] };
function setMoney(doc, p) {
  doc.documentElement.setAttribute('data-money', p.money);
  doc.querySelectorAll('#try .demo-total, #try .demo-pp-amount').forEach((el) => { el.textContent = ZERO[p.money][p.lang === 'ar' ? 1 : 0]; });
}

// The two drawn receipts (hero printer and screen ring), in the page's money.
function receipts(doc, { rows, total }) {
  doc.querySelectorAll('.receipt-print, .card.receipt').forEach((box) => {
    const lines = box.querySelectorAll('.r-row:not(.r-total)');
    if (lines.length !== rows.length) throw new Error('sample: the drawn receipt has ' + lines.length + ' lines');
    lines.forEach((line, i) => rows[i].forEach((text, j) => { line.children[j].textContent = text; }));
    box.querySelector('.r-total').children[1].textContent = total;
  });
}

function preselect(doc, trade) {
  doc.querySelectorAll('[role="tab"]').forEach((t) => {
    const on = t.dataset.tab === trade;
    t.setAttribute('aria-selected', on ? 'true' : 'false');
    if (on) t.removeAttribute('tabindex'); else t.setAttribute('tabindex', '-1');
    const panel = doc.getElementById(t.getAttribute('aria-controls'));
    if (on) panel.removeAttribute('hidden'); else panel.setAttribute('hidden', '');
  });
  const scene = doc.querySelector('.hw-scene');
  scene.setAttribute('data-scene', trade);
  scene.querySelectorAll('[data-screen]').forEach((img) => img.classList.toggle('on', img.dataset.screen === trade));
  doc.querySelectorAll('[data-hw]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.hw === trade ? 'true' : 'false'));
  doc.getElementById('essayer').setAttribute('data-start', trade);
  doc.querySelectorAll('[data-mode]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.mode === trade ? 'true' : 'false'));
}

// Cache busting: each CSS/JS link carries a fingerprint of its file's content.
const fingerprints = {};
function fingerprint(doc) {
  const stamp = (el, attr) => {
    const file = el.getAttribute(attr);
    if (!fingerprints[file]) fingerprints[file] = createHash('sha1').update(readFileSync(join(site, file))).digest('hex').slice(0, 8);
    el.setAttribute(attr, file + '?v=' + fingerprints[file]);
  };
  doc.querySelectorAll('link[rel="stylesheet"][href^="assets/"], script[src^="assets/"]').forEach((el) => stamp(el, el.tagName === 'LINK' ? 'href' : 'src'));
  // The WebGL module that depth.js imports after the first paint
  doc.querySelectorAll('[data-gl^="assets/"]').forEach((el) => stamp(el, 'data-gl'));
}

function rebase(doc) {
  const folders = pages.map((p) => p.path).filter(Boolean);
  const local = (v) => /^(assets\/|favicon\.ico|site\.webmanifest|(?:privacy|confidentialite|terms)(?:$|#))/.test(v) || folders.some((f) => v === f || v.startsWith(f + '#'));
  const attrs = ['href', 'src', 'poster', 'data-src', 'data-full', 'data-gl'];
  doc.querySelectorAll(attrs.map((a) => `[${a}]`).join()).forEach((el) => {
    attrs.forEach((a) => {
      const v = el.getAttribute(a);
      if (v && local(v)) el.setAttribute(a, '../' + v);
    });
  });
}

for (const p of pages) {
  let html = ((p.from || p.lang) === 'en' ? enTemplate : template)
    .replace('<!--SEO-HEAD-->', headTags(p))
    .replace('<!--REEL-->', () => reel(p))
    .replace('<!--SEO-ARTICLE-->', () => (p.article && !p.articleFirst ? articles[p.article] : ''));
  const dom = new JSDOM(html);
  const doc = dom.window.document;
  const root = doc.documentElement;
  root.setAttribute('lang', p.lang);
  root.setAttribute('dir', p.lang === 'ar' ? 'rtl' : 'ltr');

  if (p.from || p.say) rewrite(doc, p); else if (p.lang === 'ar') translate(doc);
  if (p.sample) receipts(doc, p.sample);
  // What a country's page leaves out. "En Tunisie ?" is not asked there.
  (p.drop || []).forEach((sel) => { const found = doc.querySelectorAll(sel); if (!found.length) throw new Error(p.path + ': nothing to drop at ' + sel); found.forEach((el) => el.remove()); });
  // Arabic text uses its own font file: fetch it early, like the Latin one in the template.
  if (p.lang === 'ar') doc.querySelector('link[rel="preload"][as="font"]').insertAdjacentHTML('afterend', '\n  <link rel="preload" href="assets/fonts/readex-pro-arabic.woff2" as="font" type="font/woff2" crossorigin>');
  if (p.h1) doc.querySelector('.hero-copy h1').textContent = p.h1;
  if (p.money) setMoney(doc, p);
  if (p.lede) doc.querySelector('.hero .lede').textContent = p.lede;
  if (p.trade || p.tab) preselect(doc, p.trade || p.tab);
  // The till in the hero is the one of the page's trade (Arabic pages show the Arabic grocery).
  const heroTill = p.lang === 'fr' && { restaurant: 'carte-restaurant', epicerie: 'epicerie-caisse' }[p.trade || p.tab];
  if (heroTill) doc.querySelector('.hero-visual').setAttribute('data-screen', heroTill);
  // A guide answers first: its text comes right after the headline, before the 3D scene.
  if (p.articleFirst) doc.querySelector('section.hero').insertAdjacentHTML('afterend', '\n\n    ' + articles[p.article]);
  // A free tool: a short hero, the tool, its guide and its questions. What the page has not, the home page has.
  if (p.tool) {
    root.classList.add('tool-page');
    const main = doc.getElementById('main'), hero = doc.querySelector('section.hero');
    hero.querySelectorAll('.hero-visual, .facts, .hero-ctas, .hero-kicker').forEach((el) => el.remove());
    main.innerHTML = '\n    ' + hero.outerHTML + '\n\n    ' + french(TOOLS[p.tool].tool(p.lang), p.lang) + '\n  ';
    doc.querySelector('.hero-note').innerHTML = french(TOOLS[p.tool].toolNote(p.lang), p.lang) + '<span class="tool-langs">' + p.alts.filter(([l]) => l !== p.lang).map(([l, path]) => `<a href="${path}" hreflang="${l}" lang="${l}">${{ en: 'English', fr: 'Français', ar: 'العربية' }[l]}</a>`).join('') + '</span>';
    doc.querySelectorAll('script[src^="assets/js/"]').forEach((s) => { if (/(demo|order|depth)\.js$/.test(s.getAttribute('src'))) s.remove(); });
    doc.querySelector('script[src="assets/js/track.js"]').insertAdjacentHTML('beforebegin', `<script src="assets/js/${p.tool}.js" defer></script>\n  `);
    doc.querySelector('link[href="assets/css/noir.css"]').insertAdjacentHTML('afterend', '\n  <link rel="stylesheet" href="assets/css/labels.css">' + (p.tool === 'labels' ? '' : `\n  <link rel="stylesheet" href="assets/css/${p.tool}.css">`));
    doc.querySelectorAll('a[href^="#"]').forEach((a) => { const id = a.getAttribute('href').slice(1); if (id && !doc.getElementById(id)) a.setAttribute('href', (homeOf(p).path || '../') + '#' + id); });
  }
  // The Arabic pages lead to the Arabic tools.
  if (p.lang === 'ar') for (const [path, ...from] of [['arabic-price-labels/', 'free-price-label-maker/', 'etiquettes-prix-gratuites/'], ['arabic-scale-barcode/', 'scale-barcode-reader/', 'code-barres-balance/'], ['arabic-till-count/', 'till-count-sheet/', 'feuille-de-caisse/']]) from.forEach((f) => doc.querySelectorAll(`a[href="${f}"]`).forEach((a) => { a.setAttribute('href', path); a.removeAttribute('hreflang'); }));
  if (p.crumb) {
    const nav = doc.createElement('nav');
    nav.className = 'crumbs';
    const home = homeOf(p);
    nav.setAttribute('aria-label', home.aria);
    nav.innerHTML = `<a href="../${home.path}">${home.name}</a> <span aria-hidden="true">${p.lang === 'ar' ? '‹' : '›'}</span> <span aria-current="page">${esc(p.crumb)}</span>`;
    const copy = doc.querySelector('.hero-copy');
    copy.insertBefore(nav, copy.firstChild);
    // The page's own "Tout sur…" link would point to itself.
    if (p.trade) doc.querySelectorAll(`.more-link[href="logiciel-caisse-${p.trade}/"]`).forEach((a) => a.remove());
    doc.querySelectorAll(`.footer-links a[href="${p.path}"]`).forEach((a) => a.setAttribute('aria-current', 'page'));
  }
  // English landing pages have no trade tabs: another screen in the hero is enough.
  if (p.heroImg) { const img = doc.querySelector('.en-screen img'); img.setAttribute('src', p.heroImg.src); img.setAttribute('alt', p.heroImg.alt); }
  if (filmOf(p)) doc.querySelector('.hero-note').insertAdjacentHTML('beforeend', ` <a class="to-reel" href="#reel">${reelOf(p).note}</a>`);
  // Arabic pages lead to the Arabic grocery page.
  if (p.lang === 'ar' && !p.from) doc.querySelectorAll('a[href="logiciel-caisse-epicerie/"]').forEach((a) => { a.setAttribute('href', 'caisse-epicerie-arabe/'); if (p.path === 'caisse-epicerie-arabe/') a.setAttribute('aria-current', 'page'); });

  // Language link: French pages lead to the Arabic page and back (the English page has its own links).
  const langLink = doc.querySelector('[data-lang-link]') || doc.querySelector('.nav .lang-btn');
  if (p.from) {
    langLink.setAttribute('href', 'arabic-english-epos/'); // a page without a twin: the English page about Arabic
    langLink.setAttribute('hreflang', 'en');
    langLink.setAttribute('lang', 'en');
    langLink.textContent = 'English';
  } else if (p.lang === 'ar') {
    langLink.setAttribute('href', 'fr/');
    langLink.setAttribute('hreflang', 'fr');
    langLink.setAttribute('lang', 'fr');
    langLink.textContent = 'Français';
  }
  // A page that exists in both languages leads straight to its twin.
  const twin = p.alts && p.alts.find(([l]) => l !== p.lang);
  if (twin) {
    langLink.setAttribute('href', twin[1]);
    langLink.setAttribute('hreflang', twin[0]);
    langLink.setAttribute('lang', twin[0]);
    langLink.textContent = { en: 'English', fr: 'Français', ar: 'العربية' }[twin[0]];
  }
  fingerprint(doc);
  if (p.path) rebase(doc);

  doc.querySelector('head').insertAdjacentHTML('beforeend', '  ' + jsonLd(p, doc) + '\n');
  const out = join(site, p.path, 'index.html');
  mkdirSync(dirname(out), { recursive: true });
  for (let t, walk = doc.createTreeWalker(doc.body, 4); (t = walk.nextNode());) if (!/^(SCRIPT|STYLE)$/.test(t.parentNode.nodeName)) { const said = whole(french(t.data, p.lang)); if (said !== t.data) t.data = said; }
  writeFileSync(out, dom.serialize() + '\n');
  console.log('built', p.path || '/', '-', p.title.length, 'chars title,', p.description.length, 'chars description');
}

// Sitemap, with the English, French and Arabic home pages declared as alternates
const xhtml = (href, lang) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${href}"/>`;
const homeAlts = [xhtml(BASE, 'en'), xhtml(pub('fr/'), 'fr'), xhtml(pub('ar/'), 'ar'), xhtml(BASE, 'x-default')].join('\n');
const urls = pages.map((p) => `  <url>
    <loc>${pub(p.path)}</loc>
    <lastmod>${TODAY}</lastmod>
${p.hreflang ? homeAlts + '\n' : (p.alts || []).map(([l, path]) => xhtml(pub(path), l) + '\n').join('')}    <priority>${p.path === '' ? '1.0' : '0.8'}</priority>
  </url>`).join('\n');
// The hand-written pages carry the same fingerprints, so a visitor never gets yesterday's styles.
for (const name of ['privacy.html', 'confidentialite.html', 'terms.html', 'thank-you.html']) {
  const file = join(site, name);
  writeFileSync(file, readFileSync(file, 'utf8').replace(/(assets\/[^"?]+\.(?:css|js))\?v=[^"]*/g, (m, asset) => asset + '?v=' + createHash('sha1').update(readFileSync(join(site, asset))).digest('hex').slice(0, 8)));
}

writeFileSync(join(site, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`);
console.log('sitemap.xml with', pages.length, 'pages');

// robots.txt and the 404 page (full addresses, so it also works on the GitHub Pages copy)
writeFileSync(join(site, 'robots.txt'), `User-agent: *
Allow: /
Disallow: ${BASE_PATH}tools/

Sitemap: ${BASE}sitemap.xml
`);
writeFileSync(join(site, '404.html'), readFileSync(join(here, '404.template.html'), 'utf8').replaceAll('{{BASE}}', BASE));
console.log('robots.txt, 404.html');

// llms.txt: the facts an AI assistant needs to answer "which till?", from the same prices, countries and pages as the site.
const abroad = readFileSync(join(here, 'en.template.html'), 'utf8').split('id="countries"')[1].split('</section>')[0];
const countries = [...abroad.matchAll(/<h3>([^<]+)<\/h3>\s*<p>([^<]+)<\/p>/g)].map(([, h, t]) => `- ${h}: ${t}`);
if (countries.length !== 3) throw new Error('llms.txt: the country list of the English page has changed shape');
const listed = (lang) => pages.filter((p) => p.lang === lang).map((p) => `- [${p.title.replace(' | TunisPOS', '')}](${pub(p.path)}): ${p.description}`).join('\n');
writeFileSync(join(site, 'llms.txt'), `# TunisPOS

> Point-of-sale software for the shop's own Windows 10 or 11 PC. It sells, prints and closes a shift without internet, in English, French and Arabic. One payment for one till, no subscription.

- For: grocers, butchers and other food shops, small shops, cafés and restaurants.
- Runs on: a PC with 64-bit Windows 10 or 11. Not on an iPad, a phone or a Mac.
- Currencies, chosen during the setup: euro, US dollar, pound sterling, Tunisian dinar, Libyan dinar, UAE dirham, Qatari riyal, Kuwaiti dinar, Bahraini dinar and Omani rial.
- Does: barcode scanner, receipt printer, cash drawer, several tills in one shop, sale by weight or by amount, scale labels, stock and expiry dates, sales paid in part with the rest later, shelf labels, tables and kitchen tickets, a cash count for each cashier at the end of the shift, product lists from Excel, Loyverse or Square.
- Price outside Tunisia, one till, with remote help for the installation, hardware not included: ${EUR_PRICES.map((o) => o.name.replace('TunisPOS ', '') + ' €' + o.price).join(', ')}.
- Price in Tunisia, one till, installation and training included: ${PRICES.map((o) => o.name.replace('TunisPOS ', '') + ' ' + o.price + ' DT').join(', ')}.
- Order, or ask for a free live demo: ${BASE}#buy or WhatsApp +216 46 298 360. No free trial download.

## Countries

${countries.join('\n')}

## In English

${listed('en')}

## En français

${listed('fr')}

## بالعربية

${listed('ar')}
`);
console.log('llms.txt');
