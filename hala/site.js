/* حلا: بيانات المتجر + شكل الهيدر والبطاقة. المنطق كله في ../_kit/kit.js */
(function () {
  'use strict';
  var money = Kit.money;
  var ART = {
    cupcake: function (b, t) { return '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M14 52h72l-8 36H22z" fill="' + b + '"/><path d="M14 52c4-26 68-26 72 0z" fill="' + t + '"/><circle cx="50" cy="22" r="8" fill="' + b + '"/></svg>'; },
    cookie: function (c) { return '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="52" r="38" fill="' + c + '"/><circle cx="36" cy="42" r="6" fill="#4a2c2a"/><circle cx="62" cy="36" r="5" fill="#4a2c2a"/><circle cx="58" cy="64" r="7" fill="#4a2c2a"/><circle cx="34" cy="66" r="4" fill="#4a2c2a"/></svg>'; },
    baklava: function (c) { return '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M10 40l40-24 40 24-40 44z" fill="' + c + '"/><path d="M10 40l40 14 40-14" stroke="#fff6ec" stroke-width="3" fill="none"/><circle cx="50" cy="52" r="6" fill="#ffc9d6"/></svg>'; },
    cake: function (b, t) { return '<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="12" y="46" width="76" height="40" rx="10" fill="' + b + '"/><path d="M12 56c8 10 14 10 22 0s14 10 22 0 14 10 22 0 10 6 10 0v-6H12z" fill="' + t + '"/><rect x="47" y="26" width="6" height="20" rx="2" fill="#fff"/><circle cx="50" cy="22" r="5" fill="#e9a15a"/></svg>'; },
    cup: function (c) { return '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M24 34h46v28a20 20 0 01-20 20h-6a20 20 0 01-20-20z" fill="' + c + '"/><path d="M70 40h8a10 10 0 010 20h-8" stroke="' + c + '" stroke-width="6" fill="none"/><path d="M38 24c-4-6 4-8 0-14M52 24c-4-6 4-8 0-14" stroke="#4a2c2a" stroke-width="3" fill="none" stroke-linecap="round" opacity=".5"/></svg>'; },
    box: function (c) { return '<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="14" y="40" width="72" height="46" rx="8" fill="' + c + '"/><rect x="10" y="30" width="80" height="14" rx="5" fill="#4a2c2a"/><rect x="45" y="30" width="10" height="56" fill="#ffc9d6"/></svg>'; }
  };
  var F = function (w, t) { return [['الوزن', w], ['التحضير', t], ['الطزاجة', 'يُخبز يومياً']]; };
  var items = [
    { id: 1, name: 'كب كيك فراولة', cat: 'cake', price: 12, tint: '#ffe0e8', art: ART.cupcake('#e0476f', '#ffc9d6'), ing: ['دقيق، زبدة، بيض', 'كريمة فراولة طبيعية', 'بدون ألوان صناعية'], desc: 'كب كيك طري بكريمة فراولة طبيعية وتزيين بسيط.', facts: F('٩٠ جم', 'صباح اليوم'), options: [{ label: 'العدد', values: [{ name: 'قطعة', add: 0 }, { name: '٦ قطع', add: 54 }] }] },
    { id: 2, name: 'كوكيز شوكولاتة', cat: 'cookie', price: 8, tint: '#ffefd6', art: ART.cookie('#e9a15a'), ing: ['شوكولاتة بلجيكية ٧٠٪', 'سكر بني وزبدة', 'خبز طازج كل ساعتين'], desc: 'كوكيز مقرمش من الحواف وطري من الداخل بقطع شوكولاتة كبيرة.', facts: F('٦٠ جم', 'كل ساعتين'), options: [{ label: 'العدد', values: [{ name: 'قطعة', add: 0 }, { name: '٦ قطع', add: 36 }, { name: '١٢ قطعة', add: 80 }] }] },
    { id: 3, name: 'بقلاوة بالفستق', cat: 'oriental', price: 35, tint: '#dff3e9', art: ART.baklava('#4aa88a'), ing: ['فستق حلبي', 'عجينة رقيقة بالسمن', 'قطر خفيف الحلاوة'], desc: 'بقلاوة هشة بالفستق الحلبي وقطر خفيف لا يطغى على الطعم.', facts: F('٢٥٠ جم', 'صباح اليوم'), options: [{ label: 'الوزن', values: [{ name: '٢٥٠ جم', add: 0 }, { name: '٥٠٠ جم', add: 30 }] }] },
    { id: 4, name: 'كيكة الشوكولاتة', cat: 'cake', price: 85, old: 100, tag: 'خصم', tint: '#f1e0d8', art: ART.cake('#4a2c2a', '#e9a15a'), ing: ['كاكاو داكن', 'كريمة غاناش', 'بدون مواد حافظة'], desc: 'كيكة شوكولاتة غنية بطبقات من الغاناش، تكفي ٦-٨ أشخاص.', facts: F('١٫٢ كجم', 'تُجهّز خلال ٣ ساعات'), options: [{ label: 'الحجم', values: [{ name: 'وسط', add: 0 }, { name: 'كبير', add: 45 }] }] },
    { id: 5, name: 'تشيز كيك التوت', cat: 'cake', price: 38, tag: 'جديد', tint: '#f3e4f7', art: ART.cake('#f6dfe8', '#b14ac9'), ing: ['جبنة كريمية', 'صوص توت بري', 'قاعدة بسكويت زبدة'], desc: 'تشيز كيك ناعم بصوص التوت المنعش، يُقدّم باردًا.', facts: F('١٨٠ جم', 'صباح اليوم') },
    { id: 6, name: 'قهوة مختصة', cat: 'coffee', price: 18, tint: '#e9dccf', art: ART.cup('#4a2c2a'), ing: ['حبوب مختصة محمصة طازجة', 'ماء مفلتر', 'بدون سكر مضاف'], desc: 'قهوة مختصة بتحميص متوسط، نكهتها متوازنة وخفيفة الحموضة.', facts: F('٢٤٠ مل', 'دقيقتان'), options: [{ label: 'الحجم', values: [{ name: 'وسط', add: 0 }, { name: 'كبير', add: 4 }] }] },
    { id: 7, name: 'آيس لاتيه', cat: 'coffee', price: 16, tint: '#e6efe9', art: ART.cup('#4aa88a'), ing: ['إسبريسو مضاعف', 'حليب بارد', 'ثلج'], desc: 'لاتيه بارد منعش بإسبريسو مضاعف.', facts: F('٣٥٠ مل', 'دقيقتان') },
    { id: 8, name: 'بوكس حلا للهدايا', cat: 'gift', price: 120, tag: 'هدية', tint: '#ffe0e8', art: ART.box('#e0476f'), ing: ['٦ كب كيك', '٦ كوكيز', 'بطاقة تهنئة'], desc: 'علبة هدية بتشكيلة من أطيب ما عندنا مع بطاقة تهنئة.', facts: F('٧٠٠ جم', 'تُجهّز خلال ٣ ساعات') }
  ];
  var CATS = { cake: 'كيك', cookie: 'كوكيز', oriental: 'حلويات شرقية', coffee: 'قهوة', gift: 'هدايا' };
  items.forEach(function (p) { p.sub = ''; });

  Kit.boot({
    key: 'hala', brand: 'حلا', currency: 'ر.س', items: items, addLabel: 'أضيفي للسلة', shipping: { free: 100, fee: 15 }, cats: CATS,
    theme: { bg: '#fff6ec', surface: '#ffffff', ink: '#4a2c2a', mute: '#8a6a63', line: '#f0dcc8', accent: '#e0476f', 'accent-ink': '#fff', radius: '20px', display: "'Lalezar', 'Tajawal', sans-serif", card: '240px' },
    nav: [{ label: 'كيك', href: 'list.html?cat=cake' }, { label: 'كوكيز', href: 'list.html?cat=cookie' }, { label: 'قهوة', href: 'list.html?cat=coffee' }, { label: 'هدايا', href: 'list.html?cat=gift' }],
    header: function (c) {
      var nav = c.nav.map(function (n) { return '<a href="' + n.href + '"' + (n.on ? ' aria-current="page"' : '') + '>' + n.label + '</a>'; }).join('');
      return '<header class="head"><a class="head__logo" href="index.html">حلا</a><nav aria-label="القائمة">' + nav + '<a href="about.html">من نحن</a></nav><a class="head__cart" href="cart.html">السلة (<span data-cart-count>٠</span>)</a></header>';
    },
    footer: function () { return '<footer class="foot">حلا · نفتح يومياً من ٨ صباحاً حتى ١٢ مساءً · <a href="about.html">تواصلي معنا</a> · جميع الحقوق محفوظة ٢٠٢٦</footer>'; },
    card: function (p) {
      var u = Kit.link.item(p);
      return '<article class="flip" tabindex="0"><div class="flip__in"><a class="face face--front" href="' + u + '" style="--bg:' + p.tint + '" aria-label="' + p.name + '">' + p.art + '<h3>' + p.name + '</h3><span class="price">' + money(p.price) + '</span></a>' +
        '<div class="face face--back"><h3>المكونات</h3><ul>' + p.ing.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul><button data-add="' + p.id + '">أضف للسلة</button><a class="face__more" href="' + u + '">التفاصيل</a></div></div></article>';
    },
    about: {
      title: 'عن حلا', lead: 'حلاوة تتحضّر الصبح وتوصلك دافئة.',
      paragraphs: ['مخبزنا صغير ويشتغل كل يوم من الفجر، وكل الوصفات بزبدة طبيعية وبدون مواد حافظة.', 'نوصّل داخل المدينة خلال ساعتين، ونجهّز طلبات المناسبات قبلها بيوم.'],
      stats: [['٨ ص', 'نفتح يومياً'], ['٢ ساعة', 'مدة التوصيل'], ['٠', 'مواد حافظة']],
      contact: 'للطلبات الكبيرة والمناسبات اطلبي قبلها بـ ٢٤ ساعة'
    }
  });
})();
