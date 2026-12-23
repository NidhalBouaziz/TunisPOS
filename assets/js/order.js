/* The order form of the English page (/en/#buy).
   No server: the request is written into an email or a WhatsApp message that the visitor sends.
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
    var line = 'TunisPOS ' + NAMES[p.value] + ', 1 till';
    var row = receipt.querySelector('[data-r="product"]');
    row.firstElementChild.textContent = line;
    row.lastElementChild.textContent = money(price);
    if (line !== lastLine) { bump(row); lastLine = line; }
    var extra = receipt.querySelector('[data-r="extra"]');
    var wasHidden = extra.hidden;
    extra.hidden = n < 2;
    extra.firstElementChild.textContent = (n - 1) + ' more till' + (n > 2 ? 's' : '');
    if (wasHidden && !extra.hidden) bump(extra);
    set('total', money(price) + (n > 1 ? ' + quote' : ''));
    var who = [val('business'), val('country')].filter(Boolean).join(', ');
    set('for', 'For: ' + (who || 'your business'));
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

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!check()) return;
    var via = (e.submitter && e.submitter.value) || 'mail';
    var c = contact();
    text = compose();
    var where = done.querySelector('[data-done-where]');
    if (via === 'wa') {
      window.open('https://wa.me/' + c.phone + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
      where.textContent = 'It opened in WhatsApp. Press Send there, and it reaches us.';
    } else {
      var subject = 'TunisPOS order: ' + NAMES[product().value] + ', ' + val('country');
      location.href = 'mailto:' + c.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text);
      where.textContent = 'It opened in your email app. Press Send there, and it reaches us.';
    }
    form.hidden = true;
    done.hidden = false;
    receipt.classList.add('sent');
    done.focus();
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
      b.textContent = 'Copied';
    }, function () {
      window.prompt('Copy this text:', full);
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
