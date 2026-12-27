/* TunisPOS site behaviour.
   Each language is its own static page (/ in English, /fr/ and /ar/), built by tools/build.mjs,
   so search engines index both. This script only adds behaviour. */
(function () {
  'use strict';

  // ---- Contact (edit here) ----
  var CONTACT = {
    phone: '21646298360',            // WhatsApp, international format without "+"
    phoneDisplay: '+216 46 298 360',
    mailUser: 'contact',
    mailDomain: 'bouaziznidhal.me'
  };
  var email = CONTACT.mailUser + '@' + CONTACT.mailDomain;

  var WA_MSG = {
    fr: {
      demo: 'Bonjour, je souhaite une démo de TunisPOS.',
      epicerie: 'Bonjour, je suis intéressé par TunisPOS Épicerie (490 DT).',
      cafe: 'Bonjour, je suis intéressé par TunisPOS Café (590 DT).',
      restaurant: 'Bonjour, je suis intéressé par TunisPOS Restaurant (790 DT).',
      pack: 'Bonjour, je voudrais un devis pour du matériel de caisse (écran tactile, imprimante, tiroir-caisse, douchette). Mon activité : ',
      tried: "Bonjour, j'ai essayé la caisse sur votre site. Je voudrais une vraie démo de TunisPOS.",
      mailSubject: 'TunisPOS : demande de démo'
    },
    ar: {
      demo: 'مرحبًا، أرغب في عرض تجريبي لبرنامج TunisPOS.',
      epicerie: 'مرحبًا، أنا مهتم ببرنامج TunisPOS بقالة (490 دينارًا).',
      cafe: 'مرحبًا، أنا مهتم ببرنامج TunisPOS مقهى (590 دينارًا).',
      restaurant: 'مرحبًا، أنا مهتم ببرنامج TunisPOS مطعم (790 دينارًا).',
      pack: 'مرحبًا، أريد عرض سعر لمعدات الصندوق (شاشة لمس، طابعة، درج نقود، قارئ باركود). نشاطي: ',
      tried: 'مرحبًا، جرّبت الصندوق على موقعكم. أريد عرضًا تجريبيًا حقيقيًا لبرنامج TunisPOS.',
      mailSubject: 'TunisPOS: طلب عرض تجريبي'
    },
    en: {
      demo: 'Hello, I would like a demo of TunisPOS. My country and business: ',
      tried: 'Hello, I tried the till on your website and I would like a live demo of TunisPOS. My country and business: ',
      epicerie: 'Hello, I am interested in TunisPOS Shop (€590). My country: ',
      paid: 'Hello, I have just paid for TunisPOS. My business and country: ',
      cafe: 'Hello, I am interested in TunisPOS Café (€690). My country: ',
      restaurant: 'Hello, I am interested in TunisPOS Restaurant (€790). My country: ',
      pay: 'Hello, bank transfer is not convenient for me. Can we discuss another way to pay for TunisPOS? My country: ',
      mailSubject: 'TunisPOS demo',
      paySubject: 'TunisPOS order: another way to pay'
    }
  };

  var root = document.documentElement;
  var lang = root.lang === 'ar' || root.lang === 'en' ? root.lang : 'fr';
  // The Arabic pages for shops abroad (they say which money their till counts in) talk in euros.
  if (lang === 'ar' && root.dataset.money) WA_MSG.ar = {
    demo: 'مرحبًا، أريد عرضًا مباشرًا لبرنامج الكاشير TunisPOS. بلدي ونشاطي: ',
    tried: 'مرحبًا، جرّبت الكاشير على موقعكم وأريد عرضًا مباشرًا لبرنامج TunisPOS. بلدي ونشاطي: ',
    epicerie: 'مرحبًا، يهمّني TunisPOS للمتجر (590 يورو). بلدي: ',
    cafe: 'مرحبًا، يهمّني TunisPOS للمقهى (690 يورو). بلدي: ',
    restaurant: 'مرحبًا، يهمّني TunisPOS للمطعم (790 يورو). بلدي: ',
    pay: 'مرحبًا، التحويل البنكي لا يناسبني. هل توجد طريقة أخرى لدفع ثمن TunisPOS؟ بلدي: ',
    mailSubject: 'TunisPOS: طلب عرض مباشر',
    paySubject: 'TunisPOS: طريقة دفع أخرى'
  };

  // Old links used ?lang=ar on the French page: send them to the Arabic page.
  if (lang === 'fr' && new URLSearchParams(location.search).get('lang') === 'ar') {
    var alt = document.querySelector('link[rel="alternate"][hreflang="ar"]');
    if (alt) { location.replace(alt.href); return; }
  }

  function waHref(kind) {
    var msg = WA_MSG[lang][kind] || WA_MSG[lang].demo;
    return 'https://wa.me/' + CONTACT.phone + '?text=' + encodeURIComponent(msg);
  }
  document.querySelectorAll('[data-wa]').forEach(function (a) { a.href = waHref(a.dataset.wa); });
  document.querySelectorAll('[data-mail]').forEach(function (a) {
    var subject = (a.dataset.mail === 'pay' && WA_MSG[lang].paySubject) || WA_MSG[lang].mailSubject;
    a.href = 'mailto:' + email + '?subject=' + encodeURIComponent(subject);
  });
  // The order form (order.js) sends to the same places.
  window.TunisPOSContact = { email: email, phone: CONTACT.phone, phoneDisplay: CONTACT.phoneDisplay };
  document.querySelectorAll('[data-mail-text]').forEach(function (s) { s.textContent = email; });
  document.querySelectorAll('[data-phone-text]').forEach(function (s) { s.textContent = CONTACT.phoneDisplay; });

  // ---- Hardware scene: the terminal shows the chosen trade's real screen ----
  var scene = document.querySelector('.hw-scene');
  var hwButtons = Array.prototype.slice.call(document.querySelectorAll('[data-hw]'));
  function setScene(name) {
    if (!scene || scene.dataset.scene === name) return;
    scene.dataset.scene = name;
    scene.querySelectorAll('[data-screen]').forEach(function (img) { img.classList.toggle('on', img.dataset.screen === name); });
    hwButtons.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.hw === name ? 'true' : 'false'); });
    scene.classList.remove('printing');
    void scene.offsetWidth; // restart the ticket animation
    scene.classList.add('printing');
  }
  hwButtons.forEach(function (b) { b.addEventListener('click', function () { setScene(b.dataset.hw); }); });

  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  function selectTab(name, focus) {
    setScene(name);
    tabs.forEach(function (t) {
      var on = t.dataset.tab === name;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      if (on && focus) t.focus();
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { selectTab(t.dataset.tab); });
    t.addEventListener('keydown', function (e) {
      var rtl = root.dir === 'rtl';
      var step = 0;
      if (e.key === 'ArrowRight') step = rtl ? -1 : 1;
      if (e.key === 'ArrowLeft') step = rtl ? 1 : -1;
      if (e.key === 'Home') { e.preventDefault(); selectTab(tabs[0].dataset.tab, true); return; }
      if (e.key === 'End') { e.preventDefault(); selectTab(tabs[tabs.length - 1].dataset.tab, true); return; }
      if (!step) return;
      e.preventDefault();
      selectTab(tabs[(i + step + tabs.length) % tabs.length].dataset.tab, true);
    });
  });
  document.querySelectorAll('[data-tab-link]').forEach(function (a) {
    a.addEventListener('click', function () { selectTab(a.dataset.tabLink); });
  });

  // ---- Mobile nav ----
  var nav = document.querySelector('.nav');
  var toggle = document.querySelector('.nav-toggle');
  function setNav(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (toggle) { // the privacy and terms pages have no menu
    toggle.addEventListener('click', function () { setNav(!nav.classList.contains('open')); });
    document.querySelectorAll('.nav-links a').forEach(function (a) { a.addEventListener('click', function () { setNav(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { setNav(false); toggle.focus(); } });
  }

  // ---- Gallery ----
  var shots = document.querySelector('.shots');
  document.querySelectorAll('[data-scroll]').forEach(function (b) {
    b.addEventListener('click', function () {
      var first = shots.querySelector('.shot');
      var w = first ? first.getBoundingClientRect().width + 24 : 600;
      var dir = Number(b.dataset.scroll) * (root.dir === 'rtl' ? -1 : 1);
      shots.scrollBy({ left: dir * w, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
  });

  var box = document.querySelector('.lightbox');
  if (box && typeof box.showModal === 'function') {
    var boxImg = box.querySelector('img');
    document.querySelectorAll('.shot-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        var img = b.querySelector('img');
        boxImg.src = b.dataset.full;
        boxImg.alt = img.alt;
        box.showModal();
      });
    });
    box.addEventListener('click', function (e) { if (e.target === box || e.target.closest('.lightbox-close')) box.close(); });
  } else {
    document.querySelectorAll('.shot-btn').forEach(function (b) {
      b.addEventListener('click', function () { window.open(b.dataset.full, '_blank', 'noopener'); });
    });
  }

  // ---- Floating WhatsApp: hidden while the hero or the final call to action is on screen ----
  var floaters = document.querySelectorAll('.wa-float, .mobile-cta');
  var floatBtn = floaters.length ? floaters[0] : null;
  if (floatBtn && 'IntersectionObserver' in window) {
    var visible = new Set();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) visible.add(en.target); else visible.delete(en.target); });
      floaters.forEach(function (f) { f.classList.toggle('hide', visible.size > 0); });
    }, { threshold: 0.15 });
    ['.hero-copy', '.final'].forEach(function (s) { var el = document.querySelector(s); if (el) io.observe(el); });
  }

  // ---- The film: a five-second teaser once it is on screen, and the YouTube player only when asked ----
  document.querySelectorAll('[data-film]').forEach(function (frame) {
    var loop = frame.querySelector('.reel-loop');
    var calm = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData);
    if (loop && !calm && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (entries, io) {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        loop.src = loop.dataset.src;
        loop.play().catch(function () { /* the poster stays */ });
      }, { threshold: 0.45 }).observe(frame);
    }
    frame.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      if (window.TunisPOSSales) window.TunisPOSSales.hit('film');
      var player = document.createElement('iframe');
      player.src = 'https://www.youtube-nocookie.com/embed/' + frame.dataset.film + '?autoplay=1&rel=0&playsinline=1&hl=' + lang;
      player.title = frame.getAttribute('aria-label');
      player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      player.allowFullscreen = true;
      player.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.replaceWith(player);
      player.focus();
    });
  });

  // ---- Landing pages: what a monthly fee costs against one payment ----
  document.querySelectorAll('[data-calc]').forEach(function (box) {
    var input = box.querySelector('input'), fee = box.querySelector('output'), out = box.querySelector('.calc-out'), price = +box.dataset.price, en = box.dataset.lang === 'en';
    var money = function (n) { var t = String(n).replace(/\B(?=(\d{3})+$)/g, en ? ',' : '\u202f'); return en ? (box.dataset.cur || '€') + t : t + '\u00a0DT'; };
    var show = function () {
      var m = +input.value, months = Math.ceil(price / m), kept = money(m * 36 - price);
      fee.textContent = money(m);
      out.innerHTML = en ? 'TunisPOS has paid for itself after <b>' + months + ' months</b>. After three years you have kept <b>' + kept + '</b>.'
        : 'TunisPOS est amorti en <b>' + months + ' mois</b>. Au bout de trois ans, vous avez gardé <b>' + kept + '</b>.';
    };
    input.addEventListener('input', show);
    show();
  });

  document.querySelectorAll('[data-year]').forEach(function (s) { s.textContent = new Date().getFullYear(); });

  window.TunisPOS = { setScene: setScene, selectTab: selectTab, getLang: function () { return lang; } };
})();
