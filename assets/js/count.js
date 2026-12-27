/* The till-count sheet. Money is counted in the smallest unit (millime, fils, penny), in whole numbers only.
   Words and notes come from tools/count.mjs, styles from count.css. Nothing leaves the browser. */
(function () {
  const root = document.querySelector('[data-count]');
  if (!root) return;
  const T = JSON.parse(root.querySelector('[data-words]').textContent), lang = document.documentElement.lang, AR = lang === 'ar';
  const $ = (s) => root.querySelector(s), $$ = (s) => [...root.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const latin = (s) => s.replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 1632).replace(/[۰-۹]/g, (d) => d.charCodeAt(0) - 1776).replace(/٫/g, '.').replace(/٬/g, ',');
  const KEY = 'tp-count';
  let kept = {};
  try { kept = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { /* private window */ }
  const state = { cur: kept.cur, shop: kept.shop || '', cashier: kept.cashier || '', by: kept.by || {} };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private window */ } };

  /* ---------- currency ---------- */
  const ZONES = { 'Africa/Tunis': 'TND', 'Africa/Tripoli': 'LYD', 'Asia/Kuwait': 'KWD', 'Asia/Bahrain': 'BHD', 'Asia/Muscat': 'OMR', 'Asia/Dubai': 'AED', 'Asia/Qatar': 'QAR', 'Europe/London': 'GBP' };
  if (!T.data[state.cur]) {
    let zone = '';
    try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { /* old browser */ }
    // French is written for Tunisia: dinars first. The others follow the visitor's clock.
    state.cur = lang === 'fr' ? T.money : ZONES[zone] || (lang === 'en' && /^Europe\//.test(zone) ? 'EUR' : lang === 'en' && /^America\//.test(zone) ? 'USD' : T.money);
  }
  const dec = () => T.data[state.cur].dec, unit = () => 10 ** dec();
  const mine = () => state.by[state.cur] || (state.by[state.cur] = { n: {}, other: '', float: '', sales: '', out: '' });

  /* ---------- amounts ---------- */
  // "12,500" is twelve dinars and a half. In a two-decimal money, "1,250" is one thousand two hundred and fifty.
  function read(text) {
    let s = latin(String(text)).replace(/[\s\u00a0\u202f']/g, '');
    if (!s) return 0;
    if (dec() === 2 && /^\d{1,3}([.,]\d{3})+$/.test(s)) s = s.replace(/[.,]/g, '');
    const at = Math.max(s.lastIndexOf('.'), s.lastIndexOf(','));
    let whole = at < 0 ? s : s.slice(0, at);
    const part = at < 0 ? '' : s.slice(at + 1);
    if (/^\d{1,3}([.,]\d{3})+$/.test(whole)) whole = whole.replace(/[.,]/g, '');
    if (!/^\d{0,9}$/.test(whole) || !/^\d*$/.test(part) || part.length > dec() || !(whole + part)) return null;
    return Number(whole || 0) * unit() + Number(part.padEnd(dec(), '0') || 0);
  }
  const DOT = () => (lang === 'fr' || (state.cur === 'TND' && AR) ? ',' : '.'), GROUP = () => (DOT() === ',' ? '\u202f' : ',');
  function digits(v) {
    const whole = String(Math.floor(Math.abs(v) / unit())).replace(/\B(?=(\d{3})+(?!\d))/g, GROUP());
    return (v < 0 ? '-' : '') + whole + DOT() + String(Math.abs(v) % unit()).padStart(dec(), '0');
  }
  const SIGN = { GBP: '£', EUR: '€', USD: '$' };
  const money = (v) => {
    const sign = SIGN[state.cur] || state.cur;
    return lang === 'en' ? (SIGN[state.cur] ? sign + digits(v) : sign + ' ' + digits(v)) : digits(v) + ' ' + sign;
  };
  const bdi = (s) => `<bdi dir="ltr">${esc(s)}</bdi>`;
  // What is written on a note or coin: 20 dinars, 500 millimes.
  const face = (v) => (v >= unit() ? [v / unit(), T.major[state.cur]] : [v, T.minor[state.cur]]);

  /* ---------- the drawer ---------- */
  function row(v, kind, i) {
    const [n, u] = face(v), q = mine().n[kind + v] || '';
    return `<div class="ct-row" data-v="${v}" data-kind="${kind}" style="--hue:${kind === 'note' ? [38, 152, 205, 8, 268, 92, 330, 178][i % 8] : 0}">
      <label class="ct-${kind}${kind === 'coin' && v < unit() / 10 ? ' small' : ''}" for="ct-${kind}${v}"><b dir="ltr">${n}</b><small>${esc(u)}</small></label>
      <input id="ct-${kind}${v}" type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="off" maxlength="5" enterkeyhint="next" dir="ltr" data-step data-q="${kind}${v}" value="${esc(q)}" placeholder="0" aria-label="${esc(`${n} ${u}, ${T[kind]}, ${T.howMany}`)}">
      <output></output></div>`;
  }
  function draw() {
    const d = T.data[state.cur], m = mine();
    $('[data-notes]').innerHTML = d.notes.map((v, i) => row(v, 'note', i)).join('');
    $('[data-coins]').innerHTML = d.coins.map((v, i) => row(v, 'coin', i)).join('');
    $('[data-cur]').value = state.cur;
    ['other', 'float', 'sales', 'out'].forEach((k) => { const el = $(`[data-f="${k}"]`); el.value = m[k]; el.placeholder = digits(0); });
    sum();
  }
  function counted() {
    let total = 0;
    const lines = $$('.ct-row').map((el) => {
      const input = el.querySelector('input'), q = latin(input.value.trim()), ok = /^\d*$/.test(q), v = +el.dataset.v, n = ok ? Number(q || 0) : 0;
      input.setAttribute('aria-invalid', !ok);
      total += n * v;
      return { el, v, n, kind: el.dataset.kind };
    });
    return { lines, total };
  }
  function figures() {
    const { lines, total } = counted(), m = mine(), got = {};
    let bad = false;
    ['other', 'float', 'sales', 'out'].forEach((k) => {
      const v = read(m[k]);
      $(`[data-f="${k}"]`).setAttribute('aria-invalid', v === null);
      if (v === null) bad = true;
      got[k] = v || 0;
    });
    bad = bad || !!$('.ct-row [aria-invalid="true"]');
    const all = total + got.other, should = got.float + got.sales - got.out;
    return { lines, total: all, should, diff: all - should, known: m.sales.trim() !== '', bad, ...got };
  }
  const verdict = (f) => (f.diff === 0 ? T.exact : (f.diff > 0 ? T.over : T.under).replace('%v', money(Math.abs(f.diff))));
  function sum() {
    const f = figures();
    f.lines.forEach(({ el, v, n }) => { el.querySelector('output').innerHTML = n ? bdi(digits(n * v)) : ''; el.classList.toggle('on', n > 0); el.style.setProperty('--stack', Math.min(n, 4)); });
    $('[data-total]').innerHTML = bdi(money(f.total));
    const box = $('[data-verdict]');
    const kind = f.bad ? 'bad' : !f.known ? '' : f.diff === 0 ? 'exact' : f.diff > 0 ? 'over' : 'under';
    box.className = 'ct-verdict ' + kind;
    box.innerHTML = f.bad ? `<p>${esc(T.bad)}</p>` : !f.known ? `<p>${esc(T.start)}</p>`
      : `<b><bdi>${esc(verdict(f))}</bdi></b><p><bdi>${esc(T.expected.replace('%v', money(f.should)))}</bdi></p>`;
  }

  /* ---------- typing ---------- */
  root.addEventListener('input', (e) => {
    const el = e.target;
    if (el.dataset.q) mine().n[el.dataset.q] = el.value;
    else if (el.dataset.f === 'shop' || el.dataset.f === 'cashier') state[el.dataset.f] = el.value;
    else if (el.dataset.f && el.dataset.f !== 'date') mine()[el.dataset.f] = el.value;
    else return;
    save(); sum();
  });
  root.addEventListener('keydown', (e) => {
    const el = e.target;
    if (el.tagName !== 'INPUT' || el.type === 'date' || e.altKey || e.ctrlKey || e.metaKey) return;
    const by = e.key === 'Enter' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
    if (!by) return;
    e.preventDefault();
    const all = $$('input[data-step], input[data-money-in]:not([data-step]), input[data-f="shop"], input[data-f="cashier"]');
    const to = all[all.indexOf(el) + (e.key === 'Enter' && e.shiftKey ? -1 : by)];
    if (to) { to.focus(); to.select(); to.scrollIntoView({ block: 'nearest' }); }
  });
  root.addEventListener('focusin', (e) => { if (e.target.matches('input[inputmode]')) e.target.select(); });
  $('[data-cur]').addEventListener('change', (e) => { state.cur = e.target.value; save(); draw(); });
  $('[data-clear]').addEventListener('click', () => {
    if (figures().total && !window.confirm(T.cleared)) return;
    delete state.by[state.cur];
    today(); save(); draw();
  });
  const today = () => { const d = new Date(); $('[data-f="date"]').value = new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
  const day = () => $('[data-f="date"]').value.split('-').reverse().join('/');

  /* ---------- send ---------- */
  function message() {
    const f = figures(), canonical = document.querySelector('link[rel="canonical"]'), url = canonical ? canonical.href : location.href.split('#')[0];
    const line = (label, value) => `${label}${lang === 'fr' ? ' : ' : ': '}${value}`;
    return [state.shop ? `${T.title} · ${state.shop}` : T.title, line(T.date, day()), state.cashier && line(T.cashier, state.cashier),
      line(T.counted, money(f.total)), f.known && line(T.should, money(f.should)), f.known && verdict(f), url].filter(Boolean).join('\n');
  }
  $('[data-send]').addEventListener('click', () => {
    const text = message(), wa = () => window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener');
    if (navigator.share) navigator.share({ text }).catch((e) => { if (e.name !== 'AbortError') wa(); });
    else wa();
  });

  /* ---------- paper ---------- */
  const paper = document.createElement('div'), page = document.createElement('style');
  paper.id = 'ct-print';
  paper.dir = document.documentElement.dir || 'ltr';
  document.body.appendChild(paper);
  document.head.appendChild(page);
  function sheet(kind) {
    const f = figures(), empty = kind === 'empty', d = T.data[state.cur], blank = '<span class="ct-blank"></span>';
    const show = (v) => (empty ? blank : bdi(digits(v)));
    const lines = f.lines.map(({ v, n, kind: k }) => { const [num, u] = face(v); return `<tr><td>${bdi(num)} ${esc(u)} <small>${esc(T[k])}</small></td><td>${empty ? '' : n || ''}</td><td>${empty || !n ? '' : bdi(digits(n * v))}</td></tr>`; });
    // On the narrow ticket, only what is in the drawer is listed.
    const listed = kind === 'ticket' ? lines.filter((l, i) => f.lines[i].n) : lines;
    const sumRow = (label, v, cls = '') => `<tr class="${cls}"><th>${esc(label)}</th><td>${v}</td></tr>`;
    const head = (label, value) => `<p><span>${esc(label)}</span><b>${empty ? '' : esc(value)}</b></p>`;
    return `<div class="ct-paper ${kind === 'ticket' ? 'ticket' : 'page'}">
      <header><h1>${esc(T.title)}</h1><em dir="ltr">${state.cur}</em></header>
      <div class="ct-who">${head(T.shop, state.shop)}${head(T.date, day())}${head(T.cashier, state.cashier)}</div>
      <table class="ct-lines"><thead><tr><th>${esc(T.value)}</th><th>${esc(T.qty)}</th><th>${esc(T.amount)}</th></tr></thead><tbody>${listed.join('')}<tr><td colspan="2">${esc(T.other)}</td><td>${empty || !f.other ? '' : bdi(digits(f.other))}</td></tr></tbody></table>
      <table class="ct-sums"><tbody>
        ${sumRow(T.counted, empty ? blank : bdi(money(f.total)), 'big')}
        ${sumRow(T.float, empty || !f.known ? blank : show(f.float))}${sumRow(T.sales, empty || !f.known ? blank : show(f.sales))}${sumRow(T.out, empty || !f.known ? blank : show(f.out))}
        ${sumRow(T.should, empty || !f.known ? blank : bdi(money(f.should)))}
        ${sumRow(T.diff, empty || !f.known ? blank : `<bdi>${esc(verdict(f))}</bdi>`, 'big')}
      </tbody></table>
      <p class="ct-sign"><span>${esc(T.sign)}</span></p>
      <footer dir="ltr">tunispos.bouaziznidhal.me</footer></div>`;
  }
  function compose(kind) {
    paper.innerHTML = sheet(kind);
    if (kind === 'ticket') {
      paper.className = 'measure';
      const mm = Math.ceil(paper.firstElementChild.getBoundingClientRect().height * 25.4 / 96) + 6;
      paper.className = '';
      page.textContent = `@media print { @page { size: 80mm ${mm}mm; margin: 0; } }`;
    } else page.textContent = '@media print { @page { margin: 9mm; } }';
  }
  let ready = false;
  $$('[data-print]').forEach((b) => b.addEventListener('click', () => {
    compose(b.dataset.print);
    ready = true;
    document.documentElement.classList.add('ct-printing');
    window.print();
  }));
  // Ctrl+P prints the sheet too, not the web page.
  window.addEventListener('beforeprint', () => { if (!ready) { compose(figures().total ? 'page' : 'empty'); document.documentElement.classList.add('ct-printing'); } });
  window.addEventListener('afterprint', () => { ready = false; document.documentElement.classList.remove('ct-printing'); });

  if (window.IntersectionObserver) new IntersectionObserver(([e]) => document.body.classList.toggle('ct-counting', e.isIntersecting)).observe(root);
  today();
  $('[data-f="shop"]').value = state.shop;
  $('[data-f="cashier"]').value = state.cashier;
  draw();
})();
