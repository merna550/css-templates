/* لمسة: بيانات المتجر + شكل الهيدر والبطاقة. المنطق كله في ../_kit/kit.js */
(function () {
  'use strict';
  var money = Kit.money;
  var ART = {
    dress: function (c) { return '<svg viewBox="0 0 100 120" fill="' + c + '" aria-hidden="true"><path d="M30 5h40l8 30-12 8 8 72H26l8-72-12-8z"/></svg>'; },
    abaya: function (c) { return '<svg viewBox="0 0 100 120" fill="' + c + '" aria-hidden="true"><path d="M38 4h24l6 24 18 18-10 14 0 56H24V60L14 46l18-18z"/></svg>'; },
    bag: function (c) { return '<svg viewBox="0 0 100 100" fill="' + c + '" aria-hidden="true"><rect x="10" y="35" width="80" height="55" rx="10"/><path d="M30 35c0-30 40-30 40 0" fill="none" stroke="' + c + '" stroke-width="7"/></svg>'; },
    pack: function (c) { return '<svg viewBox="0 0 100 100" fill="' + c + '" aria-hidden="true"><rect x="22" y="26" width="56" height="66" rx="14"/><path d="M36 26c0-18 28-18 28 0" fill="none" stroke="' + c + '" stroke-width="7"/><rect x="34" y="52" width="32" height="14" rx="4" fill="#fff" opacity=".35"/></svg>'; },
    perfume: function (c) { return '<svg viewBox="0 0 100 120" fill="' + c + '" aria-hidden="true"><rect x="38" y="4" width="24" height="18" rx="4"/><rect x="42" y="20" width="16" height="10"/><rect x="18" y="30" width="64" height="84" rx="14"/></svg>'; },
    watch: function (c) { return '<svg viewBox="0 0 100 100" fill="none" stroke="' + c + '" stroke-width="7" aria-hidden="true"><circle cx="50" cy="50" r="30"/><path d="M50 32v18l12 8" stroke-linecap="round"/></svg>'; },
    gift: function (c) { return '<svg viewBox="0 0 100 100" fill="' + c + '" aria-hidden="true"><rect x="14" y="40" width="72" height="48" rx="6"/><rect x="10" y="28" width="80" height="16" rx="5"/><rect x="45" y="28" width="10" height="60" fill="#fff" opacity=".55"/><path d="M50 28c-14-18-30-6-18 0zM50 28c14-18 30-6 18 0z" fill="none" stroke="' + c + '" stroke-width="5"/></svg>'; }
  };
  var SIZE = ['S', 'M', 'L', 'XL'], COLOR = ['أسود', 'بني', 'كحلي'], STRAP = ['جلد أسود', 'جلد بني', 'ستانلس'], ML = [{ name: '٥٠ مل', add: 0 }, { name: '١٠٠ مل', add: 180 }];
  var F = function (a, b) { return [['الخامة', a], ['العناية', b], ['الشحن', '٢-٣ أيام عمل']]; };
  var items = [
    { id: 1, name: 'فستان سهرة طويل', cat: 'women', price: 315, old: 450, tag: '-٣٠٪', tint: '#fbe9e4', art: ART.dress('#e07a5f'), rating: 5, desc: 'قصّة انسيابية بقماش ناعم يعطي إطلالة راقية في المناسبات.', facts: F('شيفون مبطّن', 'غسيل لطيف'), options: [{ label: 'المقاس', values: SIZE }] },
    { id: 2, name: 'حقيبة يد جلد', cat: 'bags', price: 280, tint: '#e5edf6', art: ART.bag('#3d5a80'), rating: 4, desc: 'حقيبة يد بجلد صناعي متين ومساحة مرتبة للأغراض اليومية.', facts: F('جلد صناعي', 'مسح بقماش مبلل'), options: [{ label: 'اللون', values: COLOR }] },
    { id: 3, name: 'عطر عود ملكي', cat: 'perfume', price: 520, old: 650, tag: 'جديد', tint: '#fbf1dc', art: ART.perfume('#c9812b'), rating: 5, desc: 'عود دافئ بلمسة عنبر، ثابت وفخم للمناسبات.', facts: [['النوع', 'عطر مركّز'], ['الثبات', '١٠ ساعات'], ['الشحن', '٢-٣ أيام عمل']], options: [{ label: 'الحجم', values: ML }] },
    { id: 4, name: 'ساعة كلاسيك', cat: 'watch', price: 390, tint: '#e3f1ea', art: ART.watch('#2f6f5a'), rating: 4, desc: 'ساعة أنيقة بتصميم بسيط تناسب الدوام والمناسبات.', facts: F('ستانلس مقاوم للصدأ', 'تجنّب الماء الساخن'), options: [{ label: 'السوار', values: STRAP }] },
    { id: 5, name: 'عباية كريب', cat: 'women', price: 360, tint: '#eceaf3', art: ART.abaya('#4a4a6a'), rating: 5, desc: 'عباية كريب بقصّة عملية وخامة لا تتجعد بسهولة.', facts: F('كريب ثقيل', 'غسيل لطيف'), options: [{ label: 'المقاس', values: SIZE }] },
    { id: 6, name: 'حقيبة ظهر عملية', cat: 'bags', price: 210, old: 260, tag: '-٢٠٪', tint: '#e8f0e3', art: ART.pack('#5f8f5a'), rating: 4, desc: 'حقيبة ظهر خفيفة بجيوب منظمة مناسبة للجامعة والسفر.', facts: F('قماش مقاوم للماء', 'مسح بقماش مبلل'), options: [{ label: 'اللون', values: COLOR }] },
    { id: 7, name: 'عطر ورد الطائف', cat: 'perfume', price: 290, tint: '#fde8ef', art: ART.perfume('#d46a8c'), rating: 4, desc: 'ورد طائفي منعش بلمسة مسك ناعمة.', facts: [['النوع', 'عطر'], ['الثبات', '٧ ساعات'], ['الشحن', '٢-٣ أيام عمل']], options: [{ label: 'الحجم', values: ML }] },
    { id: 8, name: 'ساعة رياضية', cat: 'watch', price: 450, tag: 'جديد', tint: '#e5edf6', art: ART.watch('#3d5a80'), rating: 5, desc: 'ساعة رياضية مقاومة للماء بسوار مريح للتمارين.', facts: F('سيليكون وستانلس', 'شطف بالماء العذب'), options: [{ label: 'السوار', values: STRAP }] },
    { id: 9, name: 'بوكس هدية فاخر', cat: 'gifts', price: 180, tint: '#fbe9e4', art: ART.gift('#e07a5f'), rating: 5, desc: 'علبة هدية مغلّفة جاهزة للمناسبات مع بطاقة تهنئة.', facts: [['المحتوى', 'عطر صغير + إكسسوار'], ['التغليف', 'مجاني'], ['الشحن', '٢-٣ أيام عمل']] }
  ];
  items.forEach(function (p) { p.sub = ''; });
  var heart = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 5.8-8 11-8 11z"/></svg>';
  var CATS = { women: 'ملابس نسائية', bags: 'حقائب وشنط', perfume: 'عطور', watch: 'ساعات', gifts: 'هدايا ومناسبات' };

  Kit.boot({
    key: 'lamsa', brand: 'لمسة', currency: 'ر.س', items: items, addLabel: 'أضف إلى السلة', shipping: { free: 200, fee: 20 }, cats: CATS,
    theme: { bg: '#ffffff', surface: '#f6faf9', ink: '#1b2430', mute: '#64707f', line: '#e8ecef', accent: '#0f766e', 'accent-ink': '#fff', radius: '14px', display: "'Tajawal', sans-serif" },
    nav: [{ label: 'الرئيسية', href: 'index.html' }, { label: 'التصنيفات', href: 'list.html' }, { label: 'العروض', href: 'list.html?sale=1' }, { label: 'من نحن', href: 'about.html' }],
    header: function (c) {
      var nav = c.nav.map(function (n) { return '<a' + (n.on ? ' class="is-active"' : '') + ' href="' + n.href + '">' + n.label + '</a>'; }).join('');
      return '<div class="topbar">شحن مجاني لكل الطلبات فوق ٢٠٠ ر.س</div><header class="header"><div class="container header__inner"><a class="logo" href="index.html">لمسة</a><nav class="nav" aria-label="القائمة الرئيسية">' + nav + '</nav>' +
        '<div class="header__tools"><form action="list.html"><input class="search" type="search" name="q" placeholder="ابحث عن منتج" aria-label="بحث"></form>' +
        '<a class="icon-btn" href="cart.html" aria-label="السلة"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6h15l-1.5 9h-12z"/><path d="M6 6L5 3H2"/><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/></svg><span class="count" data-cart-count>٠</span></a></div></div></header>';
    },
    footer: function () {
      var cats = Object.keys(CATS).slice(0, 3).map(function (k) { return '<li><a href="list.html?cat=' + k + '">' + CATS[k] + '</a></li>'; }).join('');
      return '<section class="newsletter"><div class="container newsletter__inner"><h2>اشترك واحصل على خصم ١٠٪ على أول طلب</h2><form data-subscribe novalidate><input type="email" name="email" placeholder="بريدك الإلكتروني" aria-label="البريد الإلكتروني"><button>اشترك</button></form></div></section>' +
        '<footer class="footer"><div class="container footer__grid"><div><a class="logo" href="index.html">لمسة</a><p>متجر إلكتروني عربي بتصميم عصري وتجربة شراء سهلة.</p><div class="pay"><span>مدى</span><span>VISA</span><span>Apple Pay</span></div></div>' +
        '<div><h4>التسوق</h4><ul>' + cats + '</ul></div><div><h4>المساعدة</h4><ul><li><a href="about.html">الشحن والتوصيل</a></li><li><a href="about.html">الاسترجاع</a></li><li><a href="about.html">الأسئلة الشائعة</a></li></ul></div>' +
        '<div><h4>عن المتجر</h4><ul><li><a href="about.html">من نحن</a></li><li><a href="about.html">تواصل معنا</a></li><li><a href="about.html">سياسة الخصوصية</a></li></ul></div></div><div class="footer__copy">جميع الحقوق محفوظة، لمسة ٢٠٢٦</div></footer>';
    },
    card: function (p) {
      var u = Kit.link.item(p);
      return '<article class="product"><div class="product__img" style="--tint:' + p.tint + '">' + (p.tag ? '<span class="badge' + (p.old ? '' : ' badge--new') + '">' + p.tag + '</span>' : '') +
        '<button class="wish" data-wish aria-label="أضف للمفضلة" aria-pressed="false">' + heart + '</button><a class="product__link" href="' + u + '" aria-label="' + p.name + '">' + p.art + '</a><button class="add-to-cart" data-add="' + p.id + '">أضف إلى السلة</button></div>' +
        '<div class="product__body"><h3><a href="' + u + '">' + p.name + '</a></h3><span class="product__cat">' + CATS[p.cat] + '</span><div class="stars">' + '★★★★★'.slice(0, p.rating) + '☆☆☆☆☆'.slice(0, 5 - p.rating) + '</div><div class="price"><strong>' + money(p.price) + '</strong>' + (p.old ? '<s>' + money(p.old) + '</s>' : '') + '</div></div></article>';
    },
    about: {
      title: 'عن لمسة', lead: 'نختار لك الأفضل بسعر عادل.',
      paragraphs: ['لمسة متجر عربي يجمع الأزياء والحقائب والعطور والساعات في مكان واحد بجودة مختارة بعناية.', 'نهتم بتجربة شراء سهلة: دفع آمن، توصيل سريع، واسترجاع بدون تعقيد.'],
      stats: [['٢٠٠٠+', 'عميلة سعيدة'], ['٢-٣ أيام', 'مدة التوصيل'], ['١٤ يوم', 'استرجاع سهل']],
      contact: 'واتساب ودعم متواصل طوال اليوم'
    }
  });
})();
