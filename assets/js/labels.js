/* The free price label maker (its words are in tools/labels.mjs). Everything happens here, in the browser: the list is sent nowhere. */
(function () {
  'use strict';
  const root = document.querySelector('[data-labels]');
  if (!root) return;
  const T = JSON.parse(root.querySelector('[data-words]').textContent);
  const lang = document.documentElement.lang, $ = (s) => root.querySelector(s);

  /* ---------- sheets, in millimetres: label width and height, across, down, gap between columns; the rest is centred ---------- */
  const SHEETS = {
    a24: { page: [210, 297], w: 70, h: 37, nx: 3, ny: 8, pad: [4.2, 5] }, // no margin round this one, and a printer cannot reach the edge
    a24g: { page: [210, 297], w: 63.5, h: 33.9, nx: 3, ny: 8, gx: 2.5 },
    a21: { page: [210, 297], w: 63.5, h: 38.1, nx: 3, ny: 7, gx: 2.5 },
    a14: { page: [210, 297], w: 99.1, h: 38.1, nx: 2, ny: 7, gx: 2.5 },
    a40: { page: [210, 297], w: 45.7, h: 25.4, nx: 4, ny: 10, gx: 2.5 },
    a65: { page: [210, 297], w: 38.1, h: 21.2, nx: 5, ny: 13, gx: 2.5 },
    l30: { page: [215.9, 279.4], w: 66.675, h: 25.4, nx: 3, ny: 10, gx: 3.175 },
    r58: { page: [58, 40], w: 58, h: 40, nx: 1, ny: 1, dot: .125 }, // label printers: 8 dots a millimetre
    r50: { page: [50, 30], w: 50, h: 30, nx: 1, ny: 1, dot: .125 },
  };
  /* sign, decimals, sign in front */
  const AR = lang === 'ar', MONEY = {
    GBP: ['£', 2, 1], EUR: ['€', 2, lang === 'en'], USD: ['$', 2, 1], TND: [AR ? 'د.ت' : 'DT', 3, 0], MAD: [AR ? 'د.م.' : 'DH', 2, 0], DZD: [AR ? 'د.ج' : 'DA', 2, 0],
    EGP: [AR ? 'ج.م' : 'EGP', 2, 0], SAR: [AR ? 'ر.س' : 'SAR', 2, 0], AED: [AR ? 'د.إ' : 'AED', 2, 0], NONE: ['', 2, 0],
  };

  /* ---------- barcodes ---------- */
  const L = ['0001101', '0011001', '0010011', '0111101', '0100011', '0110001', '0101111', '0111011', '0110111', '0001011'];
  const SIDE = ['LLLLLL', 'LLGLGG', 'LLGGLG', 'LLGGGL', 'LGLLGG', 'LGGLLG', 'LGGGLL', 'LGLGLG', 'LGLGGL', 'LGGLGL'];
  const R = (d) => L[d].replace(/./g, (b) => (b === '1' ? '0' : '1')), G = (d) => [...R(d)].reverse().join('');
  const digit = (body) => (10 - [...body].reverse().reduce((t, d, i) => t + d * (i % 2 ? 1 : 3), 0) % 10) % 10;
  const C128 = '212222222122222221121223121322131222122213122312132212221213221312231212112232122132122231113222123122123221223211221132221231213212223112312131311222321122321221312212322112322211212123212321232121111323131123131321112313132113132311211313231113231311112133112331132131113123113321133121313121211331231131213113213311213131311123311321331121312113312311332111314111221411431111111224111422121124121421141122141221112214112412122114122411142112142211241211221114413111241112134111111242121142121241114212124112124211411212421112421211212141214121412121111143111341131141114113114311411113411311113141114131311141411131211412211214211232'.match(/.{6}/g);

  function ean13(c) { const d = [...c]; return '101' + d.slice(1, 7).map((n, i) => (SIDE[d[0]][i] === 'L' ? L[n] : G(n))).join('') + '01010' + d.slice(7).map(R).join('') + '101'; }
  function ean8(c) { const d = [...c]; return '101' + d.slice(0, 4).map((n) => L[n]).join('') + '01010' + d.slice(4).map(R).join('') + '101'; }
  function code128(text) {
    // Digits go two by two (set C), everything else letter by letter (set B).
    const pairs = (t) => t.match(/../g).map(Number), v = /^\d{4,}$/.test(text) ? (text.length % 2 ? [104, +text[0] + 16, 99, ...pairs(text.slice(1))] : [105, ...pairs(text)]) : [104, ...[...text].map((ch) => ch.charCodeAt(0) - 32)];
    v.push(v.reduce((t, n, i) => t + n * Math.max(1, i), 0) % 103);
    return v.map((n) => C128[n]).concat('2331112').join('').split('').map((n, i) => (i % 2 ? '0' : '1').repeat(+n)).join('');
  }
  /* What was typed, as a barcode: { bits, text, kind } or { error } or null when there is nothing. */
  function read(raw) {
    const s = String(raw || '').trim().replace(/^'/, '');
    if (!s) return null;
    const n = s.replace(/[\s-]/g, '');
    if (/^\d+$/.test(n)) {
      if (n.length === 13 || n.length === 8) {
        const good = digit(n.slice(0, -1));
        if (good === +n.slice(-1)) return n.length === 13 ? { bits: ean13(n), text: n, kind: 13 } : { bits: ean8(n), text: n, kind: 8 };
        if (n.length === 13) return { error: T.lastDigit.replace('%s', good) }; // eight digits of one's own are a code like any other
      }
      if (n.length === 12) { const upc = digit(n.slice(0, 11)) === +n[11]; const c = upc ? '0' + n : n + digit(n); return { bits: ean13(c), text: upc ? n : c, kind: 13 }; }
    }
    if (!/^[\x20-\x7e]+$/.test(s)) return { error: T.badCode };
    if (s.length > 22) return { error: T.longCode };
    return { bits: code128(s), text: s, kind: 128 };
  }
  /* A bar is never thinner than a scanner can read: 80 % of the standard, or 0.19 mm in Code 128. On a label printer it is a whole number of dots. */
  const least = (code, s) => (s.dot ? 2 * s.dot : code.kind === 128 ? .19 : .264);
  const margins = (s) => s.pad || [Math.min(3.2, Math.min(s.w, s.h) * .085), Math.min(3.2, Math.min(s.w, s.h) * .085)];
  const tooWide = (code, s) => code.bits.length * least(code, s) > s.w - 2 * margins(s)[1] - 1;
  function thin(code, s, width) { const u = Math.min(.33, Math.max(least(code, s), width / code.bits.length)); return s.dot ? (width / code.bits.length >= 3 * s.dot ? 3 : 2) * s.dot : u; }
  function bars(code, w, h) {
    let x = 0, out = '';
    for (const run of code.bits.match(/1+|0+/g)) { if (run[0] === '1') out += `M${x} 0h${run.length}v10h-${run.length}z`; x += run.length; }
    return `<svg class="lb-bars" viewBox="0 0 ${code.bits.length} 10" preserveAspectRatio="none" style="width:${w.toFixed(2)}mm;height:${h.toFixed(2)}mm" aria-hidden="true"><path d="${out}" fill="#000" shape-rendering="crispEdges"/></svg>`;
  }

  /* ---------- one label ---------- */
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function amount(raw) {
    const s = String(raw || '').trim(), m = s.replace(/[£€$\s\u00a0\u202f]|DT|TND|EUR|GBP|USD/gi, '');
    if (!/^\d{1,3}([ .,]\d{3})*([.,]\d+)?$|^\d+([.,]\d+)?$/.test(m)) return null;
    const cut = Math.max(m.lastIndexOf('.'), m.lastIndexOf(','));
    // 1,450 is a thousand and more in English, one and a half elsewhere. 1.450 is one and a half, 1.234.567 is not.
    const three = /^\d{1,3}([.,]\d{3}){2,}$/.test(m) || (lang === 'en' && state.money !== 'TND' && /^\d{1,3},\d{3}$/.test(m));
    return cut < 0 || three ? +m.replace(/[.,]/g, '') : +(m.slice(0, cut).replace(/[.,]/g, '') + '.' + m.slice(cut + 1));
  }
  function price(raw) {
    const v = amount(raw); if (v === null) return raw ? { text: String(raw).trim() } : null;
    const [sign, dec, front] = MONEY[state.money] || MONEY.NONE, mark = /GBP|USD|EGP|SAR|AED/.test(state.money) ? '.' : state.money === 'TND' || lang !== 'en' ? ',' : '.';
    const [whole, part] = v.toFixed(dec).split('.');
    return { sign, front, whole: whole.replace(/\B(?=(\d{3})+$)/g, mark === '.' ? ',' : '\u00a0'), part: part ? mark + part : '' };
  }
  function label(row, s) {
    const { w, h } = s, code = read(row.code), ok = code && !code.error && !tooWide(code, s), p = price(row.price), [py, px] = margins(s), inW = w - 2 * px, cl = (v, a, b) => Math.min(b, Math.max(a, v));
    // The barcode stands beside the price on a wide label. A long one takes a line of its own.
    const kind = w >= 60 && (!ok || code.bits.length * least(code, s) <= w * .5) ? 'side' : h >= 28 ? 'stack' : 'tiny';
    const unit = ok ? thin(code, s, kind === 'side' ? w * .47 : inW - 4) : 0;
    const bw = ok ? code.bits.length * unit : 0, bh = cl(h * (kind === 'side' ? .3 : kind === 'stack' ? .27 : .34), 5.5, 13);
    const chars = p ? (p.text || `${p.whole}`).length + (p.part ? p.part.length * .6 : 0) + (p.sign ? p.sign.length * .7 : 0) + .4 : 1;
    const room = kind === 'side' ? inW - (ok ? bw + 3.5 : 0) : kind === 'stack' ? inW : inW * .5;
    const big = Math.min(cl(h * (kind === 'side' ? .34 : kind === 'stack' ? .28 : .27), 4, 17), room / (chars * .62));
    const name = cl(h * (kind === 'side' ? .125 : kind === 'stack' ? .105 : .105), 2.1, 5), note = cl(h * .078, 1.8, 3.1);
    const money = !p ? '' : `<span class="lb-price" dir="${AR && p.sign && !p.front ? 'rtl' : 'ltr'}" style="font-size:${big.toFixed(2)}mm">${p.text ? esc(p.text) : (p.front ? `<i>${p.sign}</i>` : '') + `<span dir="ltr"><b>${p.whole}</b><small>${p.part}</small></span>` + (p.front || !p.sign ? '' : `<i class="after">${p.sign}</i>`)}</span>`;
    const small = row.note ? `<span class="lb-note" dir="auto" style="font-size:${note.toFixed(2)}mm">${esc(row.note)}</span>` : '';
    const stripes = ok ? `<span class="lb-code" dir="ltr">${bars(code, bw, bh)}<span style="font-size:${cl(h * .07, 1.8, 2.7).toFixed(2)}mm">${esc(code.text)}</span></span>` : '';
    const offer = row.offer ? `<span class="lb-offer" style="font-size:${cl(h * .085, 1.8, 3.2).toFixed(2)}mm">${T.offer}</span>` : '';
    return `<span class="lb lb-${kind}${row.offer ? ' is-offer' : ''}${ok ? '' : ' no-code'} look-${state.look}" style="padding:${py.toFixed(2)}mm ${px.toFixed(2)}mm"><span class="lb-name" dir="auto" style="font-size:${name.toFixed(2)}mm">${offer}${esc(row.name)}</span><span class="lb-foot"><span class="lb-pay">${money}${small}</span>${stripes}</span></span>`;
  }

  /* ---------- the list ---------- */
  const KEY = 'tp-labels-1', blank = () => ({ name: '', price: '', note: '', code: '', offer: false });
  const US = lang === 'en' && /^America\//.test(Intl.DateTimeFormat().resolvedOptions().timeZone || '');
  let state = { lang, money: US ? 'USD' : T.money, sheet: US ? 'l30' : T.sheet, look: 'plain', copies: 1, start: 0, cut: false, rows: T.rows.map((r) => ({ ...blank(), name: r[0], price: r[1], note: r[2] || '', code: r[3] || '', offer: !!r[4] })), sample: true }, view = 0;
  try { const old = JSON.parse(localStorage.getItem(KEY) || 'null'); if (old && old.sample && old.lang !== lang) { delete old.rows; delete old.money; delete old.lang; } if (old && (!old.rows || (Array.isArray(old.rows) && old.rows.length))) state = { ...state, ...old }; if (!SHEETS[state.sheet]) state.sheet = T.sheet; if (!MONEY[state.money]) state.money = T.money; } catch (e) { /* a private window: nothing is kept */ }
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* same */ } };
  const body = $('[data-rows]'), fields = ['name', 'price', 'note', 'code'];

  function rowHtml(r, i) {
    const input = (f, extra) => `<label class="lm-f lm-${f}"><span>${T.cols[f]}</span><input data-f="${f}" value="${esc(r[f])}" autocomplete="off" spellcheck="false" ${extra}></label>`;
    return `<div class="lm-row" data-i="${i}" role="group" aria-label="${T.row} ${i + 1}">${input('name', 'dir="auto"')}${input('price', 'inputmode="decimal" dir="ltr"')}${input('note', 'dir="auto"')}${input('code', 'inputmode="text" dir="ltr"')}<label class="lm-offer" title="${T.offerTitle}"><input type="checkbox" data-f="offer"${r.offer ? ' checked' : ''}><span>${T.offer}</span></label><button type="button" class="lm-del" data-del aria-label="${T.remove}">×</button><p class="lm-bad" role="status" hidden></p></div>`;
  }
  function drawRows() { if (!state.rows.length || Object.values(state.rows[state.rows.length - 1]).some((v) => v)) state.rows.push(blank()); body.innerHTML = state.rows.map(rowHtml).join(''); state.rows.forEach((r, i) => note(i)); }
  function note(i) { const el = body.children[i], c = read(state.rows[i].code), p = el.querySelector('.lm-bad'), bad = !c ? '' : c.error || (tooWide(c, SHEETS[state.sheet]) ? T.wideCode : ''); p.hidden = !bad; p.textContent = bad; el.querySelector('[data-f=code]').setAttribute('aria-invalid', bad ? 'true' : 'false'); }

  /* ---------- the sheet ---------- */
  const paper = $('[data-paper]'), wrap = $('[data-paper-wrap]'), full = () => state.rows.filter((r) => r.name.trim() || r.price.trim());
  const jobs = () => full().flatMap((r) => Array(state.copies).fill(r));
  function sheet(n, list, live) {
    const s = SHEETS[state.sheet], per = s.nx * s.ny, start = per > 1 ? state.start : 0, gx = s.gx || 0, x0 = (s.page[0] - s.nx * s.w - (s.nx - 1) * gx) / 2, y0 = (s.page[1] - s.ny * s.h) / 2;
    let out = '';
    for (let k = 0; k < per; k++) {
      const r = list[n * per + k - start], used = n === 0 && k < start, tag = live && per > 1 ? 'button' : 'div';
      if (!live && !r) continue;
      out += `<${tag} class="lb-cell${used ? ' used' : ''}${r ? '' : ' free'}${state.cut && !live ? ' cut' : ''}" ${tag === 'button' ? `type="button" data-k="${k}" tabindex="-1" aria-hidden="true"` : ''} style="left:${(x0 + (k % s.nx) * (s.w + gx)).toFixed(2)}mm;top:${(y0 + Math.floor(k / s.nx) * s.h).toFixed(2)}mm;width:${s.w}mm;height:${s.h}mm">${r ? label(r, s) : ''}</${tag}>`;
    }
    return out;
  }
  function draw() {
    const s = SHEETS[state.sheet], per = s.nx * s.ny, list = jobs(), start = per > 1 ? state.start : 0, pages = Math.max(1, Math.ceil((list.length + start) / per)); view = Math.min(view, pages - 1);
    paper.style.width = s.page[0] + 'mm'; paper.style.height = s.page[1] + 'mm'; paper.classList.toggle('roll', per === 1); paper.innerHTML = sheet(view, list, true); fit();
    $('[data-count]').textContent = (list.length === 1 ? T.one : T.many.replace('%n', list.length)) + ' ' + (per === 1 ? T.onRoll : pages === 1 ? T.onOne : T.onMany.replace('%n', pages));
    $('[data-print]').disabled = !list.length; $('[data-pages]').hidden = pages < 2; $('[data-page]').textContent = `${view + 1} / ${pages}`; $('[data-prev]').disabled = view === 0; $('[data-next]').disabled = view === pages - 1;
    $('[data-start-box]').hidden = per === 1; $('[data-start]').max = per; $('[data-start]').value = start + 1; $('[data-sample]').hidden = !state.sample;
  }
  function fit() { const w = paper.offsetWidth, h = paper.offsetHeight; if (!w) return; const k = Math.min(wrap.clientWidth / w, paper.classList.contains('roll') ? 1.9 : 9); paper.style.transform = `scale(${k})`; wrap.style.height = h * k + 'px'; }
  const change = (again) => { if (again) drawRows(); draw(); keep(); };

  /* ---------- reading a list: cells pasted from Excel, a CSV file, an export from Loyverse or Square ---------- */
  function cells(text) {
    // A comma inside a name is no separator: most lines need as many as the first one and a number of their own, or the first one has headings.
    const lines = text.split(/\r?\n/).filter((l) => l.trim()).slice(0, 30), first = lines[0] || '', headed = (c) => first.split(c).some((h) => HEAD.name.test(h.replace(/["\ufeff]/g, '').trim()));
    const most = (test) => lines.filter(test).length >= lines.length * .7, number = /(^|,)"?\s*[£€$]?\s*\d+(\.\d+)?\s*"?(,|$)/;
    const sep = ['\t', ';', ','].map((c) => { const n = first.split(c).length; return [n > 1 && (headed(c) || (most((l) => l.split(c).length >= n) && (c !== ',' || most((l) => number.test(l))))) ? n : 1, c]; }).sort((a, b) => b[0] - a[0])[0], rows = [[]]; let cell = '', quote = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (quote) { if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') quote = false; else cell += c; }
      else if (c === '"' && !cell) quote = true;
      else if (sep[0] > 1 && c === sep[1]) { rows[rows.length - 1].push(cell); cell = ''; }
      else if (c === '\n') { rows[rows.length - 1].push(cell.replace(/\r$/, '')); cell = ''; rows.push([]); }
      else cell += c;
    }
    rows[rows.length - 1].push(cell.replace(/\r$/, ''));
    return rows.map((r) => r.map((v) => v.replace(/\s*[\r\n]+\s*/g, ' ').trim())).filter((r) => r.some(Boolean));
  }
  const HEAD = {
    name: /^(item name|product name|name|nom|item|product|article|d[ée]signation|libell[ée]|produit|description|الاسم|المنتج|السلعة)$/i,
    price: /^(default price|retail price|selling price|sale price|price( \[.*\])?|price .*|prix.*|p\.?v\.?.*|السعر|الثمن|سعر البيع)$/i,
    code: /^(barcode|barcodes|gtin|ean( ?13)?|upc|code|code[- ]?barres?|الباركود)$/i,
    kilo: /^(sold by weight|vendu au poids)$/i, kind: /^(variation name|option 1 value)$/i,
  };
  function rowsFrom(table) {
    const head = table[0].map((h) => h.replace(/^\ufeff/, '').trim()), col = {};
    for (const k of Object.keys(HEAD)) { const i = head.findIndex((h, n) => HEAD[k].test(h) && !Object.values(col).includes(n)); if (i >= 0) col[k] = i; }
    let list = table;
    if (col.name !== undefined && (col.price !== undefined || col.code !== undefined)) list = table.slice(1);
    else {
      // No headings: the long digits are the barcode, a number is the price, the longest words are the name.
      const score = head.map((_, i) => { const v = table.slice(0, 40).map((r) => r[i] || ''), n = v.length; return { code: v.filter((x) => /^\d{8,14}$/.test(x)).length / n, price: v.filter((x) => amount(x) !== null && !/^\d{8,}$/.test(x)).length / n, name: v.reduce((t, x) => t + (/[^\d.,\s£€$]/.test(x) ? x.length : 0), 0) / n }; });
      const best = (k) => { let b = -1; score.forEach((x, i) => { if (!Object.values(col).includes(i) && x[k] > (b < 0 ? (k === 'name' ? 1 : .5) : score[b][k])) b = i; }); return b < 0 ? undefined : b; };
      for (const k of ['code', 'price', 'name']) { delete col[k]; } delete col.kilo; delete col.kind; for (const k of ['code', 'name', 'price']) { const b = best(k); if (b !== undefined) col[k] = b; }
      if (col.name === undefined) col.name = 0;
    }
    return list.map((r) => { const kind = r[col.kind] || ''; return { ...blank(), name: (r[col.name] || '') + (kind && !/^(regular|normal|default)$/i.test(kind) ? ' ' + kind : ''), price: r[col.price] || '', code: r[col.code] || '', note: /^(y|yes|true|oui|1)$/i.test(r[col.kilo] || '') ? T.perKilo : '' }; }).filter((r) => r.name);
  }
  /* An Excel file is a zip of XML: its first sheet, read here too. */
  async function excel(buf) {
    const v = new DataView(buf), b = new Uint8Array(buf), dec = new TextDecoder(), files = {}; let e = b.length - 22;
    while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--;
    if (e < 0) throw new Error('no zip');
    for (let n = v.getUint16(e + 10, true), p = v.getUint32(e + 16, true); n--;) { const len = v.getUint16(p + 28, true); files[dec.decode(b.subarray(p + 46, p + 46 + len))] = { packed: v.getUint16(p + 10, true), size: v.getUint32(p + 20, true), at: v.getUint32(p + 42, true) }; p += 46 + len + v.getUint16(p + 30, true) + v.getUint16(p + 32, true); }
    const xml = async (name) => { const f = files[name]; if (!f) return null; const from = f.at + 30 + v.getUint16(f.at + 26, true) + v.getUint16(f.at + 28, true), data = b.slice(from, from + f.size); return new DOMParser().parseFromString(await new Response(f.packed ? new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw')) : data).text(), 'application/xml'); };
    const all = (el, tag) => [...el.getElementsByTagNameNS('*', tag)], words = await xml('xl/sharedStrings.xml'), text = (el) => all(el, 't').filter((t) => t.parentNode.localName !== 'rPh').map((t) => t.textContent).join('');
    const strings = words ? all(words, 'si').map(text) : [], first = Object.keys(files).filter((f) => /^xl\/worksheets\/[^/]+\.xml$/.test(f)).sort((x, y) => x.length - y.length || (x < y ? -1 : 1))[0];
    const number = (t) => (isFinite(t) && t !== '' ? (Number.isInteger(+t) ? (+t).toFixed(0) : (+t).toFixed(MONEY[state.money][1])) : t);
    return all(await xml(first), 'row').map((r) => { const out = []; all(r, 'c').forEach((c) => { const ref = (c.getAttribute('r') || '').replace(/\d/g, ''), i = ref ? [...ref].reduce((t, ch) => t * 26 + ch.charCodeAt(0) - 64, 0) - 1 : out.length, kind = c.getAttribute('t'), val = all(c, 'v')[0]; out[i] = kind === 's' ? strings[+val.textContent] : kind === 'inlineStr' ? text(c) : !val ? '' : kind ? val.textContent : number(val.textContent); }); return Array.from(out, (x) => (x || '').trim()); }).filter((r) => r.some(Boolean));
  }
  function take(text) {
    const table = Array.isArray(text) ? text : cells(text); if (!table.length) return say(T.nothing, true);
    const rows = rowsFrom(table); if (!rows.length) return say(T.nothing, true);
    const max = 2000; state.rows = rows.slice(0, max); state.sample = false; view = 0; const n = Math.min(max, rows.length); change(true); say(T.read.replace('%n', n) + (rows.length > max ? ' ' + T.more.replace('%n', rows.length - max) : ''));
  }
  function say(text, bad) { const el = $('[data-say]'); el.textContent = text; el.classList.toggle('bad', !!bad); }

  /* ---------- hands on ---------- */
  body.addEventListener('input', (e) => { const el = e.target.closest('.lm-row'), f = e.target.dataset.f; if (!el || !f) return; const i = +el.dataset.i; state.rows[i][f] = f === 'offer' ? e.target.checked : e.target.value; state.sample = false; if (f === 'code') note(i); if (i === state.rows.length - 1 && e.target.value) { state.rows.push(blank()); body.insertAdjacentHTML('beforeend', rowHtml(blank(), state.rows.length - 1)); } change(); });
  body.addEventListener('click', (e) => { if (!e.target.closest('[data-del]')) return; const i = +e.target.closest('.lm-row').dataset.i; state.rows.splice(i, 1); state.sample = false; change(true); const next = body.children[Math.min(i, body.children.length - 1)]; if (next) next.querySelector('input').focus(); });
  body.addEventListener('paste', (e) => { const text = (e.clipboardData || window.clipboardData).getData('text'); if (!/\t|\n.*\S/.test(text)) return; e.preventDefault(); const rows = rowsFrom(cells(text)), i = +e.target.closest('.lm-row').dataset.i; if (!rows.length) return; if (state.sample) state.rows = rows; else state.rows.splice(i, 1, ...rows); state.sample = false; view = 0; change(true); say(T.read.replace('%n', rows.length)); });
  const file = $('[data-file]'), open = (f) => { if (!f) return; if (/\.(xls|ods|pdf)$/i.test(f.name)) return say(T.excel, true); f.arrayBuffer().then((b) => { if (/\.xls[xm]$/i.test(f.name)) return excel(b).then(take, () => say(T.excel, true)); let t = new TextDecoder('utf-8').decode(b); if (t.includes('\ufffd')) t = new TextDecoder('windows-1252').decode(b); take(t); }); };
  file.addEventListener('change', () => { open(file.files[0]); file.value = ''; });
  root.addEventListener('dragover', (e) => { e.preventDefault(); root.classList.add('drop'); }); root.addEventListener('dragleave', (e) => { if (!root.contains(e.relatedTarget)) root.classList.remove('drop'); });
  root.addEventListener('drop', (e) => { e.preventDefault(); root.classList.remove('drop'); const f = e.dataTransfer.files[0]; if (f) open(f); else { const t = e.dataTransfer.getData('text'); if (t) take(t); } });
  $('[data-clear]').addEventListener('click', () => { state.rows = []; state.sample = false; state.start = 0; view = 0; change(true); say(''); body.querySelector('input').focus(); });
  for (const f of ['money', 'sheet']) { const el = $(`[data-set=${f}]`); el.value = state[f]; el.addEventListener('change', () => { state[f] = el.value; if (f === 'sheet') { state.start = 0; view = 0; state.rows.forEach((r, i) => note(i)); } change(); }); }
  root.querySelectorAll('[name=lm-look]').forEach((el) => { el.checked = el.value === state.look; el.addEventListener('change', () => { state.look = el.value; change(); }); });
  const copies = $('[data-set=copies]'); copies.value = state.copies; copies.addEventListener('input', () => { state.copies = Math.min(99, Math.max(1, Math.round(+copies.value) || 1)); change(); });
  const cut = $('[data-set=cut]'); cut.checked = state.cut; cut.addEventListener('change', () => { state.cut = cut.checked; keep(); });
  $('[data-start]').addEventListener('input', (e) => { const s = SHEETS[state.sheet]; state.start = Math.min(s.nx * s.ny, Math.max(1, Math.round(+e.target.value) || 1)) - 1; view = 0; change(); });
  paper.addEventListener('click', (e) => { const c = e.target.closest('[data-k]'); if (!c || view) return; const k = +c.dataset.k; state.start = k === state.start ? 0 : k; change(); });
  $('[data-prev]').addEventListener('click', () => { view--; draw(); }); $('[data-next]').addEventListener('click', () => { view++; draw(); });

  /* ---------- on paper ---------- */
  let fresh = false;
  function build() {
    const s = SHEETS[state.sheet], per = s.nx * s.ny, list = jobs(), n = Math.ceil((list.length + (per > 1 ? state.start : 0)) / per); let box = document.getElementById('lb-print'); if (box) box.remove();
    box = document.createElement('div'); box.id = 'lb-print'; box.dir = 'ltr'; box.innerHTML = `<style>@page{size:${s.page[0]}mm ${s.page[1]}mm;margin:0}</style>` + Array.from({ length: n }, (_, i) => `<div class="lb-sheet" style="width:${s.page[0]}mm;height:${(s.page[1] - .2).toFixed(2)}mm">${sheet(i, list, false)}</div>`).join('');
    document.body.append(box); document.documentElement.classList.toggle('lb-printing', list.length > 0);
  }
  function print() { build(); fresh = true; document.fonts.ready.then(() => { document.dispatchEvent(new CustomEvent('tp:event', { detail: 'labels' })); window.print(); }); }
  window.addEventListener('beforeprint', () => { if (!fresh) build(); }); window.addEventListener('afterprint', () => { fresh = false; });
  $('[data-print]').addEventListener('click', print);

  drawRows(); draw(); new ResizeObserver(fit).observe(wrap); document.fonts.ready.then(fit);
  root.tpLabels = { read, take, build, get state() { return state; } };
})();
