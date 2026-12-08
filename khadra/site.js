/* خضرة: بيانات المتجر + شكل الهيدر والبطاقة. المنطق كله في ../_kit/kit.js */
(function () {
  'use strict';
  var money = Kit.money;
  var svg = function (inner) { return '<svg viewBox="0 0 60 60" aria-hidden="true">' + inner + '</svg>'; };
  var ART = {
    round: function (c, leaf) { return svg('<circle cx="30" cy="34" r="20" fill="' + c + '"/><path d="M30 14c0-6 6-8 10-6-2 5-6 7-10 6z" fill="' + (leaf || '#7fc241') + '"/>'); },
    leaf: function (c, v) { return svg('<ellipse cx="30" cy="34" rx="22" ry="18" fill="' + c + '"/><path d="M16 30c8-4 20-4 28 0" stroke="' + v + '" stroke-width="3" fill="none"/>'); },
    root: function (c) { return svg('<path d="M30 8c14 8 18 30 0 46C12 38 16 16 30 8z" fill="' + c + '"/><path d="M30 8c0-4 3-6 6-6" stroke="#7fc241" stroke-width="4" stroke-linecap="round" fill="none"/>'); },
    berry: function (c, h) { return svg('<circle cx="30" cy="32" r="20" fill="' + c + '"/><circle cx="23" cy="26" r="4" fill="' + h + '"/>'); },
    jar: function (c) { return svg('<rect x="14" y="14" width="32" height="8" rx="3" fill="#8a6a2f"/><rect x="10" y="22" width="40" height="32" rx="10" fill="' + c + '"/><rect x="18" y="32" width="24" height="12" rx="3" fill="#fff6d8"/>'); },
    bottle: function (c) { return svg('<rect x="24" y="4" width="12" height="10" rx="2" fill="#4aa3df"/><path d="M20 14h20l4 12v26a4 4 0 01-4 4H20a4 4 0 01-4-4V26z" fill="' + c + '"/>'); }
  };
  var F = function (src, unit, when) { return [['المصدر', src], ['الوحدة', unit], ['القطف', when]]; };
  var items = [
    { id: 1, name: 'طماطم عضوية', cat: 'fruit', price: 12, old: 14, tag: 'خصم ١٥٪', sub: 'الكيلو · مزرعة الواحة', tint: '#ffe6df', art: ART.round('#ff6b4a'), desc: 'طماطم حمراء ناضجة على الشجرة، طعمها حلو وقوامها متماسك للسلطة والطبخ.', facts: F('مزرعة الواحة', 'كيلو', 'صباح التوصيل') },
    { id: 2, name: 'خس رومين', cat: 'leafy', price: 7, tag: 'عضوي', sub: 'الحبة · مزرعة الواحة', tint: '#eaf5dc', art: ART.leaf('#8bc34a', '#5f9a2c'), desc: 'خس مقرمش بورق أخضر غامق، مثالي للسلطات والساندويتشات.', facts: F('مزرعة الواحة', 'حبة', 'صباح التوصيل') },
    { id: 3, name: 'جزر بلدي', cat: 'root', price: 9, sub: 'الكيلو · مزرعة النيل', tint: '#fff0d9', art: ART.root('#ff9f1c'), desc: 'جزر حلو ومقرمش بدون مبيدات، يناسب العصير والطبخ والتسالي.', facts: F('مزرعة النيل', 'كيلو', 'اليوم السابق') },
    { id: 4, name: 'توت بري', cat: 'berry', price: 28, tag: 'موسمي', sub: 'علبة ٢٥٠ جم', tint: '#f3e4f7', art: ART.berry('#b14ac9', '#d58be6'), desc: 'توت بري طازج غني بمضادات الأكسدة، مناسب للعصائر والحلويات.', facts: F('مزارع الشمال', 'علبة ٢٥٠ جم', 'صباح التوصيل') },
    { id: 5, name: 'تفاح أحمر', cat: 'fruit', price: 16, sub: 'الكيلو · مزرعة الجبل', tint: '#ffe3e0', art: ART.round('#d94141'), desc: 'تفاح أحمر قرمشي وحلو بدون شمع صناعي.', facts: F('مزرعة الجبل', 'كيلو', 'اليوم السابق') },
    { id: 6, name: 'سبانخ طازجة', cat: 'leafy', price: 6, sub: 'الربطة · مزرعة النيل', tint: '#e3f1d5', art: ART.leaf('#4f9d3a', '#2f6e22'), desc: 'سبانخ ورقها ناعم وخالٍ من الرمل، جاهزة للطبخ والسلطة.', facts: F('مزرعة النيل', 'ربطة', 'صباح التوصيل') },
    { id: 7, name: 'بطاطا حلوة', cat: 'root', price: 11, sub: 'الكيلو · مزرعة الواحة', tint: '#fbe7d4', art: ART.root('#d9792b'), desc: 'بطاطا حلوة سكرية للشوي والفرن والمهروس.', facts: F('مزرعة الواحة', 'كيلو', 'اليوم السابق') },
    { id: 8, name: 'فراولة', cat: 'berry', price: 24, old: 30, tag: 'خصم ٢٠٪', sub: 'علبة ٥٠٠ جم', tint: '#ffe0e4', art: ART.berry('#e5384f', '#ff9aa8'), desc: 'فراولة حمراء حلوة بعبوة تحميها من الكدمات.', facts: F('مزارع الشمال', 'علبة ٥٠٠ جم', 'صباح التوصيل') },
    { id: 9, name: 'عسل سدر', cat: 'honey', price: 85, sub: 'برطمان ٥٠٠ جم', tint: '#fff2cf', art: ART.jar('#e7a52a'), desc: 'عسل سدر طبيعي غير مبستر، كثيف الطعم وغني بالفوائد.', facts: F('مناحل الجنوب', 'برطمان ٥٠٠ جم', 'موسم الربيع') },
    { id: 10, name: 'لبن رايب', cat: 'dairy', price: 10, sub: 'عبوة لتر', tint: '#e2f0fa', art: ART.bottle('#f4f8fb'), desc: 'لبن رايب كامل الدسم من مزرعة أبقار محلية.', facts: F('مزرعة الندى', 'لتر', 'صباح التوصيل') }
  ];

  Kit.boot({
    key: 'khadra', brand: 'خضرة', currency: 'ر.س', items: items, addLabel: 'أضف إلى السلة', shipping: { free: 100, fee: 15 },
    cats: { fruit: 'فاكهة', leafy: 'خضار ورقية', root: 'جذور', berry: 'توت', honey: 'عسل ومكسرات', dairy: 'ألبان' },
    theme: { bg: '#fffbea', surface: '#ffffff', ink: '#1d2b1e', mute: '#5f705f', line: '#e4ebd3', accent: '#2f7d32', 'accent-ink': '#fff', radius: '18px', display: "'Baloo Bhaijaan 2', 'Tajawal', sans-serif" },
    nav: [{ label: 'الرئيسية', href: 'index.html' }, { label: 'المنتجات', href: 'list.html' }, { label: 'من نحن', href: 'about.html' }],
    header: function () {
      return '<header class="bar"><a class="bar__logo" href="index.html"><i></i>خضرة</a><form class="bar__search" action="list.html"><input type="search" name="q" placeholder="دوّر على خضار أو فاكهة" aria-label="بحث"></form>' +
        '<a class="bar__cart" href="cart.html" aria-label="السلة"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6h15l-1.5 9h-12z"/><path d="M6 6L5 3H2"/><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/></svg><span>السلة</span> <b data-cart-count>٠</b></a></header>';
    },
    footer: function () {
      return '<footer class="foot"><b>خضرة</b><a href="about.html">من نحن</a> · <a href="about.html">تواصل معنا</a><br>طازج من الأرض لبيتك · جميع الحقوق محفوظة ٢٠٢٦</footer>' +
        '<a class="cartbar" href="cart.html"><span><b data-cart-count>٠</b> منتجات في السلة</span><span><b data-cart-total></b> ←</span></a>';
    },
    card: function (p) {
      var u = Kit.link.item(p);
      return '<article class="item" data-scope><a class="item__img" href="' + u + '" style="--bg:' + p.tint + '" aria-label="' + p.name + '">' + (p.tag ? '<span class="tag' + (p.old ? ' tag--sale' : '') + '">' + p.tag + '</span>' : '') + p.art + '</a>' +
        '<h3><a href="' + u + '">' + p.name + '</a></h3><small>' + p.sub + '</small><div class="item__foot"><span class="item__price">' + money(p.price) + '</span>' +
        '<div class="qty"><button data-step="-1" aria-label="نقص">−</button><output>١</output><button data-step="1" aria-label="زيادة">+</button></div></div><button class="item__add" data-add="' + p.id + '">أضف للسلة</button></article>';
    },
    about: {
      title: 'عن خضرة', lead: 'من المزرعة إلى باب بيتك في نفس اليوم.',
      paragraphs: ['نتعاون مع مزارع عضوية صغيرة، ونقطف طلبك صباح التوصيل نفسه بدون مبيدات وبدون وسطاء.', 'نغلّف بعبوات قابلة للتدوير، ونوصّل في نفس اليوم لحد الباب.'],
      stats: [['٣٠+', 'مزرعة شريكة'], ['٢٤ ساعة', 'من القطف للباب'], ['٩٧٪', 'رضا العملاء']],
      contact: 'التوصيل يومياً من ٧ صباحاً حتى ٩ مساءً'
    }
  });
})();
