/* The scale label reader. It takes the barcode of a shop scale apart: start, product number, price check digit, weight or price, last digit.
   Words come from tools/scale.mjs, styles from scale.css. Nothing leaves the browser. */
(function () {
  const root = document.querySelector('[data-scale]');
  if (!root) return;
  const T = JSON.parse(root.querySelector('[data-words]').textContent), lang = document.documentElement.lang, AR = lang === 'ar';
  const $ = (s) => document.querySelector(s), esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fill = (text, ...v) => text.replace(/%(\w)/g, (m, k) => (v[0][k] === undefined ? m : v[0][k]));
  const ltr = (s) => `<bdi dir="ltr">${esc(s)}</bdi>`, amount = (s) => `<bdi dir="${AR ? 'rtl' : 'ltr'}">${esc(s)}</bdi>`; // in Arabic the number comes first, from the right

  /* ---------- digits ---------- */
  const last = (twelve) => (10 - [...twelve].reduce((t, d, i) => t + d * (i % 2 ? 3 : 1), 0) % 10) % 10;
  // The check digit of a price (GS1): every digit goes through one of four tables, by its place. 2875 gives 9, 14685 gives 6.
  const BY = { two: '0246891357', three: '0369258147', plus: '0516273849', minus: '0594837261' };
  const priceDigit = (p) => {
    const sum = (places) => places.reduce((t, k, i) => t + +BY[k][p[i]], 0);
    return p.length === 4 ? (3 * sum(['two', 'two', 'three', 'minus'])) % 10 : BY.minus.indexOf(String((10 - sum(['plus', 'two', 'minus', 'plus', 'two']) % 10) % 10));
  };
  // How the twelve digits before the last one are shared: start, product number, check digit of the price, weight or price.
  const CUTS = { a: [2, 5, 0, 5], b: [2, 4, 1, 5], c: [2, 5, 1, 4], d: [1, 6, 0, 5] };
  const split = (code, cut) => { let at = 0; const [start, plu, check, value] = CUTS[cut].map((n) => code.slice(at, at += n)); return { start, plu, check, value, last: code[12] }; };
  const number = (plu) => plu.replace(/^0+(?=\d)/, '');
  function guess(code, twelve) {
    const b = split(code, 'b'), c = split(code, 'c'), four = +c.check === priceDigit(c.value) && (twelve || +c.check > 1);
    if (twelve && four) return ['c', 'price'];
    if (code[0] === '0' && +b.check === priceDigit(b.value)) return ['b', 'price'];
    return four ? ['c', 'price'] : ['a', 'weight'];
  }

  /* ---------- money and weight ---------- */
  const MONEY = { GBP: ['£', 2, 1], EUR: ['€', 2, 1], USD: ['$', 2, 1], TND: ['DT', 3], MAD: ['MAD', 2], DZD: ['DZD', 2], EGP: ['EGP', 2], SAR: ['SAR', 2], AED: ['AED', 2] };
  const mark = (s) => (lang === 'en' ? s : s.replace('.', ','));
  const money = (raw) => { const [sign, dec, front] = MONEY[state.money], n = mark((raw / 10 ** dec).toFixed(dec)); return front && lang === 'en' ? sign + n : n + ' ' + sign; };
  const kilos = (raw) => mark((raw / 1000).toFixed(3)) + ' ' + T.kg;
  const show = (raw, kind) => (kind === 'weight' ? kilos(raw) : money(raw));

  /* ---------- the bars ---------- */
  const L = ['0001101', '0011001', '0010011', '0111101', '0100011', '0110001', '0101111', '0111011', '0110111', '0001011'], SIDE = ['LLLLLL', 'LLGLGG', 'LLGGLG', 'LLGGGL', 'LGLLGG', 'LGGLLG', 'LGGGLL', 'LGLGLG', 'LGLGGL', 'LGGLGL'];
  const R = (n) => L[n].replace(/./g, (b) => 1 - b), G = (n) => [...R(n)].reverse().join('');
  const bitsOf = (c) => '101' + [...c.slice(1, 7)].map((n, i) => (SIDE[c[0]][i] === 'L' ? L[n] : G(n))).join('') + '01010' + [...c.slice(7)].map(R).join('') + '101';
  const left = (i) => (i === 0 ? -11 : i <= 6 ? 3 + (i - 1) * 7 : i === 7 ? 45 : 50 + (i - 7) * 7), mid = (i) => (i === 0 ? -6.5 : (i <= 6 ? 3 + (i - 1) * 7 : 50 + (i - 7) * 7) + 3.5);
  // The bars between two places of the code, one long line for each guard bar.
  function rects(code, a, z, top, high, guard) {
    const bits = bitsOf(code); let out = '';
    for (let x = Math.max(a, 0); x < Math.min(z, 95);) { let w = 0; while (x + w < z && bits[x + w] === '1') w++; if (w) out += `<rect x="${x}" y="${top}" width="${w}" height="${high + (x < 3 || x > 91 || (x > 44 && x < 50) ? guard : 0)}"/>`; x += w || 1; }
    return out;
  }
  // A whole barcode with its digits, for paper.
  const whole = (code, high) => `<svg viewBox="-11 0 113 ${high + 13}" shape-rendering="crispEdges" focusable="false" aria-hidden="true"><g>${rects(code, -11, 102, 0, high, 5)}</g>${[...code].map((d, i) => `<text x="${mid(i)}" y="${high + 9.4}">${d}</text>`).join('')}</svg>`;
  // One piece of it: the bars stretch to the height of the strip, the digits keep the size of the screen.
  function piece(code, from, to) {
    const a = left(from), wide = (to === 12 ? 102 : left(to + 1)) - a;
    return `<svg viewBox="${a} 0 ${wide} 100" preserveAspectRatio="none" focusable="false" aria-hidden="true">${rects(code, a, a + wide, 0, 88, 12)}</svg><span class="sl-row">${[...code].slice(from, to + 1).map((d, i) => `<span style="left:${(((mid(from + i) - a) / wide) * 100).toFixed(2)}%">${d}</span>`).join('')}</span>`;
  }

  /* ---------- reading ---------- */
  const strip = $('[data-cut]'), input = $('[data-digits]'), say = $('[data-say]');
  let state = { code: '', cut: 'a', kind: 'weight', money: T.money };
  try { const m = localStorage.getItem('tp-scale-money'); if (MONEY[m]) state.money = m; } catch (e) { /* a private window */ }

  // Returns the problem, or nothing when the label could be read.
  function read(text) {
    const typed = text.replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 1632).replace(/[۰-۹]/g, (d) => d.charCodeAt(0) - 1776).replace(/\D/g, '');
    if (!typed) return T.empty;
    if (typed.length < 12 || typed.length > 13) return fill(T.short, { n: typed.length });
    const code = typed.length === 12 ? '0' + typed : typed, good = last(code.slice(0, 12)), own = /^(2|02)/.test(code);
    if (typed.length === 12 && good !== +code[12]) return typed[0] === '2' ? fill(T.missing, { s: last(typed) }) : fill(T.wrong, { s: good });
    if (good !== +code[12]) return fill(T.wrong, { s: good });
    if (!own) return T.other;
    const [cut, kind] = guess(code, typed.length === 12);
    state = { ...state, code, cut, kind };
    return '';
  }

  function pieces() {
    const [s, p, v] = CUTS[state.cut], ends = [s, s + p, s + p + v, 12, 13].filter((e, i, all) => e !== all[i - 1]), names = ['start', 'plu', ...(v ? ['check'] : []), 'value', 'last'];
    let from = 0; const list = ends.map((e, i) => { const one = { from, to: e - 1, name: names[i] }; from = e; return one; }), centre = (list.length - 1) / 2;
    strip.innerHTML = list.map((o, i) => { const wide = (o.to === 12 ? 102 : left(o.to + 1)) - left(o.from); return `<div class="sl-piece is-${o.name}" data-part="${o.name}" style="--m:${wide};--k:${centre - i}"><span class="sl-paper">${piece(state.code, o.from, o.to)}</span><span class="sl-cap">${o.name === 'value' ? T[state.kind] : T.caps[o.name]}</span></div>`; }).join('') + '<i class="sl-laser"></i>';
  }

  function chips(box, list) { box.innerHTML = list.map((c) => `<button type="button" class="sl-chip" aria-pressed="${c.on}" data-pick="${c.pick}">${c.html}</button>`).join(''); }

  function tills(s) {
    const n = number(s.plu), v = { p: ltr(s.plu), n: ltr(n), s: ltr(s.start) }, five = state.cut === 'a';
    const set = [[T.set.start, s.start], [T.set.type, T[state.kind]], [T.set.plu, s.plu.length], [T.set.value, s.value.length], [T.set.check, s.check ? T.yes : T.no]];
    const square = !five ? [0, T.square.cut] : state.kind === 'weight' ? [0, T.square.weight] : [1, T.square.yes];
    const loyverse = !five ? [0, T.loyverse.cut] : state.kind === 'price' ? [0, T.loyverse.price] : !/^(20|02)$/.test(s.start) ? [0, T.loyverse.start] : [1, T.loyverse.yes];
    const row = (name, ok, text, more = '') => `<li class="${ok ? 'yes' : 'no'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ok ? 'M5 12.5l4.6 4.6L19.5 7' : 'M6.5 6.5l11 11M17.5 6.5l-11 11'}"/></svg><div><h3>${name}</h3><p>${fill(text, v)}</p>${more}</div></li>`;
    $('[data-tills]').innerHTML = row('TunisPOS', 1, T.tunispos.yes, `<table>${set.map(([k, x]) => `<tr><th scope="row">${k}</th><td>${/^\d+$/.test(x) ? ltr(x) : x}</td></tr>`).join('')}</table><p>${fill(T.tunispos.then, v)}</p>`) + row('Square', ...square) + row('Loyverse', ...loyverse);
  }

  function draw() {
    const s = split(state.code, state.cut), n = number(s.plu), value = show(+s.value, state.kind), five = state.code.slice(7, 12), four = state.code.slice(8, 12);
    pieces();
    $('[data-answer]').innerHTML = fill(T.answer, { p: `<b>${ltr(n)}</b>`, v: `<b>${amount(value)}</b>` });
    $('[data-meaning]').textContent = state.kind === 'weight' ? T.isWeight : T.isPrice;
    const long = state.cut !== 'c';
    // A price of four digits behind a check digit of 0 looks the same as one of five digits: it is offered once.
    chips($('[data-values]'), [{ pick: 'weight', on: long && state.kind === 'weight', html: amount(kilos(+five)) }, (long || +five[0]) && { pick: 'price', on: long && state.kind === 'price', html: amount(money(+five)) }, (!long || +five[0]) && { pick: 'c', on: !long, html: amount(money(+four)) }].filter(Boolean));
    const plus = long ? ['b', 'a', 'd'].filter((k) => k !== 'd' || (state.code[0] === '2' && state.code[1] !== '0') || state.cut === 'd') : ['c'];
    chips($('[data-numbers]'), plus.map((k) => ({ pick: k, on: k === state.cut, html: ltr(number(split(state.code, k).plu)) })));
    const fits = s.check && +s.check === priceDigit(s.value), about = { v: amount(value), r: ltr(s.value), s: s.check ? ltr(priceDigit(s.value)) : '' };
    const parts = [['start', s.start, T.caps.start, T.parts.start], ['plu', s.plu, T.caps.plu, T.parts.plu], s.check && ['check', s.check, T.parts.checkName, fits ? T.parts.check : T.parts.checkOdd], ['value', s.value, T[state.kind], state.kind === 'weight' ? T.parts.weight : T.parts.price], ['last', s.last, T.caps.last, T.parts.last]].filter(Boolean);
    $('[data-parts]').innerHTML = parts.map(([k, d, name, text]) => `<div data-part="${k}"><dt><span dir="ltr">${d}</span>${name}</dt><dd>${fill(text, about)}</dd></div>`).join('');
    tills(s); test();
  }

  let timer = 0, seen = '';
  function sweep() { strip.classList.remove('sl-open', 'sl-scan'); void strip.offsetWidth; strip.classList.add('sl-scan'); clearTimeout(timer); timer = setTimeout(() => strip.classList.add('sl-open'), 460); }
  function take(text, quiet) {
    const before = state.code, bad = read(text); seen = bad ? '' : text;
    say.textContent = bad; say.classList.toggle('bad', !!bad); input.setAttribute('aria-invalid', String(!!bad && !quiet && bad !== T.empty));
    root.classList.toggle('sl-stale', !!bad);
    if (bad) return false;
    draw();
    if (before !== state.code) sweep();
    return true;
  }

  /* ---------- a label to try at the till ---------- */
  const tn = $('[data-test-number]'), ta = $('[data-test-amount]'), paper = $('[data-test]'), oops = $('[data-test-say]');
  function test() {
    const [, plu, check, value] = CUTS[state.cut], start = split(state.code, state.cut).start, dec = state.kind === 'weight' ? 3 : MONEY[state.money][1];
    $('[data-test-label]').textContent = state.kind === 'weight' ? T.testWeight : fill(T.testPrice, { s: MONEY[state.money][0] });
    const n = tn.value.replace(/\D/g, ''), a = parseFloat(ta.value.replace(/\s/g, '').replace(',', '.')), raw = Math.round(a * 10 ** dec);
    const bad = !n || n.length > plu ? fill(T.testNumber, { n: plu }) : !(raw > 0) || String(raw).length > value ? fill(T.testAmount, { v: '\u2068' + show(10 ** value - 1, state.kind) + '\u2069' }) : '';
    oops.textContent = bad; paper.classList.toggle('off', !!bad); $('[data-test-print]').disabled = !!bad;
    if (bad) return;
    const v = String(raw).padStart(value, '0'), twelve = start + n.padStart(plu, '0') + (check ? priceDigit(v) : '') + v, code = twelve + last(twelve);
    paper.innerHTML = `<span class="sl-t1"><span>${T.caps.plu} ${ltr(number(n))}</span><b>${amount(show(raw, state.kind))}</b></span><span class="sl-t2" dir="ltr">${whole(code, 30)}</span>`;
    paper.dataset.code = code;
  }

  /* ---------- hands ---------- */
  input.addEventListener('input', () => take(input.value, true));
  // Leaving the box must not read the same digits again: the choices made since would be lost, and so would the tap that left it.
  const done = () => { if (input.value !== seen) take(input.value); };
  input.addEventListener('change', done);
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); done(); input.select(); } }); // a scanner ends with Enter: the next label replaces this one
  root.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.try) { input.value = b.dataset.try; take(input.value); if (b.dataset.kind) { state.kind = b.dataset.kind; draw(); } return; }
    if (!b.dataset.pick) return;
    const k = b.dataset.pick, box = b.parentElement, long = guess(state.code, false);
    if (k === 'weight' || k === 'price') state = { ...state, kind: k, cut: state.cut === 'c' ? (long[0] === 'c' ? 'a' : long[0]) : state.cut }; else state = { ...state, cut: k, kind: k === 'c' ? 'price' : state.kind };
    const place = [...box.children].indexOf(b); draw(); (box.children[place] || box.children[0]).focus();
  });
  const light = (e, on) => { const p = e.target.closest('[data-part]'); if (p) root.querySelectorAll(`[data-part="${p.dataset.part}"]`).forEach((x) => x.classList.toggle('lit', on)); };
  root.addEventListener('pointerover', (e) => light(e, true)); root.addEventListener('pointerout', (e) => light(e, false));
  const cur = $('[data-money]'); cur.value = state.money;
  cur.addEventListener('change', () => { state.money = cur.value; try { localStorage.setItem('tp-scale-money', cur.value); } catch (e) { /* same */ } draw(); });
  [tn, ta].forEach((el) => el.addEventListener('input', test));
  $('[data-test-print]').addEventListener('click', () => {
    let page = $('#sl-print'); if (!page) { page = document.createElement('div'); page.id = 'sl-print'; document.body.append(page); }
    page.innerHTML = `<div class="sl-label">${paper.innerHTML}</div>`; document.documentElement.classList.add('sl-printing'); document.fonts.ready.then(() => window.print());
  });
  addEventListener('afterprint', () => document.documentElement.classList.remove('sl-printing'));
  take(input.value, true);
  root.tpScale = { state: () => state, priceDigit, last, split: () => split(state.code, state.cut) };
})();
