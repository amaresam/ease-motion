/* EASE - renders from window.EASE (data.js): theme, language, menu, course dialog, reveals, easing playground. */
(function () {
  'use strict';
  var D = window.EASE;
  if (!D) { console.error('EASE data missing'); return; }

  var doc = document, root = doc.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGsap = !!window.gsap;
  if (hasGsap) gsap.ticker.lagSmoothing(0);

  function $(s, c) { return (c || doc).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }
  function icon(name, cls) { return '<svg class="ic ' + (cls || '') + '" aria-hidden="true"><use href="#i-' + esc(name) + '"/></svg>'; }
  function lang() { return root.getAttribute('lang') === 'en' ? 'en' : 'ar'; }
  function rtl() { return lang() === 'ar'; }
  function T(o) { if (o == null) return ''; if (typeof o === 'string') return o; return o[lang()] || o.ar || ''; }

  /* ---------- i18n: Arabic text lives in the markup, English in data.js (D.en) ---------- */
  var AR = {}, ARATTR = {};
  $$('[data-i18n]').forEach(function (el) { var k = el.getAttribute('data-i18n'); if (!(k in AR)) AR[k] = el.innerHTML; });
  $$('[data-i18n-attr]').forEach(function (el) {
    el.getAttribute('data-i18n-attr').split(';').forEach(function (p) {
      var a = p.split(':'), k = a[1]; if (!(k in ARATTR)) ARATTR[k] = el.getAttribute(a[0]);
    });
  });
  var ARX = { // Arabic versions of texts that only exist in scripts
    pay_help: 'اختر طريقة وستفتح لك محادثة واتساب برسالة الطلب جاهزة.',
    reviews_empty: 'لا توجد آراء بعد، كن أول من يشارك عمله',
    rev_add: 'شارك عملك على واتساب',
    unit_iqd: 'د.ع', films_ph: 'مكان عمل أحد طلابنا', contact_ig: 'إنستغرام', contact_tg: 'تيليجرام',
    title_page: 'EASE | كورس تعليم الموشن كرافيك من الصفر'
  };
  D.en.title_page = 'EASE | Learn motion graphics from zero';
  function U(k) { return lang() === 'en' ? (D.en[k] != null ? D.en[k] : (AR[k] || k)) : (AR[k] != null ? AR[k] : (ARX[k] != null ? ARX[k] : k)); }

  /* ---------- prices ---------- */
  var C = D.course;
  function money(unit) {
    if (unit === 'iqd') return '<span class="num" dir="ltr">' + Number(C.price.iqd).toLocaleString('en-US') + '</span> <span class="unit">' + U('unit_iqd') + '</span>';
    return '<span class="num" dir="ltr">' + C.price.usd + '$</span>';
  }
  function moneyText(unit) { return unit === 'iqd' ? Number(C.price.iqd).toLocaleString('en-US') + ' ' + U('unit_iqd') : C.price.usd + '$'; }
  function waLink(key, vars) {
    var m = T(D.waText[key]) || T(D.waText.question);
    vars = vars || {};
    m = m.replace(/\{(\w+)\}/g, function (_, k) { return vars[k] != null ? vars[k] : (k === 'course' ? T(C.title) : ''); });
    return 'https://wa.me/' + D.whatsapp.number + '?text=' + encodeURIComponent(m);
  }

  /* ---------- dynamic (data-driven) content ---------- */
  var region = store('ease-region') === 'iq' || store('ease-region') === 'out' ? store('ease-region') : null;
  var dlg = $('#dlg');

  function renderPrices() {
    $('#cTitle').textContent = T(C.title);
    $('#cPrice').innerHTML = money('usd');
    var was = $('#cWas');
    if (C.was && C.was.usd != null) { was.innerHTML = '<em class="tag">' + (lang() === 'en' ? 'Offer' : 'عرض') + '</em><s class="was"><span class="num" dir="ltr">' + C.was.usd + '$</span></s>'; was.hidden = false; }
    else was.hidden = true;
    $('#fPrice').innerHTML = region === 'iq' ? money('iqd') : money('usd');
  }

  function renderFilms() {
    var row = $('#filmsRow'), items = (D.results && D.results.length) ? D.results : null, h = '';
    if (items) {
      items.slice(0, 6).forEach(function (r) {
        var media = r.video ? '<video src="' + esc(r.video) + '"' + (r.img ? ' poster="' + esc(r.img) + '"' : '') + ' muted loop playsinline autoplay preload="metadata"></video>' : r.img ? '<img src="' + esc(r.img) + '" alt="" loading="lazy">' : '';
        var open = r.full ? ' data-full="' + esc(r.full) + '"' : ' data-open-course data-tab="info"';
        h += '<button type="button" class="film rtile"' + open + ' aria-label="' + esc(T(r.caption) || '') + '"><span class="rtile__in"><span class="rtile__m' + (media ? '' : ' rtile__m--ph') + '">' + media + '<span class="rtile__play">' + icon('play') + '</span></span>' +
          '<span class="rtile__cap"><span class="rtile__q">' + esc(T(r.caption) || T(r.title) || U('films_ph')) + '</span>' + (r.name ? '<span class="who"><b>' + esc(T(r.name)) + '</b></span>' : '') + '</span></span></button>';
      });
    } else {
      for (var i = 0; i < 3; i++) {
        h += '<button type="button" class="film rtile" data-open-course data-tab="reviews" aria-label="' + esc(U('films_ph')) + '"><span class="rtile__in"><span class="rtile__m rtile__m--ph"><span class="rtile__play">' + icon('play') + '</span></span>' +
          '<span class="rtile__cap"><span class="rtile__q">' + esc(U('films_ph')) + '</span></span></span></button>';
      }
    }
    row.innerHTML = h;
  }

  /* full video of a work, in its own dialog */
  var vbox = $('#vbox'), vvid = vbox && vbox.querySelector('video');
  function closeVbox() { if (!vbox || !vbox.open) return; vvid.pause(); vvid.removeAttribute('src'); vvid.load(); vbox.close(); }
  if (vbox) {
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-full]'); if (!b) return;
      vvid.src = b.getAttribute('data-full'); vbox.showModal(); var p = vvid.play(); if (p && p.catch) p.catch(function () {});
    });
    vbox.addEventListener('click', function (e) { if (e.target === vbox || e.target.closest('[data-vclose]')) closeVbox(); });
    vbox.addEventListener('cancel', function (e) { e.preventDefault(); closeVbox(); });
  }

  function renderLinks() {
    var cards = [{ cls: 'wa', ic: 'whatsapp', label: U('contact_wa'), show: D.whatsapp.show, url: waLink('question') }];
    if (D.contact && D.contact.instagram) cards.push({ cls: 'ig', ic: 'instagram', label: U('contact_ig'), show: D.contact.instagram.show, url: D.contact.instagram.url });
    if (D.contact && D.contact.telegram) cards.push({ cls: 'tg', ic: 'telegram', label: U('contact_tg'), show: D.contact.telegram.show, url: D.contact.telegram.url });
    var el = $('#links');
    el.classList.toggle('links--one', cards.length === 1);
    el.innerHTML = cards.map(function (c, i) {
      return '<a class="linkcard rv in" style="--d:' + (i * .08) + 's" href="' + esc(c.url) + '" target="_blank" rel="noopener"><span class="linkcard__ic linkcard__ic--' + c.cls + '">' + icon(c.ic, c.cls === 'wa' ? 'ic--fill' : '') + '</span>' +
        '<span class="linkcard__t"><small>' + esc(c.label) + '</small><b dir="ltr">' + esc(c.show) + '</b></span><i class="sq">' + icon('arrow', 'arrow') + '</i></a>';
    }).join('');
    $$('[data-wa]').forEach(function (a) { a.href = waLink(a.getAttribute('data-wa')); });
    $$('[data-wa-show]').forEach(function (s) { s.textContent = D.whatsapp.show; });
  }

  function renderStrip() {
    var all = (D.pay.iq || []).concat(D.pay.out || []).filter(function (m) { return m.badge && !m.wa; });
    $('#paystrip').innerHTML = all.map(function (m) { return '<i style="background:' + m.badge.bg + ';color:' + m.badge.fg + '" title="' + esc(T(m.name)) + '">' + esc(m.badge.t) + '</i>'; }).join('');
  }

  function renderInfo() {
    $('#dTitle').textContent = T(C.title);
    $('#dAbout').textContent = T(C.about);
    $('#gets').innerHTML = C.features.map(function (g) { return '<li>' + icon(g.ic, g.ic === 'whatsapp' ? '' : '') + '<div><b>' + esc(T(g.h)) + '</b>' + (g.p ? '<p>' + esc(T(g.p)) + '</p>' : '') + '</div></li>'; }).join('');
    $('#needs').innerHTML = (C.needs || []).map(function (n) { return '<li>' + icon(n.ic) + '<span>' + esc(T(n.t)) + '</span></li>'; }).join('');
  }

  function renderReviews() {
    var box = $('[data-panel="reviews"]', dlg), list = D.reviews || [];
    var h = list.length ? '<ul class="revs">' + list.map(function (r) {
      var ini = esc(String(r.name || '?').trim().charAt(0).toUpperCase());
      return '<li class="rev"><span class="who__pic">' + ini + '</span><div><div class="who"><b>' + esc(r.name) + '</b></div><p>' + esc(r.text) + '</p></div></li>';
    }).join('') + '</ul>' : '<p class="soon">' + icon('star') + '<span>' + esc(U('reviews_empty')) + '</span></p>';
    h += '<div class="revwrite"><a class="btn btn--solid" href="' + esc(waLink('review')) + '" target="_blank" rel="noopener"><span>' + esc(U('rev_add')) + '</span><i class="sq">' + icon('plus') + '</i></a></div>';
    box.innerHTML = h;
  }

  function methodRow(m, unit) {
    var url = m.wa ? waLink(m.wa, { price: moneyText('usd') }) : waLink('pay', { price: moneyText(unit), method: T(m.name) });
    return '<li><a class="method" href="' + esc(url) + '" target="_blank" rel="noopener"><span class="method__ic" style="background:' + m.badge.bg + ';color:' + m.badge.fg + '">' + esc(m.badge.t) + '</span>' +
      '<span class="method__t"><b>' + esc(T(m.name)) + '</b>' + (m.hint ? '<small>' + esc(T(m.hint)) + '</small>' : '') + '</span><i class="sq">' + icon('arrow', 'arrow') + '</i></a></li>';
  }
  function paintPay(animate) {
    var body = $('.pay__body', dlg), pick = $('.pay__pick', dlg);
    $$('[data-region]', dlg).forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-region') === region)); });
    $('#fPrice').innerHTML = region === 'iq' ? money('iqd') : money('usd');
    if (!region) { body.hidden = true; pick.hidden = false; return; }
    pick.hidden = true; body.hidden = false;
    var unit = region === 'iq' ? 'iqd' : 'usd', list = D.pay[region] || [];
    body.innerHTML = '<div class="pay__price"><small>' + esc(U('price')) + '</small><span class="pay__now"><b>' + money(unit) + '</b></span></div>' +
      (region === 'out' && D.pay.outNote ? '<p class="pay__note">' + esc(T(D.pay.outNote)) + '</p>' : '') +
      '<ul class="methods">' + list.map(function (m) { return methodRow(m, unit); }).join('') + '</ul>';
    if (animate && !reduce) { body.classList.remove('in'); void body.offsetWidth; body.classList.add('in'); }
  }

  function renderDynamic() {
    renderPrices(); renderFilms(); renderLinks(); renderStrip(); renderInfo(); renderReviews(); paintPay(false);
    if (pg) pg.rebuild();
  }

  /* ---------- language + theme ---------- */
  function applyLang(l) {
    var en = l === 'en';
    root.setAttribute('lang', en ? 'en' : 'ar'); root.setAttribute('dir', en ? 'ltr' : 'rtl');
    $$('[data-i18n]').forEach(function (el) { var k = el.getAttribute('data-i18n'); el.innerHTML = en ? (D.en[k] != null ? D.en[k] : AR[k]) : AR[k]; });
    $$('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (p) {
        var a = p.split(':'); el.setAttribute(a[0], en ? (D.en[a[1]] != null ? D.en[a[1]] : ARATTR[a[1]]) : ARATTR[a[1]]);
      });
    });
    $$('.uline path').forEach(function (p) { p.setAttribute('pathLength', '1'); });
    doc.title = U('title_page');
    renderDynamic();
  }
  $$('[data-lang-toggle]').forEach(function (b) {
    b.addEventListener('click', function () { var n = lang() === 'ar' ? 'en' : 'ar'; store('ease-lang', n); applyLang(n); });
  });
  $$('[data-theme-toggle]').forEach(function (b) {
    b.addEventListener('click', function () {
      var n = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', n); store('ease-theme', n);
      var m = $('meta[name="theme-color"]'); if (m) m.content = n === 'light' ? '#F4F4EF' : '#0B0B0F';
    });
  });

  /* ---------- menu / lock ---------- */
  var menu = $('#menu'), burger = $('.burger');
  function lock() { root.classList.toggle('locked', menuOpen || (dlg && dlg.open)); }
  var menuOpen = false;
  function setMenu(o) {
    menuOpen = o; menu.hidden = !o; burger.setAttribute('aria-expanded', String(o)); root.classList.toggle('menu-open', o); lock();
  }
  burger.addEventListener('click', function () { setMenu(!menuOpen); });
  $$('.menu__nav a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  window.addEventListener('resize', function () { if (menuOpen && window.innerWidth > 900) setMenu(false); });

  /* ---------- course dialog ---------- */
  var tabBtns = $$('.tabs [data-tab]', dlg), panels = $$('[data-panel]', dlg), foot = $('.sheet__foot', dlg), scroller = $('.sheet__body', dlg);
  var curTab = 'pay';
  function showTab(t) {
    curTab = t;
    tabBtns.forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-tab') === t)); });
    panels.forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== t; });
    foot.hidden = t === 'pay'; scroller.scrollTop = 0;
    if (pg) { if (t === 'info') { pg.measure(); pg.play(true); } else pg.play(false); }
  }
  tabBtns.forEach(function (b) { b.addEventListener('click', function () { showTab(b.getAttribute('data-tab')); }); });
  $('[data-to-pay]', dlg).addEventListener('click', function () { showTab('pay'); });
  $$('[data-region]', dlg).forEach(function (b) {
    b.addEventListener('click', function () { region = b.getAttribute('data-region'); store('ease-region', region); paintPay(true); });
  });
  function openCourse(tab) {
    setMenu(false);
    if (!dlg.open) { dlg.showModal(); dlg.classList.remove('closing'); }
    lock(); showTab(tab || 'pay');
    scroller.focus({ preventScroll: true });
  }
  function closeCourse() {
    if (!dlg.open || dlg.classList.contains('closing')) return;
    function end() { dlg.classList.remove('closing'); dlg.close(); lock(); if (pg) pg.play(false); }
    if (reduce) end(); else { dlg.classList.add('closing'); setTimeout(end, 240); }
  }
  dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('[data-close]')) closeCourse(); });
  dlg.addEventListener('cancel', function (e) { e.preventDefault(); closeCourse(); });
  doc.addEventListener('click', function (e) {
    var b = e.target.closest('[data-open-course]');
    if (b) { e.preventDefault(); openCourse(b.getAttribute('data-tab')); }
  });

  /* ---------- easing playground (About tab) ---------- */
  var pg = (function () {
    var EASES = [
      { n: { ar: 'خطي', en: 'Linear' },    e: 'none',               b: [0, 0, 1, 1] },
      { n: { ar: 'ناعم', en: 'Smooth' },   e: 'power2.inOut',       b: [.65, 0, .35, 1] },
      { n: { ar: 'ارتداد', en: 'Back' },   e: 'back.out(1.7)',      b: [.34, 1.56, .64, 1] },
      { n: { ar: 'مطاطي', en: 'Elastic' }, e: 'elastic.out(1,0.4)', b: [.3, 1.45, .5, 1.2] },
      { n: { ar: 'نطّة', en: 'Bounce' },   e: 'bounce.out',         b: [.2, .75, .45, 1.05] }
    ];
    var X0 = 30, X1 = 290, YB = 272, YT = 22, LO = -.15, HI = 1.45, N = 60;
    function GX(t) { return rtl() ? X1 - t * (X1 - X0) : X0 + t * (X1 - X0); }
    function GY(p) { p = Math.max(LO, Math.min(HI, p)); return YB - (p - LO) / (HI - LO) * (YB - YT); }
    var curvePath = $('#curvePath'), ball = $('#ball'), track = $('#track'), runDot = $('#runDot'), pills = $('#pills');
    var h1l = $('#h1line'), h2l = $('#h2line'), h1d = $('#h1dot'), h2d = $('#h2dot');
    var cur, handles, idx = 1, fn, morph = null, trackW = 0, loop = null, visible = false, prox = { t: 0 };
    function parse(name) { return hasGsap ? gsap.parseEase(name) : function (t) { return t; }; }
    function sample(i) { var f = parse(EASES[i].e), a = []; for (var k = 0; k <= N; k++) a.push(f(k / N)); return a; }
    function drawGrid() {
      var h = '';
      [0, .25, .5, .75, 1].forEach(function (t) { h += '<line class="g-grid' + (t === 0 || t === 1 ? ' strong' : '') + '" x1="' + GX(t) + '" y1="' + YT + '" x2="' + GX(t) + '" y2="' + YB + '"/>'; });
      [0, .5, 1].forEach(function (p) { h += '<line class="g-grid' + (p === 0 || p === 1 ? ' strong' : '') + '" x1="' + X0 + '" y1="' + GY(p) + '" x2="' + X1 + '" y2="' + GY(p) + '"/>'; });
      $('#grid').innerHTML = h;
      $('#p0dot').setAttribute('cx', GX(0)); $('#p0dot').setAttribute('cy', GY(0));
      $('#p1dot').setAttribute('cx', GX(1)); $('#p1dot').setAttribute('cy', GY(1));
    }
    function drawCurve() {
      var d = ''; for (var k = 0; k <= N; k++) d += (k ? 'L' : 'M') + GX(k / N).toFixed(1) + ' ' + GY(cur[k]).toFixed(1);
      curvePath.setAttribute('d', d);
    }
    function drawHandles() {
      var b = handles;
      h1l.setAttribute('x1', GX(0)); h1l.setAttribute('y1', GY(0)); h1l.setAttribute('x2', GX(b[0])); h1l.setAttribute('y2', GY(b[1]));
      h2l.setAttribute('x1', GX(1)); h2l.setAttribute('y1', GY(1)); h2l.setAttribute('x2', GX(b[2])); h2l.setAttribute('y2', GY(b[3]));
      h1d.setAttribute('cx', GX(b[0])); h1d.setAttribute('cy', GY(b[1])); h2d.setAttribute('cx', GX(b[2])); h2d.setAttribute('cy', GY(b[3]));
    }
    function place(t) {
      var p = fn(t), span = Math.max(0, trackW - 26);
      ball.style.transform = 'translateX(' + (p * span * (rtl() ? -1 : 1)).toFixed(1) + 'px)';
      runDot.setAttribute('cx', GX(t).toFixed(1)); runDot.setAttribute('cy', GY(p).toFixed(1));
    }
    function measure() { trackW = track.clientWidth; }
    function paintPills() {
      pills.innerHTML = EASES.map(function (e, i) { return '<button class="pill" type="button" aria-pressed="' + (i === idx) + '">' + esc(T(e.n)) + '</button>'; }).join('');
    }
    function setEase(i) {
      idx = i; fn = parse(EASES[i].e);
      $$('.pill', pills).forEach(function (b, k) { b.setAttribute('aria-pressed', String(k === i)); });
      var to = sample(i), toH = EASES[i].b.slice();
      if (morph) morph.kill();
      if (!hasGsap || reduce) { cur = to; handles = toH; drawCurve(); drawHandles(); place(.5); return; }
      var fromC = cur.slice(), fromH = handles.slice(), m = { v: 0 };
      morph = gsap.to(m, { v: 1, duration: .7, ease: 'power3.out',
        onUpdate: function () {
          cur = fromC.map(function (a, k) { return a + (to[k] - a) * m.v; });
          handles = fromH.map(function (a, k) { return a + (toH[k] - a) * m.v; });
          drawCurve(); drawHandles();
        },
        onComplete: function () { cur = to; handles = toH; drawCurve(); drawHandles(); } });
      if (loop) loop.restart();
    }
    pills.addEventListener('click', function (ev) { var b = ev.target.closest('.pill'); if (b) setEase($$('.pill', pills).indexOf(b)); });
    cur = sample(idx); handles = EASES[idx].b.slice(); fn = parse(EASES[idx].e);
    if (hasGsap && !reduce) {
      loop = gsap.timeline({ repeat: -1, repeatDelay: .5, paused: true });
      loop.fromTo(prox, { t: 0 }, { t: 1, duration: 1.8, ease: 'none', onUpdate: function () { place(prox.t); } });
      loop.eventCallback('onRepeat', function () { place(0); });
    }
    return {
      measure: measure,
      play: function (on) { visible = on; if (loop) { if (on) loop.play(); else loop.pause(); } },
      rebuild: function () { paintPills(); drawGrid(); drawCurve(); drawHandles(); measure(); place(loop ? prox.t : .5); }
    };
  })();

  /* ---------- header, reveals ---------- */
  var bar = $('#bar');
  function onScroll() { bar.classList.toggle('scrolled', window.scrollY > 6); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  function startReveals() {
    var els = $$('.rv');
    function all() { els.forEach(function (el) { el.classList.add('in'); }); }
    if (!('IntersectionObserver' in window) || reduce) { all(); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el) { if (!el.classList.contains('in')) io.observe(el); });
    // safety: anything already on screen is revealed even if the observer never fires
    setTimeout(function () {
      els.forEach(function (el) { var r = el.getBoundingClientRect(); if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('in'); });
    }, 2500);
  }

  /* ---------- start ---------- */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
  applyLang(lang());
  var fonts = (doc.fonts && doc.fonts.ready) ? doc.fonts.ready : Promise.resolve();
  var done = false;
  function ready() { if (done) return; done = true; root.classList.add('ready'); startReveals(); }
  Promise.race([fonts, new Promise(function (r) { setTimeout(r, 400); })]).then(ready);
  setTimeout(ready, 700);
  if (reduce) $$('.arcs svg').forEach(function (v) { if (v.pauseAnimations) v.pauseAnimations(); });
})();
