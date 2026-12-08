/* تِك: بيانات المتجر + شكل الهيدر والبطاقة. المنطق كله في ../_kit/kit.js */
(function () {
  'use strict';
  var money = Kit.money, ar = Kit.ar;
  var ART = {
    laptop: function (scr, body, base) { return '<svg viewBox="0 0 120 80" fill="none" aria-hidden="true"><rect x="14" y="6" width="92" height="56" rx="6" fill="' + body + '"/><rect x="20" y="12" width="80" height="44" rx="2" fill="' + scr + '"/><path d="M2 68h116l-8 8H10z" fill="' + base + '"/></svg>'; },
    phone: function (scr, body) { return '<svg viewBox="0 0 60 110" fill="none" aria-hidden="true"><rect x="4" y="4" width="52" height="102" rx="10" fill="' + body + '"/><rect x="9" y="12" width="42" height="86" rx="4" fill="' + scr + '"/></svg>'; },
    watch: function (scr, strap) { return '<svg viewBox="0 0 70 110" fill="none" aria-hidden="true"><rect x="18" y="2" width="34" height="106" rx="8" fill="' + strap + '"/><rect x="6" y="28" width="58" height="54" rx="14" fill="#1c2530"/><rect x="12" y="34" width="46" height="42" rx="8" fill="' + scr + '"/></svg>'; },
    audio: function (c) { return '<svg viewBox="0 0 100 100" fill="none" aria-hidden="true"><path d="M18 60V50a32 32 0 0164 0v10" stroke="' + c + '" stroke-width="8"/><rect x="10" y="56" width="20" height="32" rx="8" fill="' + c + '"/><rect x="70" y="56" width="20" height="32" rx="8" fill="' + c + '"/></svg>'; },
    charger: function (c) { return '<svg viewBox="0 0 100 100" fill="none" aria-hidden="true"><rect x="26" y="26" width="48" height="56" rx="10" fill="' + c + '"/><rect x="38" y="8" width="8" height="20" rx="2" fill="#9aa7b8"/><rect x="54" y="8" width="8" height="20" rx="2" fill="#9aa7b8"/><path d="M52 40l-10 16h8l-2 14 12-18h-8z" fill="#fff"/></svg>'; }
  };
  var STORAGE = [{ name: '٢٥٦ جيجا', add: 0 }, { name: '٥١٢ جيجا', add: 450 }, { name: '١ تيرا', add: 1100 }];
  var S = function (a) { return a.map(function (r) { return [r[0], r[1]]; }); };
  var items = [
    { id: 1, name: 'نوفا بوك برو ١٤', cat: 'laptop', price: 4420, old: 5200, tag: '-١٥٪', rating: [4.8, 214], stock: 'متوفر، يوصل خلال يومين', tint: '#e8edf5', art: ART.laptop('#4a90e2', '#1c2530', '#9aa7b8'), desc: 'لابتوب خفيف بأداء قوي وشاشة واضحة، يناسب العمل والدراسة والمونتاج الخفيف.', specs: ['رام ١٦ جيجا', 'شاشة ١٤ بوصة', 'بطارية ١٢ ساعة'], storage: true },
    { id: 2, name: 'أوريون جيمر ١٥', cat: 'laptop', price: 7990, tag: 'جديد', rating: [4.5, 148], stock: 'متوفر، آخر ٣ قطع', tint: '#fdeee7', art: ART.laptop('#ff5a1f', '#2a1d18', '#c4a99c'), desc: 'لابتوب ألعاب بكرت شاشة مخصص وتبريد قوي وشاشة سريعة.', specs: ['رام ٣٢ جيجا', 'كرت شاشة ٨ جيجا', 'شاشة ١٦٥ هرتز'], storage: true },
    { id: 3, name: 'فيكتور لايت ١٣', cat: 'laptop', price: 2950, rating: [4.3, 96], stock: 'متوفر، يوصل خلال ٣ أيام', tint: '#eaf4ec', art: ART.laptop('#2fb55f', '#16301f', '#9bbfa8'), desc: 'لابتوب اقتصادي خفيف الوزن للدراسة والمهام اليومية.', specs: ['رام ٨ جيجا', 'وزن ١٫١ كجم', 'شاشة ١٣ بوصة'], storage: true },
    { id: 4, name: 'نوفا فون ١٢', cat: 'phone', price: 2890, old: 3290, tag: '-١٢٪', rating: [4.7, 322], stock: 'متوفر، يوصل خلال يومين', tint: '#fdeee7', art: ART.phone('#ff5a1f', '#101418'), desc: 'جوال بكاميرا ممتازة وشحن سريع وشاشة سلسة.', specs: ['كاميرا ٥٠ ميجا', 'شحن ٦٥ واط', 'شاشة ٦٫٧ بوصة'], storage: true },
    { id: 5, name: 'أوريون إكس ٨', cat: 'phone', price: 990, rating: [4.2, 187], stock: 'متوفر', tint: '#e8edf5', art: ART.phone('#4a90e2', '#1c2530'), desc: 'جوال اقتصادي ببطارية تدوم يومين.', specs: ['بطارية ٥٠٠٠ مللي', 'رام ٤ جيجا', 'شاشة ٦٫٥ بوصة'], storage: true },
    { id: 6, name: 'ساعة فيكتور فِت', cat: 'watch', price: 340, tag: 'جديد', rating: [4.4, 211], stock: 'متوفر', tint: '#e8edf5', art: ART.watch('#4a90e2', '#9db4d6'), desc: 'ساعة ذكية لمتابعة الخطوات والنوم ونبض القلب.', specs: ['بطارية ٧ أيام', 'مقاومة للماء', 'شاشة AMOLED'] },
    { id: 7, name: 'سماعة نوفا بودز', cat: 'audio', price: 120, old: 160, tag: '-٢٥٪', rating: [4.6, 540], stock: 'متوفر', tint: '#eaf4ec', art: ART.audio('#1f7a3a'), desc: 'سماعة لاسلكية بصوت نقي وعزل ضوضاء جيد.', specs: ['بلوتوث ٥٫٣', 'بطارية ٢٨ ساعة', 'ميكروفون مدمج'] },
    { id: 8, name: 'سماعة أوريون برو', cat: 'audio', price: 560, rating: [4.8, 133], stock: 'متوفر، يوصل خلال يومين', tint: '#fdeee7', art: ART.audio('#ff5a1f'), desc: 'سماعة رأس بعزل ضوضاء فعّال وبطارية طويلة.', specs: ['عزل ضوضاء فعّال', 'بطارية ٤٠ ساعة', 'شحن سريع'] },
    { id: 9, name: 'شاحن سريع ٦٥ واط', cat: 'acc', price: 95, rating: [4.5, 402], stock: 'متوفر', tint: '#f2f3f5', art: ART.charger('#2b3746'), desc: 'شاحن صغير الحجم يشحن الجوال واللابتوب بسرعة.', specs: ['منفذين USB-C', 'حماية حرارية', 'ضمان سنتين'] }
  ];
  items.forEach(function (p) {
    p.sub = '';
    p.facts = [['التقييم', ar(p.rating[0].toFixed(1)) + ' من ٥ (' + ar(p.rating[1]) + ' تقييم)'], ['التوفر', p.stock]].concat(p.specs.map(function (s) { return ['مواصفة', s]; }));
    if (p.storage) p.options = [{ label: 'السعة', values: STORAGE }];
  });
  var stars = function (r) { var n = Math.round(r); return '★★★★★'.slice(0, n) + '☆☆☆☆☆'.slice(0, 5 - n); };
  var CATS = { laptop: 'لابتوبات', phone: 'جوالات', audio: 'سماعات', watch: 'ساعات ذكية', acc: 'إكسسوارات' };

  Kit.boot({
    key: 'tech', brand: 'تِك', currency: 'ر.س', items: items, addLabel: 'أضف إلى السلة', shipping: { free: 500, fee: 30 }, cats: CATS,
    theme: { bg: '#f2f3f5', surface: '#ffffff', ink: '#101418', mute: '#667085', line: '#e1e4e8', accent: '#ff5a1f', 'accent-ink': '#fff', radius: '16px', display: "'IBM Plex Sans Arabic', sans-serif", card: '100%', 'cols-m': '1' },
    nav: [{ label: 'الرئيسية', href: 'index.html' }, { label: 'المنتجات', href: 'list.html' }, { label: 'من نحن', href: 'about.html' }],
    header: function () {
      var menu = '<li><a href="list.html?sale=1">عروض اليوم</a></li>' + Object.keys(CATS).map(function (k) { return '<li><a href="list.html?cat=' + k + '">' + CATS[k] + '</a></li>'; }).join('');
      return '<header class="top"><div class="wrap top__row"><a class="top__logo" href="index.html">تِك<b>.</b></a>' +
        '<form class="top__search" action="list.html"><input type="search" name="q" placeholder="ابحث عن جوال، لابتوب، سماعة..." aria-label="بحث"><button>بحث</button></form>' +
        '<nav class="top__links" aria-label="روابط"><a href="about.html">تواصل معنا</a><a href="list.html?sale=1">العروض</a><a href="cart.html">السلة (<span data-cart-count>٠</span>)</a></nav></div></header>' +
        '<nav class="menu" aria-label="الأقسام"><div class="wrap"><ul>' + menu + '</ul></div></nav>';
    },
    footer: function () { return '<footer class="foot"><b>تِك.</b>أجهزة أصلية بضمان معتمد · <a href="about.html">تواصل معنا</a> · جميع الحقوق محفوظة ٢٠٢٦</footer>'; },
    card: function (p) {
      var u = Kit.link.item(p);
      return '<article class="prod"><a class="prod__img" href="' + u + '" style="--bg:' + p.tint + '" aria-label="' + p.name + '">' + (p.tag ? '<span class="prod__flag">' + p.tag + '</span>' : '') + p.art + '</a>' +
        '<div><h3><a href="' + u + '">' + p.name + '</a></h3><div class="rate"><b>' + stars(p.rating[0]) + '</b> ' + ar(p.rating[0].toFixed(1)) + ' (' + ar(p.rating[1]) + ' تقييم)</div><ul class="specs">' + p.specs.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul><span class="stock">' + p.stock + '</span></div>' +
        '<div class="buy">' + (p.old ? '<s>' + money(p.old) + '</s>' : '') + '<strong>' + money(p.price) + '</strong><small>شامل الضريبة</small><button data-add="' + p.id + '">أضف إلى السلة</button></div></article>';
    },
    about: {
      title: 'عن تِك', lead: 'أجهزة أصلية، وضمان حقيقي.',
      paragraphs: ['نبيع الجوالات واللابتوبات والسماعات من وكلاء معتمدين فقط، مع ضمان رسمي وفاتورة ضريبية.', 'فريق الدعم يساعدك في اختيار الجهاز المناسب لميزانيتك واستخدامك قبل الشراء.'],
      stats: [['٢٤ ساعة', 'شحن للمدن الكبرى'], ['٢ سنة', 'ضمان معتمد'], ['١٤ يوم', 'استبدال واسترجاع']],
      contact: 'خدمة العملاء يومياً من ٩ صباحاً حتى ١٠ مساءً'
    }
  });
})();
