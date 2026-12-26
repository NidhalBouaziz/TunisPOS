// A full sheet of price labels in each language, taken from the free label maker itself: assets/img/screens/labels-<lang>.webp. og.cjs shows it when a link is shared.
//   node tools/labels-shot.cjs     Run it after a change of the label's design, then node tools/og.cjs <page path>.
const { chromium } = require('../../TunisPOS-Workspace/TunisPOS-fixall/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path'), SITE = path.join(__dirname, '..');
const TYPE = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
const PAGE = { en: '/free-price-label-maker/', fr: '/etiquettes-prix-gratuites/', ar: '/arabic-price-labels/' };
const GOODS = { // name, price, * by the kilo, ! an offer
  en: 'Basmati rice 5 kg|11.50;Medjool dates 1 kg|7.99!;Olive oil 750 ml|7.25;Halloumi 225 g|2.75;Almonds|16.90*;Chickpeas 400 g|0.65;Couscous 1 kg|1.90;Harissa 380 g|2.40;Mint tea 200 g|3.10;Rose water 250 ml|2.20;Red lentils 2 kg|3.95;Tahini 300 g|3.20;Flat bread, 5 pcs|1.10;Feta 200 g|2.10!;Pistachios|27.50*;Cumin 100 g|1.20;Black tea 500 g|4.60;Honey 454 g|5.80;Orange juice 1 L|1.75;Milk 2 L|1.65;Eggs, 12|2.95;Vine leaves 400 g|2.60;Bulgur 1 kg|1.85;Pomegranate syrup|3.30',
  fr: "Semoule fine 1 kg|1,450;Dattes Deglet Nour 1 kg|12,500!;Huile d’olive 1 L|18,900;Lait demi-écrémé 1 L|1,400;Amandes|42,000*;Thon à l’huile 160 g|4,250;Harissa 380 g|3,200;Couscous moyen 1 kg|1,650;Spaghetti 500 g|0,900;Concentré de tomate 400 g|2,600;Sucre 1 kg|1,400;Café moulu 250 g|6,900;Thé vert 250 g|3,800;Œufs, 30|8,700!;Olives vertes|9,500*;Yaourt nature|0,650;Eau minérale 1,5 L|0,850;Jus d’orange 1 L|3,900;Biscuits 200 g|1,200;Chocolat 100 g|4,500;Savon|1,900;Lessive 3 kg|14,800;Riz 1 kg|3,600;Fromage râpé 200 g|5,400",
  ar: 'سميد رقيق 1 كغ|1,450;دقلة نور 1 كغ|12,500!;زيت زيتون 1 ل|18,900;حليب نصف دسم 1 ل|1,400;لوز|42,000*;تونة بالزيت 160 غ|4,250;هريسة 380 غ|3,200;كسكسي 1 كغ|1,650;سباغيتي 500 غ|0,900;معجون طماطم 400 غ|2,600;سكر 1 كغ|1,400;قهوة مطحونة 250 غ|6,900;شاي أخضر 250 غ|3,800;بيض، 30|8,700!;زيتون أخضر|9,500*;ياغورت|0,650;ماء معدني 1,5 ل|0,850;عصير برتقال 1 ل|3,900;بسكويت 200 غ|1,200;شوكولاتة 100 غ|4,500;صابون|1,900;مسحوق غسيل 3 كغ|14,800;أرز 1 كغ|3,600;جبن مبشور 200 غ|5,400',
};
const server = http.createServer((q, r) => { let f = path.join(SITE, decodeURIComponent(q.url.split('?')[0])); if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); if (!f.startsWith(SITE) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPE[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
(async () => {
  await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
  const browser = await chromium.launch({ channel: 'msedge' });
  for (const lang of Object.keys(PAGE)) {
    const page = await browser.newPage({ viewport: { width: 1366, height: 900 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
    await page.goto(`http://127.0.0.1:${server.address().port}${PAGE[lang]}`); await page.evaluate(() => document.fonts.ready);
    const check = (b) => (10 - [...b].reverse().reduce((t, d, i) => t + d * (i % 2 ? 1 : 3), 0) % 10) % 10, goods = GOODS[lang].split(';').map((g, i) => { const [name, price] = g.split('|'), b = '20000000' + String(i + 101).padStart(4, '0'); return { name, price: price.replace(/[*!]/g, ''), kilo: price.includes('*'), offer: price.includes('!'), code: price.includes('*') ? '' : b + check(b) }; });
    await page.evaluate((list) => document.querySelector('[data-labels]').tpLabels.take([['Name', 'Price', 'Barcode', 'Sold by weight'], ...list.map((g) => [g.name, g.price, g.code, g.kilo ? 'Y' : 'N'])]), goods);
    for (const [i, g] of goods.entries()) if (g.offer) await page.evaluate((n) => document.querySelector(`.lm-row[data-i="${n}"] [data-f=offer]`).click(), i);
    await page.waitForTimeout(300);
    // the paper alone: its first five rows, as wide as the picture
    await page.addStyleTag({ content: 'body > *:not(main), main > *:not(.lm-sec) { display: none !important }' });
    const png = await page.evaluate(() => { const w = document.querySelector('.lm-paper-wrap'); w.style.cssText = 'position:fixed;left:0;top:0;width:1366px;height:900px!important;z-index:9999;box-shadow:none;border-radius:0'; window.dispatchEvent(new Event('resize')); return new Promise((ok) => setTimeout(ok, 500)); }).then(() => page.screenshot({ clip: { x: 0, y: 0, width: 1366, height: 768 } }));
    const blank = await browser.newPage(); await blank.setContent('<canvas></canvas>');
    const webp = await blank.evaluate(async (b64) => { const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode(); const c = document.querySelector('canvas'); c.width = 1366; c.height = 768; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(img, 0, 0, 1366, 768); return c.toDataURL('image/webp', .84).split(',')[1]; }, png.toString('base64'));
    const file = path.join(SITE, 'assets/img/screens', `labels-${lang}.webp`); fs.writeFileSync(file, Buffer.from(webp, 'base64')); console.log(path.basename(file), Math.round(fs.statSync(file).size / 1024) + ' KB'); await page.close(); await blank.close();
  }
  process.exit(0);
})().catch((e) => { console.log('FAILED', e.message); process.exit(1); });
