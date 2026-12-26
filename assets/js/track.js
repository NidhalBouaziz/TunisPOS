/* Orders and anonymous counts (database: Supabase project tunispos-cloud, schema "site").
   The key below is the public one: it can add an order or a count, and can read nothing.
   A count is only "one more visit today, from Google, time zone Africa/Tunis": no cookie, no identifier, no address. */
(function () {
  'use strict';
  var URL_ = 'https://crzztgjlrjtztsdeplab.supabase.co/rest/v1/rpc/';
  var KEY = 'sb_publishable_U2dDlErhTLsP2FWCmh1V7Q_miXa0ehY';
  // People only: automated browsers and robots that say so are not counted.
  var REAL = location.hostname === 'tunispos.bouaziznidhal.me' && !navigator.webdriver && !/bot|crawl|spider|headless|lighthouse|google-|inspectiontool|preview/i.test(navigator.userAgent);
  var HOSTS = [['google.', 'google'], ['bing.', 'bing'], ['duckduckgo.', 'duckduckgo'], ['yandex.', 'yandex'], ['youtu', 'youtube'], ['facebook.', 'facebook'], ['instagram.', 'instagram'],
    ['whatsapp.', 'whatsapp'], ['wa.me', 'whatsapp'], ['producthunt.', 'producthunt'], ['g2.com', 'g2'], ['capterra.', 'capterra'], ['getapp.', 'getapp'], ['softwareadvice.', 'softwareadvice'],
    ['crozdesk.', 'crozdesk'], ['saashub.', 'saashub'], ['alternativeto.', 'alternativeto'], ['sourceforge.', 'sourceforge'], ['gumroad.', 'gumroad'], ['tayara.', 'tayara'], ['afariat.', 'afariat'],
    ['reddit.', 'reddit'], ['t.co', 'x'], ['github.', 'github'], ['chatgpt.', 'chatgpt'], ['claude.ai', 'claude'], ['perplexity.', 'perplexity']];

  function rpc(name, body) {
    return fetch(URL_ + name, { method: 'POST', keepalive: true, headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  }
  function referrer() {
    var tag = (new URLSearchParams(location.search).get('utm_source') || '').toLowerCase();
    if (tag) return tag;
    if (!document.referrer) return 'direct';
    var h;
    try { h = new URL(document.referrer).hostname; } catch (e) { return 'other'; }
    if (h === location.hostname) return '';
    if (h === 'bouaziznidhal.me' || h === 'www.bouaziznidhal.me') return 'portfolio';
    for (var i = 0; i < HOSTS.length; i++) if (('.' + h).indexOf('.' + HOSTS[i][0]) >= 0) return HOSTS[i][1];
    return 'other';
  }
  // Inside one visit the first source is kept in the tab's own memory, and forgotten when the tab closes.
  var source = referrer();
  try {
    if (source) sessionStorage.setItem('tp-source', source); else source = sessionStorage.getItem('tp-source') || 'direct';
  } catch (e) { source = source || 'direct'; }

  function hit(event) {
    if (!REAL) return;
    var body = { p_event: event, p_page: location.pathname.replace(/(.)\/$/, '$1'), p_source: source };
    if (event === 'view') try { body.p_zone = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) { /* counted without a place */ }
    rpc('site_hit', body).catch(function () {});
  }
  function order(data) {
    data.source = source;
    data.lang = document.documentElement.lang;
    var stop = new AbortController();
    var timer = setTimeout(function () { stop.abort(); }, 12000);
    return fetch(URL_ + 'site_order', { method: 'POST', signal: stop.signal, headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ p: data }) })
      .then(function (r) { if (!r.ok) throw new Error('refused'); return r.json(); })
      .then(function (ref) { hit('order_sent'); return ref; })
      .finally(function () { clearTimeout(timer); });
  }
  window.TunisPOSSales = { hit: hit, order: order };

  hit('view');
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (!a) return;
    if (a.matches('[data-wa]')) hit('whatsapp');
    else if (a.matches('[data-mail]')) hit('email');
  });
  document.addEventListener('tp:event', function (e) { hit(e.detail); }); // the label maker: one more list printed
  var tried = false;
  var demo = document.getElementById('essayer') || document.getElementById('try');
  if (demo) demo.addEventListener('click', function () { if (!tried) { tried = true; hit('demo'); } });
  var started = false;
  document.addEventListener('input', function (e) {
    if (!started && e.target.closest && e.target.closest('#order, #callback')) { started = true; hit('order_start'); }
  });

  // ---- "Call me back", French and Arabic pages ----
  var form = document.getElementById('callback');
  if (!form) return;
  var msg = form.querySelector('.cb-msg');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = Array.prototype.filter.call(form.querySelectorAll('input, select'), function (el) {
      var b = !el.checkValidity();
      el.setAttribute('aria-invalid', b ? 'true' : 'false');
      return b;
    });
    msg.dataset.state = '';
    if (bad.length) { msg.textContent = form.dataset.missing; msg.dataset.state = 'bad'; bad[0].focus(); return; }
    var b = form.querySelector('button');
    b.disabled = true;
    order({ name: form.elements.name.value, phone: form.elements.phone.value, product: form.elements.product.value, country: 'Tunisia', reach: 'Phone call' })
      .then(function (ref) {
        form.querySelector('.cb-fields').hidden = true;
        msg.textContent = form.dataset.done + ' ' + ref;
        msg.dataset.state = 'ok';
      }, function () { b.disabled = false; msg.textContent = form.dataset.failed; msg.dataset.state = 'bad'; });
  });
})();
