// A scale label cut into its parts, in each language, taken from the scale barcode reader itself: assets/img/screens/scale-<lang>.webp. og.cjs shows it when a link is shared.
//   node tools/scale-shot.cjs     Run it after a change of the strip's design, then node tools/og.cjs <page path>.
const { chromium } = require('../../TunisPOS-Workspace/TunisPOS-fixall/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path'), SITE = path.join(__dirname, '..');
const TYPE = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
const PAGE = { en: ['/scale-barcode-reader/', 3], fr: ['/code-barres-balance/', 2], ar: ['/arabic-scale-barcode/', 2] }; // the page, and which of its examples
const server = http.createServer((q, r) => { let f = path.join(SITE, decodeURIComponent(q.url.split('?')[0])); if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); if (!f.startsWith(SITE) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPE[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
(async () => {
  await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
  const browser = await chromium.launch({ channel: 'msedge' });
  for (const [lang, [url, example]] of Object.entries(PAGE)) {
    const page = await browser.newPage({ viewport: { width: 1366, height: 768 }, reducedMotion: 'reduce' });
    await page.goto(`http://127.0.0.1:${server.address().port}${url}`); await page.evaluate(() => document.fonts.ready);
    await page.click(`.sl-try button:nth-of-type(${example})`); await page.waitForTimeout(300);
    await page.evaluate(() => { const box = document.createElement('div'); box.id = 'shot'; box.append(document.querySelector('.sl-cut'), document.querySelector('.sl-answer')); document.body.append(box); });
    await page.addStyleTag({ content: 'body > *:not(#shot) { display: none !important } #shot { position: fixed; inset: 0; display: grid; align-content: center; gap: 54px; padding: 0 56px; background: #050505; } #shot .sl-paper svg { height: 270px; } #shot .sl-row { height: 96px; font-size: 76px; } #shot .sl-cap { font-size: 26px; } #shot .sl-answer { font-size: 84px; text-align: center; } #shot .sl-piece:nth-child(odd) { transform: rotate(-.7deg); } #shot .sl-piece:nth-child(even) { transform: translateY(8px) rotate(.6deg); }' });
    await page.waitForTimeout(200); const png = (await page.screenshot()).toString('base64');
    const blank = await browser.newPage(); await blank.setContent('<canvas width="1366" height="768"></canvas>');
    const webp = await blank.evaluate(async (b64) => { const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode(); const c = document.querySelector('canvas'); c.getContext('2d').drawImage(img, 0, 0); return c.toDataURL('image/webp', .86).split(',')[1]; }, png);
    const file = path.join(SITE, 'assets/img/screens', `scale-${lang}.webp`); fs.writeFileSync(file, Buffer.from(webp, 'base64')); console.log(path.basename(file), Math.round(fs.statSync(file).size / 1024) + ' KB'); await page.close(); await blank.close();
  }
  process.exit(0);
})().catch((e) => { console.log('FAILED', e.message); process.exit(1); });
