/* TunisPOS depth layer, v4 (brief: tools/DESIGN-3D.md). Motion lives here; the page is complete without it.
   The WebGL scene (scene.js) also loads with reduced motion, in a calm version; the rest needs motion. */
(function () {
  'use strict';
  var me = document.currentScript;
  var root = document.documentElement;
  if (!document.querySelector('.gl-zone')) root.classList.remove('gl');
  var GL = root.classList.contains('gl');

  // ---- WebGL scenes (particle till, morph, curved gallery, smooth scroll): loaded after the first paint ----
  function glFail() { root.classList.remove('gl'); }
  if (GL && me && me.dataset.gl) {
    var bootGL = function () {
      import(new URL(me.dataset.gl, location.href).href).catch(function (e) { console.warn('WebGL scene off:', e); glFail(); });
    };
    var later = function () { (window.requestIdleCallback || setTimeout)(bootGL, { timeout: 900 }); };
    if (document.readyState === 'complete') later(); else addEventListener('load', later);
    setTimeout(function () { if (!root.classList.contains('gl-ready')) glFail(); }, 12000);
  }
  // Effects that would leave words out of a picture of the whole page (a listing site's camera, a link preview) wait for
  // the visitor to move, and for their section to be still ahead, so nothing in view jumps.
  var moved = false, waiting = [];
  function ahead() {
    waiting = waiting.filter(function (w) {
      if (!moved || !w.ready() || w.el.getBoundingClientRect().top < innerHeight * 0.4) return true;
      w.go();
      return false;
    });
  }
  ['pointerdown', 'pointermove', 'wheel', 'touchstart', 'keydown', 'scroll'].forEach(function (type) {
    addEventListener(type, function () { moved = true; if (waiting.length) ahead(); }, { passive: true, capture: true });
  });
  addEventListener('tunispos:scene', ahead);
  var film = document.querySelector('.film');
  if (GL && film) waiting.push({ el: film, ready: function () { return root.classList.contains('scene-on'); }, go: function () { root.classList.add('film-3d'); } });

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var rtl = document.documentElement.dir === 'rtl';
  var dirSign = rtl ? -1 : 1;
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function onView(el, margin, cb) { new IntersectionObserver(function (e) { cb(e[0].isIntersecting); }, { rootMargin: margin }).observe(el); }

  // ---- Light in the dark: a tiny shader behind the hero and the closing call ----
  var FS = 'precision mediump float;uniform vec2 r;uniform float t,g;uniform vec3 b,c1,c2,c3;' +
    'float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}' +
    'float o(vec2 p,vec2 c,float s){vec2 d=p-c;return exp(-dot(d,d)*s);}' +
    'void main(){vec2 u=gl_FragCoord.xy/r;float a=r.x/r.y;vec2 p=vec2(u.x*a,u.y);' +
    'p+=.06*vec2(sin(p.y*3.1+t*.21),cos(p.x*2.7-t*.17));vec3 k=b;' +
    'k=mix(k,c1,.85*o(p,vec2(a*(.78+.06*sin(t*.13)),.78+.08*cos(t*.11)),4.2));' +
    'k=mix(k,c2,.8*o(p,vec2(a*(.62+.1*cos(t*.09)),.06+.07*sin(t*.15)),5.));' +
    'k=mix(k,c3,.8*o(p,vec2(a*(.08+.06*sin(t*.1+1.)),.02+.05*cos(t*.12)),3.));' +
    'k+=(h(gl_FragCoord.xy+fract(t*.37)*91.)-.5)*g;gl_FragColor=vec4(k,1.);}';
  var NIGHT = { b: [.012, .012, .014], c1: [.36, .27, .14], c2: [.16, .11, .05], c3: [.05, .05, .06], g: .04 }; // black room, champagne light
  function field(sec, pal) {
    var c = document.createElement('canvas');
    var gl = c.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
    if (!gl) return;
    function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; }
    var pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    function u(n) { return gl.getUniformLocation(pr, n); }
    ['b', 'c1', 'c2', 'c3'].forEach(function (n) { gl.uniform3fv(u(n), pal[n]); });
    gl.uniform1f(u('g'), pal.g);
    var uR = u('r'), uT = u('t'), on = false, last = 0, shown = false, seen = false;
    c.className = 'fx';
    c.setAttribute('aria-hidden', 'true');
    c.style.opacity = 0;
    c.style.transition = 'opacity 1.2s';
    sec.insertBefore(c, sec.firstChild);
    function frame(now) {
      if (!on) return;
      requestAnimationFrame(frame);
      if (now - last < 40) return;
      last = now;
      var w = c.clientWidth, hh = c.clientHeight;
      if (c.width !== w || c.height !== hh) { c.width = w; c.height = hh; gl.viewport(0, 0, w, hh); gl.uniform2f(uR, w, hh); }
      gl.uniform1f(uT, now / 1000 + 40);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!shown) { shown = true; c.style.opacity = 1; }
    }
    function set(v) { v = v && !document.hidden; if (v !== on) { on = v; if (on) requestAnimationFrame(frame); } }
    onView(sec, '0px', function (v) { seen = v; set(v); });
    document.addEventListener('visibilitychange', function () { set(seen); });
  }
  var hero = document.querySelector('.hero');
  var fin = document.querySelector('.final');
  if (hero && !GL) field(hero, NIGHT);
  if (fin) field(fin, NIGHT);

  // ---- Hero: the till settles from its 3D pose to face the visitor as the page scrolls ----
  var hv = hero && hero.querySelector('.hero-visual');
  function heroScroll() { if (hv) hv.style.setProperty('--hp', clamp(scrollY / (hero.offsetHeight * 0.55), 0, 1).toFixed(3)); }

  // ---- Ring: the real screens on a slowly turning 3D ring; scroll, drag, keys and buttons move it ----
  var ring = document.querySelector('[data-ring]');
  var rsec = ring && ring.closest('section');
  var rc = ring ? [].slice.call(ring.querySelectorAll('.shot')) : [];
  var RN = rc.length, S = 360 / Math.max(RN, 1), phi = 0, vel = 0, target = null, hold = 0;
  var hover = false, focusIn = false, drag = null, moved = false, R = 500, near = false, run = false, lastT = 0, front = -1;
  function norm(a) { return ((a + 180) % 360 + 360) % 360 - 180; }
  function angleOf(i) { return norm(i * S + phi); }
  function snap() { return Math.round(phi / S) * S; }
  function bring(i) { target = phi - angleOf(i); }
  function ringSize() {
    var w = rsec.clientWidth, small = w < 700;
    R = small ? w * 0.92 : Math.min(w * 0.5, 760);
    var cw = Math.min(2 * R * Math.sin(Math.PI / RN) * 0.9, small ? w * 0.64 : 560);
    ring.style.setProperty('--cw', Math.round(cw) + 'px');
    ring.style.setProperty('--rh', Math.round(cw * 0.82 + (small ? 120 : 170)) + 'px');
  }
  function layout() {
    var best = 999, bi = 0;
    for (var i = 0; i < RN; i++) {
      var a = angleOf(i), m = Math.abs(a), el = rc[i];
      if (m < best) { best = m; bi = i; }
      el.style.transform = 'translate3d(0,-50%,' + (-R).toFixed(0) + 'px) rotateY(' + a.toFixed(2) + 'deg) translateZ(' + R.toFixed(0) + 'px)';
      el.style.opacity = (m <= 90 ? 1 - m / 90 * 0.4 : 0.2).toFixed(3);
    }
    if (bi !== front) {
      if (rc[front]) rc[front].classList.remove('front');
      front = bi;
      rc[front].classList.add('front');
    }
  }
  function tick(now) {
    if (!near) { run = false; return; }
    var dt = Math.min(0.05, (now - lastT) / 1000 || 0);
    lastT = now;
    if (!drag) {
      if (target !== null) {
        phi += (target - phi) * 0.12;
        if (Math.abs(target - phi) < 0.05) phi = target;
        if (!hover && !focusIn && now > hold && phi === target) target = null;
      } else {
        phi += vel;
        vel *= 0.92;
        if (!hover && !focusIn && Math.abs(vel) < 0.05) phi -= dirSign * 5.5 * dt;
      }
    }
    layout();
    requestAnimationFrame(tick);
  }
  function pause(ms) { hold = performance.now() + ms; }
  if (ring && RN > 2 && !GL) {
    rsec.classList.add('ring');
    ringSize();
    layout();
    addEventListener('resize', function () { ringSize(); layout(); });
    onView(rsec, '100px 0px', function (v) { near = v; if (near && !run) { run = true; lastT = performance.now(); requestAnimationFrame(tick); } });
    ring.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { hover = true; if (target === null) target = snap(); } });
    ring.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { hover = false; pause(600); } });
    ring.addEventListener('pointerdown', function (e) {
      if (e.button !== 0) return;
      drag = { x: e.clientX, phi: phi, lx: e.clientX };
      moved = false;
    });
    addEventListener('pointermove', function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x;
      if (!moved && Math.abs(dx) > 6) { moved = true; target = null; ring.classList.add('dragging'); }
      if (moved) { phi = drag.phi + dx * 57.3 / R; vel = (e.clientX - drag.lx) * 57.3 / R; drag.lx = e.clientX; }
    });
    addEventListener('pointerup', function () {
      if (!drag) return;
      drag = null;
      ring.classList.remove('dragging');
      if (moved && hover) { target = null; vel = 0; target = snap(); }
    });
    // A side card comes to the front instead of opening; a drag never opens anything
    ring.addEventListener('click', function (e) {
      var i = rc.indexOf(e.target.closest('.shot'));
      if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; return; }
      if (i > -1 && i !== front) { e.preventDefault(); e.stopPropagation(); bring(i); pause(4000); }
    }, true);
    ring.addEventListener('focusin', function (e) { focusIn = true; var i = rc.indexOf(e.target.closest('.shot')); if (i > -1) bring(i); else target = snap(); });
    ring.addEventListener('focusout', function (e) { if (!ring.contains(e.relatedTarget)) { focusIn = false; pause(1500); } });
    ring.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      var cur = rc.indexOf(e.target.closest('.shot')), base = cur > -1 ? cur : front, next = base;
      do { next = (next + d * dirSign + RN) % RN; } while (cur > -1 && !rc[next].querySelector('button') && next !== base);
      var btn = rc[next].querySelector('button');
      if (btn && cur > -1) btn.focus(); else { bring(next); pause(4000); }
    });
    document.querySelectorAll('[data-scroll]').forEach(function (b) {
      b.addEventListener('click', function () { bring((front + Number(b.dataset.scroll) + RN) % RN); pause(4000); });
    });
  }

  // ---- Steps: a stacked deck that fans out as it comes into view ----
  var deck = document.querySelector('.step-list');
  var dsec = deck && deck.closest('section');
  var dItems = deck ? [].slice.call(deck.children) : [];
  var TILT = [-9, 6, -4, 8];
  function deckMeasure() {
    var cx = deck.offsetLeft + deck.offsetWidth / 2, cy = deck.offsetTop + Math.min(deck.offsetHeight, 420) / 2;
    dItems.forEach(function (li, i) {
      li.style.setProperty('--sx', Math.round(cx - li.offsetLeft - li.offsetWidth / 2) + 'px');
      li.style.setProperty('--sy', clamp(Math.round(cy - li.offsetTop - li.offsetHeight / 2), -260, 260) + 'px');
      li.style.setProperty('--sr', TILT[i % 4] + 'deg');
      li.style.setProperty('--i', i);
      li.style.zIndex = dItems.length - i;
    });
  }
  function deckScroll() {
    if (!dsec || !dsec.classList.contains('deck')) return;
    var r = deck.getBoundingClientRect();
    var k = clamp((innerHeight * 0.62 - r.top) / (innerHeight * 0.4), 0, 1);
    dsec.style.setProperty('--k', (k * k * (3 - 2 * k)).toFixed(3));
  }
  if (dsec && dItems.length > 1) {
    waiting.push({ el: dsec, ready: function () { return true; }, go: function () { dsec.classList.add('deck'); deckMeasure(); deckScroll(); } });
    addEventListener('resize', function () { deckMeasure(); deckScroll(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(deckMeasure);
  }

  // ---- Kinetic headlines: words rise from a mask, once, as each heading enters (Arabic too: words, never letters) ----
  function splitKin(h) {
    var n = 0;
    (function walk(node) {
      [].slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 1) return walk(c);
        if (c.nodeType !== 3 || !c.nodeValue.trim()) return;
        var frag = document.createDocumentFragment();
        c.nodeValue.split(/([ \t\r\n]+)/).forEach(function (part) {
          if (!part) return;
          if (!part.trim()) return frag.appendChild(document.createTextNode(' '));
          var o = document.createElement('span'), w = document.createElement('span');
          o.className = 'w'; w.className = 'wi'; w.style.setProperty('--i', n++); w.textContent = part;
          o.appendChild(w); frag.appendChild(o);
        });
        c.parentNode.replaceChild(frag, c);
      });
    })(h);
    h.classList.add('kin');
  }
  var kio = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); kio.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('main h2:not(.sr):not(.split)').forEach(function (h) {
    if (h.closest('.hero, .final, .film')) return;
    splitKin(h);
    kio.observe(h);
  });

  // ---- Depth: background, subject and foreground drift at different speeds ----
  // speed < 0 drifts slower than the page (background), > 0 faster (foreground)
  var PAR = [['.gallery .section-head', -0.12], ['.steps .section-head', -0.1],
    ['.panel-visual > *', 0.06], ['.vfd-screen', -0.06, 1], ['.plan', 0.05, 1], ['.final .wrap', -0.06]];
  var par = [];
  PAR.forEach(function (p) {
    document.querySelectorAll(p[0]).forEach(function (el, i) { el.setAttribute('data-par', ''); par.push({ el: el, s: p[1] * (p[2] && i % 2 ? -0.6 : 1), y: 0 }); });
  });
  function parScroll() {
    var vh = innerHeight, c = [];
    par.forEach(function (o, i) { var r = o.el.getBoundingClientRect(); c[i] = r.height ? r.top + r.height / 2 - o.y : null; });
    par.forEach(function (o, i) {
      if (c[i] === null || c[i] < -vh || c[i] > vh * 2) return;
      o.y = clamp((c[i] - vh / 2) * o.s, -70, 70);
      o.el.style.translate = '0 ' + o.y.toFixed(1) + 'px';
    });
  }

  // ---- Features strip: endless, stops on hover and with its button ----
  var mq = document.querySelector('.mq');
  if (mq) {
    var mtr = mq.querySelector('.mq-track'), mcp = mtr.querySelector('.mq-list').cloneNode(true), mb = mq.querySelector('.mq-pause');
    var ML = { en: ['Pause the strip', 'Play the strip'], fr: ['Mettre en pause le défilement', 'Relancer le défilement'], ar: ['إيقاف الشريط المتحرك', 'تشغيل الشريط المتحرك'] }[document.documentElement.lang] || [];
    mcp.setAttribute('aria-hidden', 'true');
    mcp.removeAttribute('aria-label');
    mtr.appendChild(mcp);
    mq.classList.add('run');
    if (mb) mb.addEventListener('click', function () { mb.textContent = ML[mq.classList.toggle('paused') ? 1 : 0] || mb.textContent; });
  }

  // ---- Receipt: the price list prints out of the slot as it comes into view, line by line ----
  var tp = document.querySelector('.tape-print'), tpNear = false;
  function tpScroll() {
    if (!tpNear) return;
    var r = tp.getBoundingClientRect(), k = clamp((innerHeight * 0.92 - r.top) / (innerHeight * 0.55), 0, 1);
    tp.style.setProperty('--tp', (Math.round(k * 36) / 36).toFixed(3)); // thermal printers feed in steps
  }
  if (tp) { tp.classList.add('live'); tpNear = true; tpScroll(); tpNear = false; onView(tp, '120px 0px', function (v) { tpNear = v; tpScroll(); }); }

  // ---- Scanner laser: a red scan line rides with the pointer over things you can buy or press ----
  if (fine) {
    var LZ = '.btn, .plan, .gl-gal, .shot-btn, .lang-btn';
    var lz = document.createElement('div'), lx = -99, ly = -99, tx = -99, ty = -99, lzOn = false, lzRun = false;
    lz.className = 'laser';
    lz.setAttribute('aria-hidden', 'true');
    document.body.appendChild(lz);
    function lzTick() {
      lx += (tx - lx) * 0.32; ly += (ty - ly) * 0.32;
      lz.style.transform = 'translate3d(' + lx.toFixed(1) + 'px,' + ly.toFixed(1) + 'px,0)';
      if (lzOn || Math.abs(tx - lx) > 0.5) requestAnimationFrame(lzTick); else lzRun = false;
    }
    addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      var on = !!(e.target.closest && e.target.closest(LZ));
      tx = e.clientX; ty = e.clientY;
      if (!lzOn && on) { lx = tx; ly = ty; }
      if (on !== lzOn) { lzOn = on; lz.classList.toggle('on', on); }
      if (on && !lzRun) { lzRun = true; requestAnimationFrame(lzTick); }
    }, { passive: true });
    document.addEventListener('pointerleave', function () { lzOn = false; lz.classList.remove('on'); });

    // Price card: a scan sweeps down, a barcode flashes, the price counts up to its value
    document.querySelectorAll('.plan').forEach(function (p) {
      var am = p.querySelector('.amount'), fx = document.createElement('span'), busy = 0;
      fx.className = 'scan-fx';
      fx.setAttribute('aria-hidden', 'true');
      (p.querySelector('.plan-paper') || p).appendChild(fx);
      var val = am ? am.textContent.trim() : '', n = parseInt(val.replace(/[^0-9]/g, ''), 10);
      p.addEventListener('pointerenter', function (e) {
        if (e.pointerType !== 'mouse' || performance.now() < busy) return;
        busy = performance.now() + 1400;
        p.classList.remove('is-scanning'); void p.offsetWidth; p.classList.add('is-scanning');
        if (!am || !n) return;
        var t0 = performance.now();
        am.classList.add('ticking');
        (function step(now) {
          var k = Math.min(1, (now - t0) / 650), e2 = 1 - Math.pow(1 - k, 3);
          am.textContent = k < 1 ? String(Math.round(n * (0.55 + 0.45 * e2))) : val;
          if (k < 1) requestAnimationFrame(step); else am.classList.remove('ticking');
        })(t0);
      });
    });
  }

  // ---- One scroll loop ----
  var ticking = false, lastY = scrollY;
  addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var dy = scrollY - lastY;
      lastY = scrollY;
      heroScroll();
      deckScroll();
      tpScroll();
      parScroll();
      if (near && !drag && !hover && !focusIn && now() > hold) { target = null; vel = clamp(vel - dirSign * dy * 0.03, -4, 4); }
    });
  }, { passive: true });
  function now() { return performance.now(); }
  heroScroll();
  deckScroll();
  parScroll();
  tpScroll();
  addEventListener("resize", parScroll);

  // ---- Price tickets lean toward the pointer ----
  if (fine) {
    document.querySelectorAll('.plan').forEach(function (p) {
      p.addEventListener('pointermove', function (e) {
        var r = p.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        p.classList.add('tilting');
        p.style.setProperty('--tx', (x * 7).toFixed(2) + 'deg');
        p.style.setProperty('--ty', (-y * 5).toFixed(2) + 'deg');
      });
      p.addEventListener('pointerleave', function () {
        p.classList.remove('tilting');
        p.style.removeProperty('--tx');
        p.style.removeProperty('--ty');
      });
    });
  }

})();
