/* مجموعة صفحات مشتركة لكل القوالب: قائمة منتجات، تفاصيل، سلة، من نحن / تواصل.
   كل قالب يكتب ملف site.js واحد (بيانات + شكل الهيدر والبطاقة) ثم يستدعي Kit.boot(site).
   لا يوجد تكرار: منطق الصفحات والسلة والنماذج هنا فقط، وتصميم كل قالب يبقى من ملف style.css الخاص به. */
window.Kit = (function () {
  'use strict';
  var S, AR = '٠١٢٣٤٥٦٧٨٩';

  /* ---------- أدوات ---------- */
  var ar = function (n) { return String(n).replace(/\d/g, function (d) { return AR[d]; }); };
  var num = function (n) { return ar(String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '٬')); };
  var money = function (n) { return num(n) + ' ' + S.currency; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var byId = function (id) { return S.items.filter(function (i) { return i.id === Number(id); })[0]; };
  var params = function () { return new URLSearchParams(location.search); };
  var link = {
    item: function (i) { return 'item.html?id=' + i.id; },
    list: function (o) { var u = new URLSearchParams(o || {}); var s = u.toString(); return 'list.html' + (s ? '?' + s : ''); }
  };

  /* ---------- السلة (localStorage بشكل آمن) ---------- */
  var KEY = function () { return 'kit-' + S.key + '-cart'; };
  function getCart() { try { return JSON.parse(localStorage.getItem(KEY())) || []; } catch (e) { return []; } }
  function setCart(c) { try { localStorage.setItem(KEY(), JSON.stringify(c)); } catch (e) { /* ignore */ } paintCart(); }
  var cartCount = function (c) { return (c || getCart()).reduce(function (s, l) { return s + l.qty; }, 0); };
  var subtotal = function (c) { return (c || getCart()).reduce(function (s, l) { return s + l.qty * l.price; }, 0); };
  function paintCart() {
    var c = getCart();
    $$('[data-cart-count]').forEach(function (e) { e.textContent = ar(cartCount(c)); });
    $$('[data-cart-total]').forEach(function (e) { e.textContent = money(subtotal(c)); });
  }
  function addLine(item, opts, qty, price) {
    var c = getCart(), sig = JSON.stringify(opts || {});
    var hit = c.filter(function (l) { return l.id === item.id && JSON.stringify(l.opts) === sig; })[0];
    if (hit) hit.qty += qty; else c.push({ id: item.id, opts: opts || {}, qty: qty, price: price });
    setCart(c);
  }
  function defaultOpts(item) {
    var o = {}, add = 0;
    (item.options || []).forEach(function (g) { var v = optValues(g)[0]; o[g.label] = v.name; add += v.add; });
    return { opts: o, price: item.price + add };
  }
  function optValues(g) { return g.values.map(function (v) { return typeof v === 'string' ? { name: v, add: 0 } : v; }); }

  /* ---------- إشعار صغير ---------- */
  function toast(msg) {
    var t = $('#k-toast');
    if (!t) { t = document.createElement('div'); t.id = 'k-toast'; t.className = 'k-toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t);
    toast.t = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  /* ---------- قطع مشتركة ---------- */
  function ctx() {
    var page = location.pathname.split('/').pop() || 'index.html', cat = params().get('cat') || '';
    var nav = S.nav.map(function (n) {
      var f = n.href.split('?'), p = f[0], c = new URLSearchParams(f[1] || '').get('cat') || '';
      return { label: n.label, href: n.href, on: p === page && c === (p === 'list.html' ? cat : '') };
    });
    return { nav: nav, cats: S.cats, link: link };
  }
  function gridFor(list) { return list.length ? list.map(S.card).join('') : '<p class="k-empty">ما في منتجات مطابقة. <a href="list.html">شوفي كل المنتجات</a></p>'; }
  function crumbs(parts) { return '<nav class="k-crumbs" aria-label="مسار الصفحة">' + parts.map(function (p) { return p[1] ? '<a href="' + p[1] + '">' + p[0] + '</a>' : '<span>' + p[0] + '</span>'; }).join(' / ') + '</nav>'; }
  function field(name, label, type, ph) {
    var input = type === 'textarea' ? '<textarea name="' + name + '" rows="4" placeholder="' + ph + '"></textarea>' : '<input name="' + name + '" type="' + (type || 'text') + '" placeholder="' + ph + '">';
    return '<label class="k-field"><span>' + label + '</span>' + input + '</label>';
  }
  /* نموذج مع تحقق: rules = { name: [دالة التحقق, رسالة الخطأ] } */
  function bindForm(form, rules, done) {
    form.setAttribute('novalidate', '');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var err = '';
      Object.keys(rules).some(function (k) { var v = form.elements[k].value.trim(); if (!rules[k][0](v)) { err = rules[k][1]; form.elements[k].focus(); return true; } return false; });
      var box = $('.k-err', form); box.hidden = !err; box.textContent = err;
      if (!err) done(form);
    });
  }
  var rule = { name: [function (v) { return v.length >= 2; }, 'اكتبي الاسم من فضلك'], phone: [function (v) { return /^[\d٠-٩+\s]{9,15}$/.test(v); }, 'رقم الجوال غير صحيح'], text: [function (v) { return v.length >= 5; }, 'اكتبي رسالتك بجملة قصيرة على الأقل'], city: [function (v) { return v.length >= 2; }, 'اكتبي المدينة'] };

  /* ---------- الصفحات ---------- */
  var pages = {
    home: function () {
      $$('[data-kit-grid]').forEach(function (el) {
        var l = S.items.filter(function (i) { return (!el.dataset.cat || i.cat === el.dataset.cat) && (!el.dataset.sale || i.old); });
        if (el.dataset.ids) l = el.dataset.ids.split(',').map(byId); else l = l.slice(0, Number(el.dataset.limit) || 4);
        el.innerHTML = gridFor(l);
      });
      $$('[data-count-cat]').forEach(function (el) { el.textContent = ar(S.items.filter(function (i) { return i.cat === el.dataset.countCat; }).length) + ' منتج'; });
    },

    list: function (el) {
      var q = params(), st = { cat: q.get('cat') || '', term: q.get('q') || '', sort: q.get('sort') || '', max: Number(q.get('max')) || 0, sale: q.get('sale') || '' };
      var prices = S.items.map(function (i) { return i.price; }), lo = Math.min.apply(null, prices), hi = Math.max.apply(null, prices);
      if (!st.max) st.max = hi;
      var chips = [['', 'الكل']].concat(Object.keys(S.cats).map(function (k) { return [k, S.cats[k]]; }));
      el.innerHTML = '<div class="k-head"><h1 id="k-title"></h1><span id="k-count"></span></div>' +
        '<div class="k-bar"><input type="search" id="k-q" placeholder="ابحثي عن منتج" aria-label="بحث" value="' + esc(st.term) + '">' +
        '<select id="k-sort" aria-label="الترتيب"><option value="">الأكثر طلباً</option><option value="low">الأقل سعراً</option><option value="high">الأعلى سعراً</option></select>' +
        '<label class="k-range">حتى <b id="k-maxv"></b><input type="range" id="k-max" min="' + lo + '" max="' + hi + '" step="1" value="' + st.max + '" aria-label="الحد الأعلى للسعر"></label></div>' +
        '<div class="k-chips" role="group" aria-label="التصنيفات">' + chips.map(function (c) { return '<button class="k-chip" data-cat="' + c[0] + '">' + c[1] + '</button>'; }).join('') + '</div>' +
        '<div class="k-grid" id="k-grid"></div>';
      $('#k-sort').value = st.sort;
      function draw() {
        var l = S.items.filter(function (i) {
          return (!st.cat || i.cat === st.cat) && (!st.sale || i.old) && i.price <= st.max && (!st.term || (i.name + ' ' + (i.sub || '')).indexOf(st.term) > -1);
        });
        if (st.sort === 'low') l.sort(function (a, b) { return a.price - b.price; });
        if (st.sort === 'high') l.sort(function (a, b) { return b.price - a.price; });
        $('#k-grid').innerHTML = gridFor(l);
        $('#k-count').textContent = ar(l.length) + ' منتج';
        $('#k-title').textContent = st.sale ? 'العروض' : (st.cat ? S.cats[st.cat] : 'كل المنتجات');
        $('#k-maxv').textContent = money(st.max);
        $$('.k-chip', el).forEach(function (c) { c.classList.toggle('on', c.dataset.cat === st.cat); });
        var u = {}; if (st.cat) u.cat = st.cat; if (st.term) u.q = st.term; if (st.sort) u.sort = st.sort; if (st.sale) u.sale = 1; if (st.max < hi) u.max = st.max;
        try { history.replaceState(null, '', link.list(u)); } catch (e) { /* ignore */ }
      }
      el.addEventListener('click', function (e) { var c = e.target.closest('.k-chip'); if (c) { st.cat = c.dataset.cat; st.sale = ''; draw(); } });
      $('#k-q').addEventListener('input', function (e) { st.term = e.target.value.trim(); draw(); });
      $('#k-sort').addEventListener('change', function (e) { st.sort = e.target.value; draw(); });
      $('#k-max').addEventListener('input', function (e) { st.max = Number(e.target.value); draw(); });
      draw();
    },

    item: function (el) {
      var p = byId(params().get('id')) || S.items[0], sel = {};
      (p.options || []).forEach(function (g) { sel[g.label] = 0; });
      var qty = 1;
      document.title = p.name + ' | ' + S.brand;
      function price() { return p.price + (p.options || []).reduce(function (s, g) { return s + optValues(g)[sel[g.label]].add; }, 0); }
      function draw() {
        var opts = (p.options || []).map(function (g) {
          return '<div class="k-opt"><b>' + g.label + '</b><div class="k-opt__row">' + optValues(g).map(function (v, i) {
            return '<button class="k-pick' + (sel[g.label] === i ? ' on' : '') + '" data-g="' + esc(g.label) + '" data-i="' + i + '" aria-pressed="' + (sel[g.label] === i) + '">' + v.name + '</button>';
          }).join('') + '</div></div>';
        }).join('');
        var facts = (p.facts || []).map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + f[1] + '</dd></div>'; }).join('');
        el.innerHTML = crumbs([['الرئيسية', 'index.html'], [S.cats[p.cat], link.list({ cat: p.cat })], [p.name]]) +
          '<div class="k-detail"><div class="k-detail__img" style="--tint:' + (p.tint || 'transparent') + '">' + (p.tag ? '<span class="k-tag">' + p.tag + '</span>' : '') + p.art + '</div>' +
          '<div class="k-detail__info"><h1>' + p.name + '</h1>' + (p.sub ? '<p class="k-sub">' + p.sub + '</p>' : '') +
          '<p class="k-price">' + money(price()) + (p.old ? '<s>' + money(p.old) + '</s>' : '') + '</p><p class="k-desc">' + p.desc + '</p>' + opts +
          '<div class="k-buy"><div class="k-qty"><button data-q="-1" aria-label="نقص">−</button><output>' + ar(qty) + '</output><button data-q="1" aria-label="زيادة">+</button></div><button class="k-btn" id="k-add">' + S.addLabel + '</button></div>' +
          (facts ? '<dl class="k-facts">' + facts + '</dl>' : '') + '</div></div>' +
          '<div class="k-head"><h2>قد يعجبك أيضاً</h2><a href="list.html">عرض الكل</a></div><div class="k-grid">' +
          gridFor(S.items.filter(function (x) { return x.cat === p.cat && x.id !== p.id; }).concat(S.items.filter(function (x) { return x.cat !== p.cat; })).slice(0, 4)) + '</div>';
      }
      el.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b || b.closest('.k-grid')) return;
        if (b.dataset.g) sel[b.dataset.g] = Number(b.dataset.i);
        else if (b.dataset.q) qty = Math.max(1, qty + Number(b.dataset.q));
        else if (b.id === 'k-add') {
          var o = {}; (p.options || []).forEach(function (g) { o[g.label] = optValues(g)[sel[g.label]].name; });
          addLine(p, o, qty, price()); toast('تمت الإضافة إلى السلة'); return;
        } else return;
        draw();
      });
      draw();
    },

    cart: function (el) {
      function draw() {
        var c = getCart();
        if (!c.length) { el.innerHTML = '<h1 class="k-title">سلة المشتريات</h1><p class="k-empty">السلة فاضية. <a href="list.html">ابدئي التسوق</a></p>'; return; }
        var sub = subtotal(c), ship = sub >= S.shipping.free ? 0 : S.shipping.fee;
        var rows = c.map(function (l, i) {
          var p = byId(l.id), o = Object.keys(l.opts).map(function (k) { return l.opts[k]; }).join(' · ');
          return '<div class="k-row"><a class="k-row__img" style="--tint:' + (p.tint || 'transparent') + '" href="' + link.item(p) + '">' + p.art + '</a><div class="k-row__info"><a href="' + link.item(p) + '"><b>' + p.name + '</b></a><small>' + o + '</small>' +
            '<div class="k-qty"><button data-i="' + i + '" data-d="-1" aria-label="نقص">−</button><output>' + ar(l.qty) + '</output><button data-i="' + i + '" data-d="1" aria-label="زيادة">+</button></div></div>' +
            '<div class="k-row__end"><strong>' + money(l.qty * l.price) + '</strong><button class="k-link" data-rm="' + i + '">حذف</button></div></div>';
        }).join('');
        el.innerHTML = '<h1 class="k-title">سلة المشتريات</h1><div class="k-cart"><div>' + rows + '</div><aside class="k-sum"><h3>ملخص الطلب</h3>' +
          '<p><span>المجموع</span><b>' + money(sub) + '</b></p><p><span>الشحن</span><b>' + (ship ? money(ship) : 'مجاني') + '</b></p>' +
          (ship ? '<small>أضيفي ' + money(S.shipping.free - sub) + ' للحصول على شحن مجاني</small>' : '') +
          '<p class="k-sum__total"><span>الإجمالي</span><b>' + money(sub + ship) + '</b></p><button class="k-btn" id="k-go">إتمام الطلب</button><div id="k-co"></div></aside></div>';
      }
      el.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        var c = getCart();
        if (b.dataset.d) { var l = c[b.dataset.i]; l.qty = Math.max(1, l.qty + Number(b.dataset.d)); setCart(c); draw(); }
        else if (b.dataset.rm) { c.splice(b.dataset.rm, 1); setCart(c); draw(); }
        else if (b.id === 'k-go') {
          var box = $('#k-co'); b.hidden = true;
          box.innerHTML = '<form class="k-form" novalidate>' + field('name', 'الاسم', 'text', 'اسمك الكامل') + field('phone', 'الجوال', 'tel', '05XXXXXXXX') + field('city', 'المدينة', 'text', 'الرياض') +
            '<p class="k-err" role="alert" hidden></p><button class="k-btn" type="submit">تأكيد الطلب</button></form>';
          bindForm($('form', box), { name: rule.name, phone: rule.phone, city: rule.city }, function () {
            var no = ar(Math.floor(10000 + Math.random() * 89999)); setCart([]);
            el.innerHTML = '<div class="k-done"><h1>وصل طلبك، شكراً لك</h1><p>رقم الطلب <b>' + no + '</b>. هذا طلب تجريبي ولم يُرسل لأي جهة.</p><a class="k-btn" href="index.html">العودة للرئيسية</a></div>';
          });
        }
      });
      draw();
    },

    about: function (el) {
      var a = S.about;
      el.innerHTML = crumbs([['الرئيسية', 'index.html'], [a.title]]) + '<div class="k-about"><div><h1>' + a.title + '</h1><p class="k-lead">' + a.lead + '</p>' +
        a.paragraphs.map(function (t) { return '<p>' + t + '</p>'; }).join('') +
        '<div class="k-stats">' + a.stats.map(function (s) { return '<div><b>' + s[0] + '</b><span>' + s[1] + '</span></div>'; }).join('') + '</div></div>' +
        '<form class="k-form k-card" novalidate><h2>تواصلي معنا</h2>' + field('name', 'الاسم', 'text', 'اسمك') + field('phone', 'الجوال', 'tel', '05XXXXXXXX') + field('text', 'رسالتك', 'textarea', 'كيف نقدر نساعدك؟') +
        '<p class="k-err" role="alert" hidden></p><button class="k-btn" type="submit">إرسال</button><small>' + a.contact + '</small></form></div>';
      bindForm($('form', el), { name: rule.name, phone: rule.phone, text: rule.text }, function (f) { f.reset(); toast('وصلتنا رسالتك وبنرد عليك قريباً'); });
    }
  };

  /* ---------- الإقلاع ---------- */
  function applyTheme() {
    var t = S.theme, r = document.documentElement.style;
    Object.keys(t).forEach(function (k) { r.setProperty('--k-' + k, t[k]); });
  }
  function boot(site) {
    S = site; S.addLabel = S.addLabel || 'أضف إلى السلة'; S.shipping = S.shipping || { free: 300, fee: 25 };
    applyTheme();
    var c = ctx(), h = $('[data-kit-head]'), f = $('[data-kit-foot]');
    if (h) h.outerHTML = S.header(c);
    if (f) f.outerHTML = S.footer(c);
    var page = document.body.dataset.page;
    if (pages[page]) pages[page]($('#k-main') || document.body);
    document.addEventListener('click', function (e) {
      var a = e.target.closest('[data-add]');
      if (a) { e.preventDefault(); var it = byId(a.dataset.add), d = defaultOpts(it), sc = a.closest('[data-scope]'), q = sc && $('output', sc);
        addLine(it, d.opts, q ? Number(String(q.textContent).replace(/[٠-٩]/g, function (x) { return AR.indexOf(x); })) || 1 : 1, d.price); toast('تمت الإضافة إلى السلة'); return; }
      var s = e.target.closest('[data-step]');
      if (s) { var o = $('output', s.closest('[data-scope]')), v = Number(String(o.textContent).replace(/[٠-٩]/g, function (x) { return AR.indexOf(x); })) || 1; o.textContent = ar(Math.max(1, v + Number(s.dataset.step))); return; }
      var w = e.target.closest('[data-wish]');
      if (w) { w.classList.toggle('is-on'); w.setAttribute('aria-pressed', w.classList.contains('is-on')); }
    });
    document.addEventListener('submit', function (e) {
      var f = e.target.closest('[data-subscribe]'); if (!f) return;
      e.preventDefault();
      var m = f.elements.email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)) { toast('اكتبي بريداً إلكترونياً صحيحاً'); f.elements.email.focus(); return; }
      f.reset(); toast('تم الاشتراك، شكراً لك');
    });
    paintCart();
  }
  return { boot: boot, money: money, num: num, ar: ar, link: link };
})();
