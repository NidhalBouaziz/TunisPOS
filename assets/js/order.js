/* The order form of the English page (/#buy).
   "Send my request" saves it (track.js); if that fails, it opens in the visitor's email app instead.
   The email subject starts with "TunisPOS order", which the owner's inbox check looks for. */
(function () {
  'use strict';
  var form = document.getElementById('order');
  if (!form) return;
  var done = document.getElementById('order-done');
  var receipt = document.getElementById('receipt');
  var error = form.querySelector('.order-error');
  var phoneField = form.querySelector('[data-phone-field]');
  var NAMES = { shop: 'Shop', cafe: 'Café', restaurant: 'Restaurant' };
  // What the visitor reads. The order itself always reaches us in English.
  var AR = document.documentElement.lang === 'ar';
  var SHOWN = AR ? { shop: 'متجر', cafe: 'مقهى', restaurant: 'مطعم' } : NAMES;
  var T = AR ? {
    till: '، كاشير واحد', more: function (n) { return n === 1 ? 'كاشير إضافي' : 'أجهزة كاشير إضافية: ' + n; }, quote: ' + عرض سعر', who: 'إلى: ', you: 'محلك',
    wa: ['طلبك في واتساب. اضغط إرسال.', 'فُتح في واتساب. اضغط إرسال هناك، فيصلنا.'], got: 'وصلنا طلبك.', ref: function (r) { return 'رقم طلبك ' + r + '. نرد خلال يوم عمل واحد.'; },
    mail: ['طلبك جاهز. اضغط إرسال.', 'لم نستطع حفظه من هنا، ففُتح في تطبيق البريد. اضغط إرسال هناك، فيصلنا. لم يُفتح شيء؟ انسخ النص أدناه.'], copied: 'تم النسخ', copy: 'انسخ هذا النص:'
  } : {
    till: ', 1 till', more: function (n) { return n + ' more till' + (n > 1 ? 's' : ''); }, quote: ' + quote', who: 'For: ', you: 'your business',
    wa: ['Your request is in WhatsApp. Press Send.', 'It opened in WhatsApp. Press Send there, and it reaches us.'], got: 'We have your request.', ref: function (r) { return 'Your reference is ' + r + '. We answer within one working day.'; },
    mail: ['Your request is ready. Press Send.', 'We could not save it from here, so it opened in your email app. Press Send there, and it reaches us. Nothing opened? Copy the text below.'], copied: 'Copied', copy: 'Copy this text:'
  };
  var text = '';

  function contact() { return window.TunisPOSContact || {}; }
  function val(n) { var el = form.elements[n]; return el ? String(el.value || '').trim() : ''; }
  function product() { return form.querySelector('input[name="product"]:checked'); }
  function tills() { var n = parseInt(val('tills'), 10); return n > 0 ? Math.min(n, 20) : 1; }
  function money(n) { return n.toFixed(2); }
  function set(key, value) { var el = receipt.querySelector('[data-r="' + key + '"]'); if (el) el.textContent = value; }

  // ---- The receipt follows the form ----
  function bump(li) {
    if (!li) return;
    li.classList.remove('printed');
    void li.offsetWidth;
    li.classList.add('printed');
  }
  var lastLine = '';
  function render() {
    var p = product();
    var n = tills();
    var price = Number(p.dataset.price);
    var line = 'TunisPOS ' + SHOWN[p.value] + T.till;
    var row = receipt.querySelector('[data-r="product"]');
    row.firstElementChild.textContent = line;
    row.lastElementChild.textContent = money(price);
    if (line !== lastLine) { bump(row); lastLine = line; }
    var extra = receipt.querySelector('[data-r="extra"]');
    var wasHidden = extra.hidden;
    extra.hidden = n < 2;
    extra.firstElementChild.textContent = T.more(n - 1);
    if (wasHidden && !extra.hidden) bump(extra);
    set('total', money(price) + (n > 1 ? T.quote : ''));
    var who = [val('business'), val('country')].filter(Boolean).join(', ');
    set('for', T.who + (who || T.you));
    var reach = form.querySelector('input[name="reach"]:checked').value;
    phoneField.hidden = reach === 'Email';
    form.elements.phone.required = reach !== 'Email';
  }
  form.addEventListener('input', render);
  form.addEventListener('change', render);

  // Buttons "Buy Shop" etc. pick the product before scrolling down.
  document.querySelectorAll('[data-buy]').forEach(function (a) {
    a.addEventListener('click', function () {
      var r = form.querySelector('input[name="product"][value="' + a.dataset.buy + '"]');
      if (r) { r.checked = true; render(); }
    });
  });

  // ---- Sending ----
  function compose() {
    var p = product();
    var n = tills();
    var lines = [
      'Hello, I would like to buy TunisPOS.',
      '',
      'Product: TunisPOS ' + NAMES[p.value] + ' (€' + p.dataset.price + ' for one till)',
      'Number of tills: ' + n,
      'Name: ' + val('name'),
      'Email: ' + val('email'),
      'Business: ' + val('business'),
      'Kind of business: ' + val('kind'),
      'Country: ' + val('country'),
      'Page: ' + location.pathname + (AR ? ' (Arabic)' : ''),
      'Reply by: ' + form.querySelector('input[name="reach"]:checked').value + (val('phone') ? ' (' + val('phone') + ')' : '')
    ];
    if (val('note')) lines.push('', 'More: ' + val('note'));
    lines.push('', 'Please send me a written quote.');
    return lines.join('\n');
  }

  function check() {
    var ok = true;
    Array.prototype.forEach.call(form.querySelectorAll('input, select, textarea'), function (el) {
      var bad = !el.checkValidity();
      var box = el.closest('.field');
      if (box) box.classList.toggle('bad', bad);
      el.setAttribute('aria-invalid', bad ? 'true' : 'false');
      if (bad && ok) { ok = false; el.focus(); }
    });
    error.hidden = ok;
    return ok;
  }

  var sent = '';
  function save() {
    if (sent) return Promise.resolve(sent);
    if (!window.TunisPOSSales) return Promise.reject(new Error('no script'));
    return window.TunisPOSSales.order({
      product: product().value, tills: String(tills()), name: val('name'), email: val('email'), phone: form.querySelector('input[name="reach"]:checked').value === 'Email' ? '' : val('phone'),
      business: val('business'), kind: val('kind'), country: val('country'), reach: form.querySelector('input[name="reach"]:checked').value, note: val('note')
    }).then(function (ref) { sent = ref; return ref; });
  }
  function finish(title, where) {
    done.querySelector('[data-done-title]').textContent = title;
    done.querySelector('[data-done-where]').textContent = where;
    form.hidden = true;
    done.hidden = false;
    receipt.classList.add('sent');
    done.focus();
  }
  form.addEventListener('input', function () { sent = ''; });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!check()) return;
    var via = (e.submitter && e.submitter.value) || 'send';
    var c = contact();
    text = compose();
    if (via === 'wa') {
      window.open('https://wa.me/' + c.phone + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
      save().catch(function () {});
      finish(T.wa[0], T.wa[1]);
      return;
    }
    var buttons = form.querySelectorAll('button[type="submit"]');
    buttons.forEach(function (b) { b.disabled = true; });
    save().then(function (ref) {
      finish(T.got, T.ref(ref));
    }, function () {
      var subject = 'TunisPOS order: ' + NAMES[product().value] + ', ' + val('country');
      location.href = 'mailto:' + c.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text);
      finish(T.mail[0], T.mail[1]);
    }).then(function () { buttons.forEach(function (b) { b.disabled = false; }); });
  });

  done.querySelector('[data-edit]').addEventListener('click', function () {
    done.hidden = true;
    form.hidden = false;
    receipt.classList.remove('sent');
    form.elements.name.focus();
  });

  done.querySelector('[data-copy]').addEventListener('click', function (e) {
    var b = e.currentTarget;
    var c = contact();
    var full = text + '\n\nSend to: ' + c.email + ' or WhatsApp ' + c.phoneDisplay;
    (navigator.clipboard ? navigator.clipboard.writeText(full) : Promise.reject()).then(function () {
      b.textContent = T.copied;
    }, function () {
      window.prompt(T.copy, full);
    });
  });

  render();

  // The receipt prints out of the slot once, when it first comes into view.
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    receipt.classList.add('pre');
    new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (e) { if (e.isIntersecting) { receipt.classList.remove('pre'); obs.disconnect(); } });
    }, { threshold: 0.01, rootMargin: '0px 0px -15% 0px' }).observe(receipt.parentNode);
  }
})();
