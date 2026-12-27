// The picture that a shared link shows (WhatsApp, Facebook, search): 1200 x 630, one for each page, in assets/img/share/.
//   node tools/og.cjs [page path]     Needs Playwright from the program's folder and Edge. Run it after a change of a title.
const { chromium } = require('../../TunisPOS-Workspace/TunisPOS-fixall/node_modules/playwright');
const fs = require('fs'), path = require('path');
const SITE = path.join(__dirname, '..'), OUT = path.join(SITE, 'assets', 'img', 'share');
const data = (file, type) => `data:${type};base64,${fs.readFileSync(path.join(SITE, file)).toString('base64')}`;
const SCREEN = { en: 'en-till', fr: 'cafe-caisse', ar: 'epicerie-arabe' };
const TRADE = { cafe: 'cafe-caisse', restaurant: 'carte-restaurant', epicerie: 'epicerie-caisse' };
const HOME = { en: 'Every cent.\nEvery sale.', fr: 'La caisse qui compte en millimes.', ar: 'الصندوق الذي يحسب حتى المليم.' };
const LINE = { en: ['Offline POS for Windows', 'English, French, Arabic', 'Paid once, from €590'], fr: ['Café, restaurant, épicerie', 'Sans internet, en français et en arabe', 'Payé une fois, dès 490 DT'], ar: ['مقهى، مطعم، بقالة', 'بلا إنترنت، بالعربية والفرنسية', 'تُدفع مرة واحدة، من 490 دينارًا'], eur: ['بقالة، ملحمة، مقهى، مطعم', 'بدون إنترنت، عربي وإنجليزي', 'تُدفع مرة واحدة: 590 يورو'] };
const TOOL = { labels: { en: ['Paste your list from Excel', 'A4 sheets or a label printer', 'Free, no sign-up'], fr: ['Collez votre liste depuis Excel', 'Planches A4 ou imprimante d’étiquettes', 'Gratuit, sans inscription'], ar: ['الصق قائمتك من Excel', 'أوراق A4 أو طابعة ملصقات', 'مجاني، بلا تسجيل'] },
  scale: { en: ['The weight or the price in it', 'Which till can read it', 'Free, no sign-up'], fr: ['Le poids ou le prix dedans', 'Quelle caisse la comprend', 'Gratuit, sans inscription'], ar: ['الوزن أو السعر في داخله', 'أي كاسة تفهمه', 'مجاني، بلا تسجيل'] },
  count: { en: ['Notes and coins, added for you', 'Print it or send it', 'Free, no sign-up'], fr: ['Billets et pièces, additionnés', 'À imprimer ou à envoyer', 'Gratuit, sans inscription'], ar: ['الأوراق والقطع تُجمع وحدها', 'اطبعها أو أرسلها', 'مجاني، بلا تسجيل'] } };

