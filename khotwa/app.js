/* خطوة - بيانات المنتجات + منطق الصفحات (سلة، فلترة، تفاصيل المنتج) */
(function () {
  'use strict';
  var AR = '٠١٢٣٤٥٦٧٨٩';
  var ar = function (n) { return String(n).replace(/\d/g, function (d) { return AR[d]; }); };
  var money = function (n) { return ar(n) + ' ر.س'; };
  var CATS = { sneaker: 'رياضي', heel: 'كعب', boot: 'بوت', formal: 'كلاسيك', sandal: 'صنادل' };
  var FOR = { women: 'نسائي', men: 'رجالي', kids: 'أطفال' };
  var SIZES = { women: ['36', '37', '38', '39', '40', '41'], men: ['40', '41', '42', '43', '44', '45'], kids: ['28', '29', '30', '31', '32', '33'] };
  var SHAPE = {
    sneaker: { vb: '0 0 120 80', d: 'M10 48C10 40 16 34 24 34L40 30C46 22 54 22 60 30C66 38 80 40 96 46C108 50 112 54 112 60L112 64L10 64Z', extra: '<path d="M10 58h102v7H10z" fill="#fff" stroke="#3a3a40" stroke-width="1.5"/><path d="M42 32l14 8M50 28l14 9" stroke="#3a3a40" stroke-width="1.5"/>' },
    heel: { vb: '0 0 120 80', d: 'M12 20L30 20C32 38 46 46 74 48C96 49 112 52 112 58C112 62 106 62 100 62L60 62C46 62 34 58 28 50L26 72L18 72L18 30Z' },
    boot: { vb: '0 0 120 80', d: 'M30 8L58 8L60 44C74 48 102 50 110 56L110 66L22 66L22 30Z', extra: '<path d="M22 60h88v7H22z" fill="#fff" stroke="#3a3a40" stroke-width="1.5"/>' },
    formal: { vb: '0 0 120 80', d: 'M10 48C10 42 14 40 20 40L40 38C48 34 60 34 68 40C84 44 108 48 112 56L112 62L10 62Z', extra: '<path d="M10 58h102v5H10z" fill="#3a3a40"/>' },
    sandal: { vb: '0 0 120 80', d: 'M10 58C10 52 20 50 40 50L100 46C112 46 114 54 108 58L16 64C10 64 10 62 10 58Z', extra: '<path d="M44 50C46 30 68 30 70 48M72 48C74 36 88 36 90 46" fill="none" stroke="#3a3a40" stroke-width="5" stroke-linecap="round"/>' }
  };
  var DESC = {
    sneaker: 'نعل خفيف ومرن وبطانة تتنفس، مريح لمشي اليوم كله.',
    heel: 'كعب ثابت ومريح مع بطانة ناعمة، يناسب السهرات والمناسبات.',
    boot: 'جلد متين ونعل يمنع الانزلاق، يدفّي القدم في أيام البرد.',
    formal: 'خياطة دقيقة وجلد ناعم، يعطي إطلالة رسمية أنيقة.',
    sandal: 'خفيف ومفتوح وبسير مريح، مناسب للصيف والسفر.'
  };
  var C = function (n, h) { return { name: n, hex: h }; };
  var P = [
    { id: 1, name: 'سنيكرز نسائي أبيض', cat: 'sneaker', for: 'women', price: 280, old: 350, tag: '-٢٠٪', img: 'sneaker-1', tint: '#e8e2d8', colors: [C('أبيض', '#f4f4f0'), C('وردي', '#f0c9c3'), C('أخضر فاتح', '#b7c8b0')] },
    { id: 2, name: 'حذاء جري رياضي', cat: 'sneaker', for: 'men', price: 340, tag: 'جديد', img: 'sneaker-2', tint: '#dfe5ea', colors: [C('أسود', '#2b2b30'), C('كحلي', '#3b4a63'), C('رمادي', '#9a9da3')] },
    { id: 3, name: 'كعب عالي ساتان', cat: 'heel', for: 'women', price: 310, tag: 'جديد', img: 'heel-1', tint: '#f3dcd8', colors: [C('أسود', '#2b2b30'), C('نيود', '#d9b8a0'), C('أحمر', '#b03030')] },
    { id: 4, name: 'كعب بلوك مريح', cat: 'heel', for: 'women', price: 260, img: 'heel-2', tint: '#efe3d0', colors: [C('جملي', '#b58a5a'), C('أسود', '#2b2b30'), C('كريمي', '#efe6d4')] },
    { id: 5, name: 'بوت جلد للشتاء', cat: 'boot', for: 'women', price: 420, old: 520, tag: '-٢٠٪', img: 'boot-1', tint: '#e5d8cc', colors: [C('بني', '#5a3a28'), C('أسود', '#2b2b30')] },
    { id: 6, name: 'بوت رجالي جلد', cat: 'boot', for: 'men', price: 460, img: 'boot-2', tint: '#e0d6c8', colors: [C('عسلي', '#a8744a'), C('أسود', '#2b2b30')] },
    { id: 7, name: 'أكسفورد رسمي', cat: 'formal', for: 'men', price: 390, tag: 'الأكثر مبيعاً', img: 'formal-1', tint: '#dcdad6', colors: [C('أسود', '#2b2b30'), C('بني', '#5a3a28'), C('عنابي', '#5a1f2a')] },
    { id: 8, name: 'لوفر جلد', cat: 'formal', for: 'men', price: 330, img: 'formal-2', tint: '#e6dccf', colors: [C('بني', '#6b4630'), C('كحلي', '#3b4a63'), C('أسود', '#2b2b30')] },
    { id: 9, name: 'صندل صيفي مريح', cat: 'sandal', for: 'women', price: 150, old: 190, tag: '-٢٠٪', img: 'sandal-1', tint: '#f1e6d6', colors: [C('عسلي', '#c49a6c'), C('أبيض', '#f4f4f0'), C('أسود', '#2b2b30')] },
    { id: 10, name: 'نعل طبي مريح', cat: 'sandal', for: 'men', price: 120, img: 'sandal-2', tint: '#dde3e6', colors: [C('أسود', '#2b2b30'), C('كحلي', '#3b4a63'), C('رمادي', '#9a9da3')] },
    { id: 11, name: 'حذاء أطفال مرح', cat: 'sneaker', for: 'kids', price: 160, tag: 'جديد', img: 'kids-sneaker-1', tint: '#fbf0cf', colors: [C('سماوي', '#8fb8e0'), C('وردي', '#e8a0b4'), C('أصفر', '#f2c94c')] },
    { id: 12, name: 'صندل أطفال', cat: 'sandal', for: 'kids', price: 95, old: 120, tag: '-٢٠٪', img: 'kids-sandal-1', tint: '#e3f1e8', colors: [C('أخضر', '#7fb77e'), C('برتقالي', '#f0a35e'), C('أزرق', '#6f9bd1')] }
  ];
  /* صور حقيقية من Unsplash (ترخيص Unsplash يسمح بالاستخدام التجاري). لو وضعتي صورة محلية في images/ بنفس اسم الحقل img تستخدم بدلها */
  var PH = { 1: '1595950653106-6c9ebd614d3a', 2: '1608231387042-66d1773070a5', 3: '1535043934128-cf0b28d52f95', 4: '1573100925118-870b8efc799d',
    5: '1608256246200-53e635b5b65f', 6: '1605733160314-4fc7dac4bb16', 7: '1777987601431-8d27d2039cc4', 8: '1616406432452-07bc5938759d',
    9: '1618615098938-84fc29796e76', 10: '1603487742131-4160ec999306', 11: '1678192568478-9488ee55def6', 12: '1742390671765-c87aaed67ad8' };
  var shot = function (id) { return 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=800&q=75'; };
  P.forEach(function (p) { p.photo = shot(PH[p.id]); });
  var byId = function (id) { return P.filter(function (p) { return p.id === Number(id); })[0]; };

  /* ---------- Cart (localStorage, safe) ---------- */
  var KEY = 'khotwa-cart';
  function getCart() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  function setCart(c) { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) { /* ignore */ } updateCount(c); }
  function count(c) { return (c || getCart()).reduce(function (s, i) { return s + i.qty; }, 0); }
  function updateCount(c) { var el = document.getElementById('cartn'); if (el) el.textContent = ar(count(c)); }
  function toast(msg) {
    var t = document.getElementById('toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  /* ---------- Shared pieces ---------- */
  function art(p, hex) {
    var s = SHAPE[p.cat];
    return '<svg viewBox="' + s.vb + '" aria-hidden="true"><path d="' + s.d + '" fill="' + hex + '" stroke="#3a3a40" stroke-width="1.5"/>' + (s.extra || '') + '</svg>';
  }
  function photo(p) { return '<img src="' + p.photo + '" alt="' + p.name + '" loading="lazy" onerror="this.remove()">'; }
  function card(p) {
    var dots = p.colors.map(function (c) { return '<span class="dot" style="--s:' + c.hex + '" title="' + c.name + '"></span>'; }).join('');
    return '<article class="p"><a class="p__img" href="product.html?id=' + p.id + '" style="--bg:' + p.tint + '" aria-label="' + p.name + '">' +
      (p.tag ? '<span class="tag' + (p.old ? ' tag--red' : '') + '">' + p.tag + '</span>' : '') + art(p, p.colors[0].hex) + photo(p) + '</a>' +
      '<div class="p__info"><div class="p__row"><h3><a href="product.html?id=' + p.id + '">' + p.name + '</a></h3><span class="price">' + money(p.price) + (p.old ? '<s>' + ar(p.old) + '</s>' : '') + '</span></div>' +
      '<div class="dots">' + dots + '</div></div></article>';
  }
  function chrome() {
    var q = new URLSearchParams(location.search), f = q.get('for'), sale = q.get('sale');
    var nav = [['نسائي', 'shop.html?for=women', f === 'women'], ['رجالي', 'shop.html?for=men', f === 'men'], ['أطفال', 'shop.html?for=kids', f === 'kids'], ['التخفيضات', 'shop.html?sale=1', !!sale]]
      .map(function (n) { return '<a href="' + n[1] + '"' + (n[2] ? ' class="on"' : '') + '>' + n[0] + '</a>'; }).join('');
    var m = ['شحن مجاني فوق ٣٠٠ ر.س', 'تشكيلة الشتاء وصلت', 'استرجاع خلال ١٤ يوم', 'خصم ١٥٪ على أول طلب'];
    var mq = m.concat(m).map(function (t) { return '<span>' + t + '</span>'; }).join('');
    document.body.insertAdjacentHTML('afterbegin',
      '<div class="marquee" aria-hidden="true"><div>' + mq + '</div></div><div class="wrap"><header class="head"><nav aria-label="القائمة">' + nav + '</nav>' +
      '<a class="logo" href="index.html">خطوة<b>.</b></a><a class="head__cart" href="cart.html">السلة <i id="cartn">' + ar(count()) + '</i></a></header></div>');
    document.body.insertAdjacentHTML('beforeend', '<footer class="foot"><b>خطوة.</b>جميع الحقوق محفوظة ٢٠٢٦</footer>');
  }
  function tabs(active, f) {
    var link = function (c) { var u = new URLSearchParams(); if (f) u.set('for', f); if (c) u.set('cat', c); var s = u.toString(); return 'shop.html' + (s ? '?' + s : ''); };
    return '<nav class="tabs" aria-label="التصنيفات"><a class="tab' + (!active ? ' on' : '') + '" href="' + link('') + '">الكل</a>' +
      Object.keys(CATS).map(function (c) { return '<a class="tab' + (active === c ? ' on' : '') + '" href="' + link(c) + '">' + CATS[c] + '</a>'; }).join('') + '</nav>';
  }

  /* ---------- Pages ---------- */
  var pages = {
    home: function () {
      document.getElementById('featured').innerHTML = [1, 3, 5, 7].map(function (i) { return card(byId(i)); }).join('');
      var form = document.getElementById('news');
      if (form) form.addEventListener('submit', function (e) { e.preventDefault(); form.reset(); toast('شكراً لاشتراكك، وصلك كود الخصم'); });
    },
    shop: function () {
      var q = new URLSearchParams(location.search), cat = q.get('cat'), f = q.get('for'), sale = q.get('sale');
      var title = sale ? 'التخفيضات' : ((f ? FOR[f] : '') + (cat ? (f ? ' · ' : '') + CATS[cat] : '')) || 'كل المنتجات';
      document.title = title + ' | خطوة';
      document.getElementById('shop-title').textContent = title;
      document.getElementById('shop-tabs').innerHTML = tabs(cat, f);
      var base = P.filter(function (p) { return (!cat || p.cat === cat) && (!f || p.for === f) && (!sale || p.old); });
      var sel = document.getElementById('sort'), grid = document.getElementById('grid'), cnt = document.getElementById('count');
      function draw() {
        var l = base.slice();
        if (sel.value === 'low') l.sort(function (a, b) { return a.price - b.price; });
        if (sel.value === 'high') l.sort(function (a, b) { return b.price - a.price; });
        cnt.textContent = ar(l.length) + ' منتج';
        grid.innerHTML = l.length ? l.map(card).join('') : '<p class="empty">ما في منتجات في هذا القسم حالياً. <a href="shop.html">شوفي كل المنتجات</a></p>';
      }
      sel.addEventListener('change', draw); draw();
    },
    product: function () {
      var p = byId(new URLSearchParams(location.search).get('id')) || P[0];
      document.title = p.name + ' | خطوة';
      var sizes = SIZES[p.for]; var st = { color: 0, size: sizes[2], qty: 1 };
      var el = document.getElementById('pd');
      function draw() {
        var c = p.colors[st.color];
        el.innerHTML =
          '<div class="pd__img" style="--bg:' + p.tint + '">' + (p.tag ? '<span class="tag' + (p.old ? ' tag--red' : '') + '">' + p.tag + '</span>' : '') + art(p, c.hex) + photo(p) + '</div>' +
          '<div class="pd__info"><p class="crumbs"><a href="index.html">الرئيسية</a> / <a href="shop.html?for=' + p.for + '">' + FOR[p.for] + '</a> / <a href="shop.html?cat=' + p.cat + '">' + CATS[p.cat] + '</a></p>' +
          '<h1>' + p.name + '</h1><p class="price price--big">' + money(p.price) + (p.old ? '<s>' + ar(p.old) + '</s>' : '') + '</p><p class="desc">' + DESC[p.cat] + '</p>' +
          '<div class="opt"><b>اللون: ' + c.name + '</b><div class="opt__row">' + p.colors.map(function (x, i) { return '<button class="sw2' + (i === st.color ? ' on' : '') + '" data-c="' + i + '" style="--s:' + x.hex + '" aria-label="' + x.name + '" aria-pressed="' + (i === st.color) + '"></button>'; }).join('') + '</div></div>' +
          '<div class="opt"><b>المقاس (EU)</b><div class="opt__row">' + sizes.map(function (s) { return '<button class="sz2' + (s === st.size ? ' on' : '') + '" data-s="' + s + '" aria-pressed="' + (s === st.size) + '">' + ar(s) + '</button>'; }).join('') + '</div></div>' +
          '<div class="buyrow"><div class="qty2"><button data-q="-1" aria-label="نقص">−</button><output>' + ar(st.qty) + '</output><button data-q="1" aria-label="زيادة">+</button></div><button class="btn btn--buy" id="add">أضيفي للسلة</button></div></div>';
      }
      el.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.dataset.c) st.color = Number(b.dataset.c);
        else if (b.dataset.s) st.size = b.dataset.s;
        else if (b.dataset.q) st.qty = Math.max(1, st.qty + Number(b.dataset.q));
        else if (b.id === 'add') {
          var cart = getCart(), col = p.colors[st.color].name;
          var hit = cart.filter(function (i) { return i.id === p.id && i.color === col && i.size === st.size; })[0];
          if (hit) hit.qty += st.qty; else cart.push({ id: p.id, color: col, size: st.size, qty: st.qty });
          setCart(cart); toast('تمت الإضافة إلى السلة'); return;
        }
        draw();
      });
      draw();
      document.getElementById('related').innerHTML = P.filter(function (x) { return x.cat === p.cat && x.id !== p.id; }).concat(P.filter(function (x) { return x.cat !== p.cat; })).slice(0, 4).map(card).join('');
    },
    cart: function () {
      var box = document.getElementById('cart');
      function draw() {
        var cart = getCart();
        if (!cart.length) { box.innerHTML = '<p class="empty">السلة فاضية. <a href="shop.html">ابدئي التسوق</a></p>'; return; }
        var total = 0;
        var rows = cart.map(function (i, idx) {
          var p = byId(i.id), line = p.price * i.qty; total += line;
          var hex = (p.colors.filter(function (c) { return c.name === i.color; })[0] || p.colors[0]).hex;
          return '<div class="crow"><a class="crow__img" href="product.html?id=' + p.id + '" style="--bg:' + p.tint + '">' + art(p, hex) + photo(p) + '</a>' +
            '<div><h3><a href="product.html?id=' + p.id + '">' + p.name + '</a></h3><small>' + i.color + ' · مقاس ' + ar(i.size) + '</small>' +
            '<div class="qty2"><button data-i="' + idx + '" data-d="-1" aria-label="نقص">−</button><output>' + ar(i.qty) + '</output><button data-i="' + idx + '" data-d="1" aria-label="زيادة">+</button></div></div>' +
            '<div class="crow__end"><strong>' + money(line) + '</strong><button class="link" data-i="' + idx + '" data-d="0">حذف</button></div></div>';
        }).join('');
        var ship = total >= 300 ? 0 : 25;
        box.innerHTML = '<div class="cart__list">' + rows + '</div><aside class="sum"><h2>ملخص الطلب</h2><p><span>المجموع</span><b>' + money(total) + '</b></p><p><span>الشحن</span><b>' + (ship ? money(ship) : 'مجاني') + '</b></p><p class="sum__t"><span>الإجمالي</span><b>' + money(total + ship) + '</b></p><button class="btn btn--buy" id="checkout">إتمام الطلب</button><p class="note" id="note" hidden>هذا عرض تجريبي للتصميم، والدفع غير مفعّل.</p></aside>';
      }
      box.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.id === 'checkout') { document.getElementById('note').hidden = false; return; }
        if (b.dataset.i === undefined) return;
        var cart = getCart(), i = Number(b.dataset.i), d = Number(b.dataset.d);
        if (d === 0) cart.splice(i, 1); else { cart[i].qty += d; if (cart[i].qty < 1) cart.splice(i, 1); }
        setCart(cart); draw();
      });
      draw();
    }
  };

  chrome();
  var run = pages[document.body.dataset.page];
  if (run) run();
})();
