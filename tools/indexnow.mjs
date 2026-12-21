// Tells Bing and the search engines that share its list which pages changed (Google does not take part). Run after a push is live:
//   node tools/indexnow.mjs
// The key is public by design: it only proves that whoever sends the list can also put a file on this site.
import { readFileSync } from 'node:fs';
const key = '8f8ca19e75033a85f647ecfc4e3b4084';
const urlList = [...readFileSync(new URL('../sitemap.xml', import.meta.url), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const host = new URL(urlList[0]).host, keyLocation = `https://${host}/${key}.txt`;
const live = await fetch(keyLocation).then((r) => r.text()).catch(() => '');
if (live.trim() !== key) { console.log('STOP: the key file is not live yet at', keyLocation); process.exit(1); }
const r = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host, key, keyLocation, urlList }) });
console.log(r.status, r.status === 200 || r.status === 202 ? 'accepted' : await r.text(), '\n' + urlList.join('\n'));