(async () => {
  const { pages } = await import('./pages.mjs');
  const only = process.argv[2];
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ channel: 'msedge' });
  for (const p of pages) {
    if (only !== undefined && p.path !== only) continue;
    const ar = p.lang === 'ar', title = (p.h1 || HOME[p.lang]).replace(/ ([:;?!»])/g, '\u00a0$1'), lines = p.ogLines || (p.tool ? TOOL[p.tool][p.lang] : p.from ? LINE.eur : LINE[p.lang]);
    const shot = p.tool ? `assets/img/screens/${p.tool}-${p.lang}.webp` : p.heroImg ? p.heroImg.src : `assets/img/screens/${TRADE[p.trade || p.tab] || SCREEN[p.lang]}.webp`;
    const size = title.length > 44 ? 50 : title.length > 30 ? 58 : title.length > 22 ? 66 : 78;
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    await page.setContent(`<!doctype html><html lang="${p.lang}"><meta charset="utf-8"><style>
      @font-face { font-family: R; src: url(${data('assets/fonts/readex-pro-latin.woff2', 'font/woff2')}); font-weight: 160 700; unicode-range: U+0000-02FF, U+2000-206F, U+20AC; }
      @font-face { font-family: R; src: url(${data('assets/fonts/readex-pro-arabic.woff2', 'font/woff2')}); font-weight: 160 700; unicode-range: U+0600-06FF, U+FB50-FEFF; }
      * { box-sizing: border-box; margin: 0; } body { width: 1200px; height: 630px; overflow: hidden; background: #050505; color: #f2eee6; font-family: R, "Segoe UI", sans-serif; position: relative; }
      canvas { position: absolute; left: 0; top: 0; }
      .screen { position: absolute; top: 172px; ${ar ? 'left' : 'right'}: -58px; width: 640px; border-radius: 14px; overflow: hidden; border: 10px solid #15161a; box-shadow: 0 0 0 1px rgba(201,164,106,.35), 0 40px 80px rgba(0,0,0,.75); transform: perspective(1500px) rotateY(${ar ? 14 : -14}deg) rotateX(3deg); }
      .screen img { display: block; width: 100%; filter: brightness(.93); }
      .copy { position: absolute; top: 0; bottom: 0; ${ar ? 'right' : 'left'}: 64px; width: 548px; display: flex; flex-direction: column; justify-content: center; }
      .brand { display: flex; align-items: center; gap: 16px; font-size: 38px; font-weight: 400; direction: ltr; justify-content: ${ar ? 'flex-end' : 'flex-start'}; margin-bottom: 40px; } .brand b { font-weight: 650; color: #e6c989; } .brand img { width: 76px; height: 76px; }
      h1 { font-size: ${size}px; line-height: ${ar ? 1.3 : 1.04}; font-weight: 700; color: #e6c989; white-space: pre-line; ${ar ? '' : 'text-transform: uppercase;'} }
      ul { list-style: none; padding: 0; margin-top: 34px; font-size: 27px; line-height: 1.55; color: #cfc8ba; } li:last-child { color: #fff; font-weight: 600; }
    </style><canvas width="1200" height="630"></canvas>
    <div class="screen"><img src="${data(shot, 'image/webp')}"></div>
    <div class="copy" dir="${ar ? 'rtl' : 'ltr'}"><div class="brand">${ar ? '<span>Tunis<b>POS</b></span>' : ''}<img src="${data('assets/img/logo.svg', 'image/svg+xml')}">${ar ? '' : '<span>Tunis<b>POS</b></span>'}</div><h1>${title}</h1><ul>${lines.map((l) => `<li>${l}</li>`).join('')}</ul></div>
    <script>
      const g = document.querySelector('canvas').getContext('2d'), x = ${ar ? 322 : 878}, y = 315, r = 262;
      let warm = g.createRadialGradient(x, y + 120, 20, x, y + 60, 560); warm.addColorStop(0, 'rgba(150,84,24,.42)'); warm.addColorStop(1, 'rgba(150,84,24,0)'); g.fillStyle = warm; g.fillRect(0, 0, 1200, 630);
      const sweep = g.createConicGradient(Math.PI / 2, x, y); [[0, '#fff4d6'], [.12, '#f3d89b'], [.45, '#d9b06a'], [.72, '#a67f45'], [.8, 'rgba(120,90,48,.0)'], [1, 'rgba(120,90,48,0)']].forEach(([o, c]) => sweep.addColorStop(o, c));
      const arc = (w, blur, alpha) => { g.save(); g.filter = blur ? 'blur(' + blur + 'px)' : 'none'; g.globalAlpha = alpha; g.lineWidth = w; g.lineCap = 'round'; g.strokeStyle = sweep; g.beginPath(); g.arc(x, y, r, Math.PI / 2, Math.PI / 2 + Math.PI * 2 * .79); g.stroke(); g.restore(); };
      arc(80, 40, .3); arc(34, 12, .5); arc(16, 0, 1); g.lineWidth = 5; g.strokeStyle = 'rgba(255,252,242,.9)'; g.beginPath(); g.arc(x, y, r, Math.PI / 2, Math.PI / 2 + Math.PI * .8); g.stroke();
    </script>`);
    await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(250);
    const wide = await page.evaluate(() => { const c = document.querySelector('.copy'), h = document.querySelector('h1'); return [h.scrollWidth > c.clientWidth + 1, c.scrollHeight > 631]; });
    const file = path.join(OUT, (p.path.replace(/\/$/, '') || 'home') + '.jpg');
    await page.screenshot({ path: file, type: 'jpeg', quality: 86 });
    console.log(path.basename(file), Math.round(fs.statSync(file).size / 1024) + ' KB', wide.some(Boolean) ? 'DOES NOT FIT ' + wide : '');
    await page.close();
  }
  await browser.close();
})();
