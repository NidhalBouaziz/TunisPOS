/* Playable till: a small, honest demonstration of how TunisPOS rings up a sale.
   All money is kept in thousandths (integers) so 1,800 + 1,200 is always 3,000. French and Arabic pages count in dinars, English pages in euros,
   and <html data-money="..."> makes a page count otherwise: eur, gbp, lyd (Libyan dinar) or aed (UAE dirham).
   Nothing here needs the network after loading, so the till keeps selling when the visitor cuts the internet, and says so. */
(function () {
  'use strict';

  var section = document.getElementById('essayer') || document.getElementById('try');
  if (!section) return;

  var root = document.documentElement;
  var lang = root.lang === 'ar' || root.lang === 'en' ? root.lang : 'fr';
  // Libya and the Gulf: the money is written as the program writes it, "LYD 2.350" in English and "2.350 LYD" in Arabic.
  var ARAB = {
    lyd: { code: 'LYD', decimals: 3, notes: [1000, 5000, 10000, 20000] },
    aed: { code: 'AED', decimals: 2, notes: [5000, 10000, 20000, 50000, 100000, 200000, 500000] }
  }[root.dataset.money];
  var EUR = !ARAB && (lang === 'en' || root.dataset.money === 'eur'); // two decimals; the Arabic page for shops abroad counts in euros too
  var SIGN = root.dataset.money === 'gbp' ? '£' : '€';       // the page for the United Kingdom sells in pounds
  var TWO = ARAB ? ARAB.decimals === 2 : EUR;                 // the smallest coin is a hundredth
  var motionOK = !matchMedia('(prefers-reduced-motion: reduce)').matches;

  var T = {
    fr: {
      add: 'Ajouter', remove: 'Retirer un', plus: 'Ajouter un', items: 'articles', item: 'article',
      exact: 'Montant exact', scan: 'Scanner un article', perKg: '/kg', kg: 'kg',
      cash: 'Espèces', change: 'Rendu', total: 'TOTAL', ticket: 'Ticket n°', table: 'Table T5 · Serveur : Sami',
      counter: 'Comptoir', shop: { cafe: 'CAFÉ EL WAHA', restaurant: 'RESTAURANT DAR EL BEY', epicerie: 'ÉPICERIE YASMINE' },
      thanks: 'Merci de votre visite !', demo: 'Ticket de démonstration',
      added: 'ajouté. Total', printed: 'Ticket imprimé. Rendu', emptied: 'Commande vidée.',
      online: 'En ligne', offline: 'Hors ligne, la vente continue', nonet: 'Vendu sans internet',
      secs: function (n) { return n + (n > 1 ? ' secondes' : ' seconde'); },
      sold: function (t, off) { return 'Vente encaissée' + (t && ' en ' + t) + (off ? ', sans internet.' : '. Vous savez déjà vous servir de TunisPOS.'); },
      dare: 'Coupez internet et recommencez : ça marche encore.', dared: "Dans votre boutique, c'est pareil : une coupure n'arrête pas la vente."
    },
    ar: {
      add: 'إضافة', remove: 'حذف واحد من', plus: 'إضافة واحد من', items: 'منتجات', item: 'منتج',
      exact: 'المبلغ بالضبط', scan: 'مسح منتج', perKg: '/كغ', kg: 'كغ',
      cash: 'نقدًا', change: 'الباقي', total: 'المجموع', ticket: 'رقم التذكرة', table: 'الطاولة 5 · النادل: سامي',
      counter: 'الصندوق 1', shop: { cafe: 'مقهى الواحة', restaurant: 'مطعم دار الباي', epicerie: 'بقالة ياسمين' },
      thanks: '', demo: 'تذكرة تجريبية',
      added: 'أُضيف. المجموع', printed: 'طُبعت التذكرة. الباقي', emptied: 'أُفرغت الطلبية.',
      online: 'متصل', offline: 'بلا إنترنت، البيع مستمر', nonet: 'بيع بلا إنترنت',
      secs: function (n) { return n === 1 ? 'ثانية واحدة' : n === 2 ? 'ثانيتين' : n + (n <= 10 ? ' ثوانٍ' : ' ثانية'); },
      sold: function (t, off) { return 'تمّ البيع' + (t && ' في ' + t) + (off ? '، بلا إنترنت.' : '. أنت تعرف الآن كيف تقبض بـ TunisPOS.'); },
      dare: 'اقطع الإنترنت الآن وبِع مرة أخرى: ما زال يعمل.', dared: 'في محلّك أيضًا: انقطاع الإنترنت لا يوقف البيع.'
    },
    en: {
      add: 'Add', remove: 'Remove one', plus: 'Add one', items: 'items', item: 'item',
      exact: 'Exact amount', scan: 'Scan an item', perKg: '/kg', kg: 'kg',
      cash: 'Cash', change: 'Change', total: 'TOTAL', ticket: 'Receipt no.', table: 'Table 5 · Waiter: Sami',
      counter: 'Counter', shop: { cafe: 'SAMPLE CAFÉ', restaurant: 'SAMPLE RESTAURANT', epicerie: 'SAMPLE FOOD SHOP' },
      thanks: 'Thank you!', demo: 'Demonstration receipt',
      added: 'added. Total', printed: 'Receipt printed. Change', emptied: 'Sale cleared.',
      online: 'Online', offline: 'Offline, still selling', nonet: 'Sold without internet',
      secs: function (n) { return n + (n > 1 ? ' seconds' : ' second'); },
      sold: function (t, off) { return 'Sold' + (t && ' in ' + t) + (off ? ', without internet.' : '. You already know how to use TunisPOS.'); },
      dare: 'Now cut your internet and sell again. It still works.', dared: 'It is the same in your shop: an outage never stops a sale.'
    }
  }[lang];

  // Prices are examples. kg items add a weighed quantity in grams.
  var CATALOG = EUR ? {
    cafe: [
      { id: 'espresso', n: 'Espresso', a: 'إسبريسو', p: 2350, i: 'cup', c: '#6b3f1d' },
      { id: 'flat', n: 'Flat white', a: 'قهوة بالحليب', p: 2800, i: 'cup', c: '#6b3f1d' },
      { id: 'cappuccino', n: 'Cappuccino', a: 'كابتشينو', p: 3100, i: 'cup', c: '#6b3f1d' },
      { id: 'americano', n: 'Americano', a: 'أمريكانو', p: 2600, i: 'cup', c: '#6b3f1d' },
      { id: 'tea', n: 'Mint tea', a: 'شاي بالنعناع', p: 2200, i: 'glass', c: '#2f6b3a', f: '#cfe8c9' },
      { id: 'lemonade', n: 'Lemonade', a: 'ليمونادة', p: 3200, i: 'glass', c: '#8a6a00', f: '#fbe7a1' },
      { id: 'orange', n: 'Fresh orange juice', a: 'عصير برتقال', p: 3900, i: 'glass', c: '#a3480c', f: '#ffcf99' },
      { id: 'water', n: 'Water 0.5 L', a: 'ماء 0.5 لتر', p: 1500, i: 'bottle', c: '#2b5a8a' },
      { id: 'croissant', n: 'Croissant', a: 'كرواسون', p: 1300, i: 'croissant', c: '#8a5a12' }
    ],
    restaurant: [
      { id: 'soup', n: 'Chickpea soup', a: 'شوربة حمص', p: 5500, i: 'bowl', c: '#8a4a12', f: '#f6d7a8' },
      { id: 'brik', n: 'Egg brik', a: 'بريك بالبيض', p: 4900, i: 'plate', c: '#8a5a12', f: '#f4c26b' },
      { id: 'salad', n: 'Tunisian salad', a: 'سلطة تونسية', p: 6900, i: 'plate', c: '#2f6b3a', f: '#9fd08f' },
      { id: 'ojja', n: 'Ojja with merguez', a: 'عجة بالمرقاز', p: 11500, i: 'bowl', c: '#9a2b1d', f: '#f29a7c' },
      { id: 'couscous', n: 'Chicken couscous', a: 'كسكسي بالدجاج', p: 14500, i: 'plate', c: '#8a6a00', f: '#f1d58a' },
      { id: 'breaded', n: 'Breaded chicken', a: 'دجاج مقرمش', p: 13900, i: 'plate', c: '#8a5a12', f: '#e0a85a' },
      { id: 'sandwich', n: 'Tuna sandwich', a: 'ساندويتش تونة', p: 6500, i: 'sandwich', c: '#6b3f1d' },
      { id: 'lemonade', n: 'Lemonade', a: 'ليمونادة', p: 3200, i: 'glass', c: '#8a6a00', f: '#fbe7a1' },
      { id: 'water15', n: 'Water 1.5 L', a: 'ماء 1.5 لتر', p: 2900, i: 'bottle', c: '#2b5a8a' }
    ],
    epicerie: [
      { id: 'scan', scan: true, i: 'scan', c: '#102A43' },
      { id: 'pasta', n: 'Spaghetti 500 g', a: 'سباغيتي 500 غ', p: 1250, i: 'pack', c: '#8a6a00', f: '#fbe7a1' },
      { id: 'coffee', n: 'Coffee 250 g', a: 'قهوة 250 غ', p: 4200, i: 'pack', c: '#5a3417', f: '#c79a72' },
      { id: 'milk', n: 'Milk 1 L', a: 'حليب 1 لتر', p: 1350, i: 'carton', c: '#2b5a8a', f: '#dcebfa' },
      { id: 'sugar', n: 'Sugar 1 kg', a: 'سكر 1 كغ', p: 1600, i: 'pack', c: '#56606b', f: '#ffffff' },
      { id: 'oil', n: 'Olive oil 1 L', a: 'زيت زيتون 1 لتر', p: 9900, i: 'bottle', c: '#4c6b1e' },
      { id: 'harissa', n: 'Harissa 380 g', a: 'هريسة 380 غ', p: 2450, i: 'jar', c: '#9a1d1d', f: '#e2493b' },
      { id: 'apples', n: 'Apples', a: 'تفاح', p: 2400, kg: 1500, i: 'apple', c: '#7a1f17' }
    ]
  } : {
    cafe: [
      { id: 'express', n: 'Express', a: 'إكسبراس', p: 1800, i: 'cup', c: '#6b3f1d' },
      { id: 'capucin', n: 'Capucin', a: 'كابوسان', p: 2000, i: 'cup', c: '#6b3f1d' },
      { id: 'direct', n: 'Direct', a: 'ديراكت', p: 2200, i: 'cup', c: '#6b3f1d' },
      { id: 'creme', n: 'Café crème', a: 'قهوة كريمة', p: 2800, i: 'cup', c: '#6b3f1d' },
      { id: 'the', n: 'Thé à la menthe', a: 'تاي بالنعناع', p: 1200, i: 'glass', c: '#2f6b3a', f: '#cfe8c9' },
      { id: 'citron', n: 'Citronnade', a: 'سيتروناد', p: 3000, i: 'glass', c: '#8a6a00', f: '#fbe7a1' },
      { id: 'orange', n: "Jus d'orange pressé", a: 'عصير برتقال', p: 3500, i: 'glass', c: '#a3480c', f: '#ffcf99' },
      { id: 'eau', n: 'Eau minérale 0,5 L', a: 'ماء معدني 0,5 ل', p: 1000, i: 'bottle', c: '#2b5a8a' },
      { id: 'croissant', n: 'Croissant', a: 'كرواسون', p: 1300, i: 'croissant', c: '#8a5a12' }
    ],
    restaurant: [
      { id: 'lablabi', n: 'Lablabi', a: 'لبلابي', p: 3500, i: 'bowl', c: '#8a4a12', f: '#f6d7a8' },
      { id: 'brik', n: "Brik à l'œuf", a: 'بريك بالعظمة', p: 3500, i: 'plate', c: '#8a5a12', f: '#f4c26b' },
      { id: 'salade', n: 'Salade tunisienne', a: 'سلاطة تونسية', p: 6000, i: 'plate', c: '#2f6b3a', f: '#9fd08f' },
      { id: 'ojja', n: 'Ojja merguez', a: 'عجة بالمرقاز', p: 9000, i: 'bowl', c: '#9a2b1d', f: '#f29a7c' },
      { id: 'couscous', n: 'Couscous poulet', a: 'كسكسي بالدجاج', p: 12000, i: 'plate', c: '#8a6a00', f: '#f1d58a' },
      { id: 'escalope', n: 'Escalope panée', a: 'إسكالوب باني', p: 16000, i: 'plate', c: '#8a5a12', f: '#e0a85a' },
      { id: 'sandwich', n: 'Sandwich tunisien', a: 'كسكروت تونسي', p: 6000, i: 'sandwich', c: '#6b3f1d' },
      { id: 'citron', n: 'Citronnade', a: 'سيتروناد', p: 3000, i: 'glass', c: '#8a6a00', f: '#fbe7a1' },
      { id: 'eau15', n: 'Eau minérale 1,5 L', a: 'ماء معدني 1,5 ل', p: 1500, i: 'bottle', c: '#2b5a8a' }
    ],
    epicerie: [
      { id: 'scan', scan: true, i: 'scan', c: '#102A43' },
      { id: 'pates', n: 'Pâtes spaghetti 500 g', a: 'سباغيتي 500 غ', p: 1200, i: 'pack', c: '#8a6a00', f: '#fbe7a1' },
      { id: 'cafe', n: 'Café moulu 250 g', a: 'قهوة مرحية 250 غ', p: 6900, i: 'pack', c: '#5a3417', f: '#c79a72' },
      { id: 'lait', n: 'Lait demi-écrémé 1 L', a: 'حليب نصف دسم 1 ل', p: 1450, i: 'carton', c: '#2b5a8a', f: '#dcebfa' },
      { id: 'sucre', n: 'Sucre blanc 1 kg', a: 'سكر أبيض 1 كغ', p: 2300, i: 'pack', c: '#56606b', f: '#ffffff' },
      { id: 'huile', n: "Huile d'olive 1 L", a: 'زيت زيتونة 1 ل', p: 18500, i: 'bottle', c: '#4c6b1e' },
      { id: 'harissa', n: 'Harissa 380 g', a: 'هريسة 380 غ', p: 2100, i: 'jar', c: '#9a1d1d', f: '#e2493b' },
      { id: 'pommes', n: 'Pommes', a: 'تفاح', p: 2800, kg: 1500, i: 'apple', c: '#7a1f17' }
    ]
  };
  var SCANNABLE = EUR ? [
    { id: 'water', n: 'Water 1.5 L', a: 'ماء 1.5 لتر', p: 850, code: '2000000415000' },
    { id: 'biscuits', n: 'Biscuits 200 g', a: 'بسكويت 200 غ', p: 1750, code: '2000000420080' },
    { id: 'tomato', n: 'Tomato paste 400 g', a: 'معجون طماطم 400 غ', p: 1950, code: '2000000440026' }
  ] : [
    { id: 'eau15s', n: 'Eau minérale 1,5 L', a: 'ماء معدني 1,5 ل', p: 850, code: '6191513500515' },
    { id: 'biscuit', n: 'Biscuits 200 g', a: 'بسكويت 200 غ', p: 1350, code: '6194002011288' },
    { id: 'tomate', n: 'Double concentré de tomates 400 g', a: 'طماطم معجونة 400 غ', p: 2600, code: '6191500110031' }
  ];

  // Libya and the Gulf: their own goods and round sample prices, in thousandths like the others.
  if (ARAB) {
    var lyd = ARAB.code === 'LYD';
    var priced = function (list, prices) { return list.map(function (item, i) { var c = {}; for (var k in item) c[k] = item[k]; c.p = prices[i]; return c; }); };
    CATALOG = {
      cafe: priced(CATALOG.cafe, lyd ? [3000, 4000, 4500, 3500, 2000, 5000, 7000, 1000, 2500] : [9000, 14000, 15000, 12000, 6000, 12000, 16000, 2000, 7000]),
      restaurant: priced(CATALOG.restaurant, lyd ? [8000, 3500, 7000, 14000, 25000, 22000, 9000, 5000, 1500] : [14000, 9000, 18000, 24000, 38000, 32000, 16000, 12000, 3000]),
      epicerie: [
        { id: 'scan', scan: true, i: 'scan', c: '#102A43' },
        { id: 'rice', n: lyd ? 'Rice 1 kg' : 'Rice 5 kg', a: lyd ? 'أرز 1 كغ' : 'أرز 5 كغ', p: lyd ? 6000 : 28000, i: 'pack', c: '#56606b', f: '#ffffff' },
        { id: 'sugar', n: 'Sugar 1 kg', a: 'سكر 1 كغ', p: lyd ? 4500 : 4500, i: 'pack', c: '#8a6a00', f: '#fbe7a1' },
        { id: 'milk', n: 'Milk 1 L', a: 'حليب 1 لتر', p: lyd ? 5000 : 6000, i: 'carton', c: '#2b5a8a', f: '#dcebfa' },
        { id: 'oil', n: 'Cooking oil 1.5 L', a: 'زيت طبخ 1.5 لتر', p: lyd ? 12000 : 14000, i: 'bottle', c: '#8a6a00' },
        { id: 'tomato', n: 'Tomato paste 400 g', a: 'معجون طماطم 400 غ', p: lyd ? 3500 : 4000, i: 'jar', c: '#9a1d1d', f: '#e2493b' },
        { id: 'tea', n: 'Tea 250 g', a: 'شاي 250 غ', p: lyd ? 4000 : 9500, i: 'pack', c: '#2f6b3a', f: '#cfe8c9' },
        { id: 'almonds', n: 'Almonds', a: 'لوز', p: lyd ? 60000 : 48000, kg: 250, i: 'bowl', c: '#8a4a12', f: '#c79a72' }
      ]
    };
    SCANNABLE = priced(SCANNABLE, lyd ? [1500, 3000, 3500] : [2000, 5000, 4000]);
    if (lang === 'ar') T.shop = { cafe: 'مقهى للتجربة', restaurant: 'مطعم للتجربة', epicerie: 'بقالة للتجربة' };
    if (lang === 'ar' && lyd) T.shop.epicerie = 'محل تجريبي';
  }

  function label(item) { return (lang === 'ar' && item.a || item.n).replace(/(\d) (?=(?:g|kg|L|غ|كغ|ل|لتر)$)/, '$1\u00a0'); } // "250 g" stays on one line
  function num(m) {
    var neg = m < 0 ? '−' : ''; m = Math.abs(m);
    if (ARAB) return neg + (m / 1000).toFixed(ARAB.decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    if (EUR) return neg + (m / 1000).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return neg + String(Math.floor(m / 1000)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ',' + String(m % 1000).padStart(3, '0');
  }
  function money(m) { if (ARAB) return lang === 'ar' ? num(m) + ' ' + ARAB.code : num(m).replace(/^(−?)/, '$1' + ARAB.code + ' '); return EUR ? num(m).replace(/^(−?)/, '$1' + SIGN) : num(m) + ' TND'; }
  function price(m) { return EUR ? money(m) : num(m); }   // where the dinar column needs no currency
  function kgText(g) { return (g / 1000).toFixed(3).replace('.', EUR || ARAB ? '.' : ',') + ' ⁨' + T.kg + '⁩'; }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function icon(name, color, fill) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('aria-hidden', 'true');
    svg.style.color = color;
    if (fill) svg.style.setProperty('--fill', fill);
    var use = document.createElementNS(ns, 'use');
    use.setAttribute('href', '#i-' + name);
    svg.appendChild(use);
    return svg;
  }

  var grid = section.querySelector('.demo-products');
  var linesEl = section.querySelector('.demo-lines');
  var emptyEl = section.querySelector('.demo-empty');
  var totalEl = section.querySelector('.demo-total');
  var countEl = section.querySelector('.demo-count');
  var payBtn = section.querySelector('.demo-pay');
  var clearBtn = section.querySelector('.demo-clear');
  var panel = section.querySelector('.demo-paypanel');
  var cashBox = section.querySelector('.demo-cash');
  var ppAmount = section.querySelector('.demo-pp-amount');
  var changeEl = section.querySelector('.demo-change-amount');
  var confirmBtn = section.querySelector('.demo-confirm');
  var backBtn = section.querySelector('.demo-back');
  var receipt = section.querySelector('.demo-receipt');
  var idle = section.querySelector('.demo-idle');
  var after = section.querySelector('.demo-after');
  var newBtn = section.querySelector('.demo-new');
  var live = section.querySelector('.demo-live');
  var clock = section.querySelector('.demo-clock');
  var modeBtns = section.querySelectorAll('[data-mode]');

  var mode = 'cafe';
  var cart = [];          // { item, qty (units or grams) }
  var given = 0;
  var ticketNo = 1;
  var locked = false;     // after printing, until "Nouvelle vente"
  var startedAt = 0;      // first article of this sale

  function lineAmount(l) { var unit = TWO ? 10 : 1; return l.item.kg ? Math.round(l.item.p * l.qty / 1000 / unit) * unit : l.item.p * l.qty; }
  function total() { return cart.reduce(function (s, l) { return s + lineAmount(l); }, 0); }

  function tick() {
    var d = new Date();
    clock.textContent = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }
  tick(); setInterval(tick, 30000);

  var dare = el('p', 'demo-after-dare');
  after.querySelector('.demo-after-title').after(dare);
  if (lang === 'ar') receipt.classList.add('receipt-ar');

  var net = el('span', 'demo-net');
  clock.before(net);
  function network(e) {
    var off = navigator.onLine === false;
    net.classList.toggle('off', off);
    net.textContent = off ? T.offline : T.online;
    if (!e) return;
    bump(net);
    live.textContent = net.textContent;
    // pictures further down that were asked for during the cut
    if (!off) document.querySelectorAll('img').forEach(function (i) { if (i.complete && !i.naturalWidth && i.src) i.src = i.src; });
  }
  network();
  window.addEventListener('online', network);
  window.addEventListener('offline', network);

  function renderProducts() {
    grid.textContent = '';
    CATALOG[mode].forEach(function (item) {
      var b = el('button', 'demo-tile' + (item.scan ? ' demo-tile-scan' : ''));
      b.type = 'button';
      b.appendChild(icon(item.i, item.c, item.f));
      if (item.scan) {
        b.appendChild(el('b', null, T.scan));
        b.appendChild(el('em', null, 'EAN-13'));
        b.addEventListener('click', scanItem);
      } else {
        b.appendChild(el('b', null, label(item)));
        b.appendChild(el('em', null, money(item.p) + (item.kg ? T.perKg : '')));
        b.addEventListener('click', function () { add(item, b); });
      }
      grid.appendChild(b);
    });
  }

  function bump(node) {
    if (!motionOK || !node) return;
    node.classList.remove('bump'); void node.offsetWidth; node.classList.add('bump');
  }

  function add(item, tile) {
    if (locked) newSale();
    if (!cart.length) startedAt = Date.now();
    var line = cart.find(function (l) { return l.item.id === item.id; });
    var step = item.kg || 1;
    if (line) line.qty += step; else cart.push({ item: item, qty: step });
    renderCart(item.id);
    bump(tile);
    live.textContent = label(item) + ' ' + T.added + ' ' + money(total());
  }

  function scanItem(e) {
    var tile = e.currentTarget;
    var item = SCANNABLE[Math.floor(Math.random() * SCANNABLE.length)];
    if (motionOK) {
      grid.classList.remove('scanning'); void grid.offsetWidth; grid.classList.add('scanning');
      tile.querySelector('em').textContent = item.code;
      setTimeout(function () { add(item, tile); }, 380);
    } else {
      tile.querySelector('em').textContent = item.code;
      add(item, tile);
    }
  }

  function changeQty(id, dir) {
    var line = cart.find(function (l) { return l.item.id === id; });
    if (!line) return;
    line.qty += dir * (line.item.kg || 1);
    if (line.qty <= 0) cart = cart.filter(function (l) { return l !== line; });
    renderCart(dir > 0 ? id : null);
  }

  function renderCart(flashId) {
    linesEl.textContent = '';
    cart.forEach(function (l) {
      var li = el('li', 'demo-line' + (l.item.id === flashId ? ' flash' : ''));
      var name = el('div', 'demo-line-name');
      name.appendChild(el('span', null, label(l.item)));
      name.appendChild(el('small', null, l.item.kg ? kgText(l.qty) + ' × ' + price(l.item.p) : l.qty + ' × ' + price(l.item.p)));
      var q = el('div', 'demo-qty');
      var minus = el('button', null, '−'); minus.type = 'button';
      minus.setAttribute('aria-label', T.remove + ' ' + label(l.item));
      minus.addEventListener('click', function () { changeQty(l.item.id, -1); });
      var plus = el('button', null, '+'); plus.type = 'button';
      plus.setAttribute('aria-label', T.plus + ' ' + label(l.item));
      plus.addEventListener('click', function () { changeQty(l.item.id, 1); });
      q.appendChild(minus); q.appendChild(plus);
      li.appendChild(name);
      li.appendChild(q);
      li.appendChild(el('strong', 'demo-line-amt', price(lineAmount(l))));
      linesEl.appendChild(li);
    });
    var t = total();
    var units = cart.reduce(function (s, l) { return s + (l.item.kg ? 1 : l.qty); }, 0);
    totalEl.textContent = price(t);
    bump(totalEl);
    countEl.textContent = units + ' ' + (units > 1 ? T.items : T.item);
    emptyEl.hidden = cart.length > 0;
    payBtn.disabled = t === 0;
    clearBtn.disabled = cart.length === 0;
    linesEl.scrollTop = linesEl.scrollHeight;
  }

  function openPay() {
    var t = total();
    if (!t) return;
    given = 0;
    ppAmount.textContent = money(t);
    changeEl.textContent = '—';
    confirmBtn.disabled = true;
    cashBox.textContent = '';
    var options = [t];
    var notes = ARAB ? ARAB.notes : [5000, 10000, 20000, 50000, 100000];
    notes.forEach(function (n) { if (n > t && options.length < 4) options.push(n); });
    // Above the largest note: several of them.
    var top = notes[notes.length - 1];
    for (var sum = top * (Math.floor(t / top) + 1); ARAB && options.length < 4; sum += top) if (options.indexOf(sum) < 0) options.push(sum);
    options.forEach(function (amount, i) {
      var b = el('button', 'demo-cash-btn');
      b.type = 'button';
      b.setAttribute('aria-pressed', 'false');
      b.appendChild(el('span', null, i === 0 ? T.exact : ARAB ? (lang === 'ar' ? amount / 1000 + ' ' + ARAB.code : ARAB.code + ' ' + amount / 1000) : EUR ? SIGN + amount / 1000 : amount / 1000 + ' DT'));
      b.appendChild(el('small', null, price(amount)));
      b.addEventListener('click', function () {
        given = amount;
        cashBox.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        changeEl.textContent = money(given - t);
        bump(changeEl);
        confirmBtn.disabled = false;
      });
      cashBox.appendChild(b);
    });
    panel.hidden = false;
    cashBox.querySelector('button').focus();
  }

  function closePay() { panel.hidden = true; payBtn.focus(); }

  function row(left, right, cls) {
    var p = el('p', 'r-row' + (cls ? ' ' + cls : ''));
    p.appendChild(el('span', null, left));
    if (right != null) p.appendChild(el('span', null, right));
    return p;
  }

  function printTicket() {
    var t = total();
    var d = new Date();
    tick();
    receipt.textContent = '';
    receipt.appendChild(el('p', 'r-center r-strong', T.shop[mode]));
    receipt.appendChild(el('p', 'r-center', T.demo));
    receipt.appendChild(el('p', 'r-rule'));
    receipt.appendChild(row(T.ticket + ' ' + String(ticketNo).padStart(4, '0'), String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0')));
    receipt.appendChild(row(mode === 'epicerie' ? T.counter : T.table, null));
    receipt.appendChild(el('p', 'r-rule'));
    cart.forEach(function (l) {
      var qty = l.item.kg ? kgText(l.qty) : l.qty + ' ×';
      receipt.appendChild(row(qty + ' ' + label(l.item), price(lineAmount(l))));
    });
    receipt.appendChild(el('p', 'r-rule'));
    receipt.appendChild(row(T.total, money(t), 'r-total'));
    receipt.appendChild(row(T.cash, price(given)));
    receipt.appendChild(row(T.change, price(given - t)));
    receipt.appendChild(el('p', 'r-rule'));
    var off = navigator.onLine === false;
    if (off) receipt.appendChild(el('p', 'r-center r-strong', T.nonet));
    var thanks = el('p', 'r-center');
    var ar = el('span', 'r-ar', 'شكرا على زيارتكم'); ar.lang = 'ar';
    thanks.appendChild(ar);
    if (T.thanks) thanks.appendChild(document.createTextNode(' · ' + T.thanks));
    receipt.appendChild(thanks);

    receipt.hidden = false;
    idle.hidden = true;
    receipt.classList.remove('printing'); void receipt.offsetWidth;
    if (motionOK) receipt.classList.add('printing');
    var secs = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
    after.querySelector('.demo-after-title').textContent = T.sold(secs <= 90 ? T.secs(secs) : '', off);
    dare.textContent = off ? T.dared : T.dare;
    after.hidden = false;
    live.textContent = T.printed + ' ' + money(given - t);
    ticketNo += 1;
    locked = true;
    panel.hidden = true;
    after.querySelector('.btn').focus({ preventScroll: true });
  }

  function newSale() {
    cart = [];
    locked = false;
    renderCart();
    receipt.hidden = true;
    idle.hidden = false;
    after.hidden = true;
  }

  modeBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      if (mode === b.dataset.mode) return;
      mode = b.dataset.mode;
      modeBtns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      newSale();
      renderProducts();
    });
  });
  payBtn.addEventListener('click', openPay);
  backBtn.addEventListener('click', closePay);
  confirmBtn.addEventListener('click', printTicket);
  clearBtn.addEventListener('click', function () { newSale(); live.textContent = T.emptied; });
  newBtn.addEventListener('click', function () { newSale(); grid.querySelector('button').focus(); });
  panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') closePay(); });

  // A trade page opens the till on its own trade.
  var start = section.dataset.start;
  if (start && CATALOG[start]) {
    mode = start;
    modeBtns.forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.mode === start ? 'true' : 'false'); });
  }
  renderProducts();
  renderCart();
})();
