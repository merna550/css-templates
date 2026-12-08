/* عبير: بيانات المتجر + شكل الهيدر والبطاقة. المنطق كله في ../_kit/kit.js */
(function () {
  'use strict';
  var ar = Kit.ar, money = Kit.money;
  var SIZE = [{ name: '٣٠ مل', add: 0 }, { name: '٥٠ مل', add: 120 }, { name: '١٠٠ مل', add: 300 }];
  /* خمسة أشكال زجاجات بألوان قابلة للتغيير */
  var SHAPES = {
    a: function (b, e, c) { return '<rect x="28" y="4" width="24" height="18" rx="3" fill="' + c + '"/><rect x="8" y="26" width="64" height="98" rx="16" fill="' + b + '" stroke="' + e + '"/>'; },
    b: function (b, e, c) { return '<rect x="30" y="4" width="20" height="22" rx="10" fill="' + c + '"/><rect x="14" y="30" width="52" height="94" rx="26" fill="' + b + '" stroke="' + e + '"/>'; },
    c: function (b, e, c) { return '<rect x="26" y="4" width="28" height="14" fill="' + c + '"/><path d="M12 30h56l-6 94H18z" fill="' + b + '" stroke="' + e + '"/>'; },
    d: function (b, e, c) { return '<rect x="30" y="4" width="20" height="16" rx="2" fill="' + c + '"/><rect x="10" y="22" width="60" height="102" rx="6" fill="' + b + '" stroke="' + e + '"/>'; },
    e: function (b, e, c) { return '<circle cx="40" cy="12" r="9" fill="' + c + '"/><rect x="12" y="26" width="56" height="98" rx="28" fill="' + b + '" stroke="' + e + '"/>'; }
  };
  var bottle = function (k, b, c) { return '<svg viewBox="0 0 80 130" fill="none" aria-hidden="true">' + SHAPES[k](b, c, c) + '</svg>'; };
  var F = function (top, heart, base, hours) { return [['النوتة العليا', top], ['القلب', heart], ['القاعدة', base], ['الثبات', ar(hours) + ' ساعة']]; };

  var items = [
    { id: 1, name: 'عود ملكي', cat: 'oud', price: 520, sub: 'عود وعنبر', tag: 'الأكثر طلباً', art: bottle('a', '#3a2020', '#c9a35b'), desc: 'عود كمبودي معتّق مع لمسة عنبر دافئة، يترك أثراً يبقى في المكان بعد خروجك.', facts: F('زعفران', 'عود معتّق', 'عنبر ومسك', 10) },
    { id: 2, name: 'ليل الشرق', cat: 'musk', price: 380, sub: 'مسك وصندل', art: bottle('b', '#4a2a2a', '#e6d0a0'), desc: 'مسك ناعم فوق صندل كريمي، عطر مسائي هادئ يناسب السهرات.', facts: F('هيل', 'مسك أبيض', 'صندل', 8) },
    { id: 3, name: 'ورد الطائف', cat: 'floral', price: 290, old: 340, tag: 'خصم', sub: 'ورد وعنبر', art: bottle('c', '#3a2a1a', '#c9a35b'), desc: 'وردة طائفية مقطّرة بالطريقة التقليدية، منعشة وفيها دفء العنبر.', facts: F('ورد طائفي', 'ورد جوري', 'عنبر', 7) },
    { id: 4, name: 'عنبر أشهب', cat: 'musk', price: 610, sub: 'عنبر ومسك', art: bottle('d', '#2f1f2a', '#c9a35b'), desc: 'عنبر أشهب نادر مع مسك طيبة، فخم وثابت.', facts: F('بخور', 'عنبر أشهب', 'مسك', 12) },
    { id: 5, name: 'صندل مسائي', cat: 'musk', price: 340, sub: 'صندل وفانيلا', art: bottle('e', '#352015', '#e6d0a0'), desc: 'صندل ميسور مع فانيلا ناعمة، دافئ ومريح للاستخدام اليومي.', facts: F('هيل', 'صندل', 'فانيلا', 8) },
    { id: 6, name: 'عود كمبودي', cat: 'oud', price: 740, tag: 'جديد', sub: 'عود صافي', art: bottle('a', '#2a1c14', '#e6d0a0'), desc: 'عود صافي مركّز بدون إضافات، للذين يعرفون العود جيداً.', facts: F('خشب مدخّن', 'عود كمبودي', 'جلد', 14) },
    { id: 7, name: 'جوري دمشقي', cat: 'floral', price: 310, sub: 'ورد جوري', art: bottle('b', '#4a2030', '#e6d0a0'), desc: 'جوري دمشقي طازج مع قطرة عسل، أنثوي وحيوي.', facts: F('توت أحمر', 'جوري دمشقي', 'مسك أبيض', 6) },
    { id: 8, name: 'مسك الطهارة', cat: 'musk', price: 260, sub: 'مسك نقي', art: bottle('c', '#3a3030', '#c9a35b'), desc: 'مسك أبيض نقي وخفيف، يناسب الصباح والمناسبات الهادئة.', facts: F('حمضيات', 'مسك', 'خشب أبيض', 6) }
  ];
  items.forEach(function (p) { p.options = [{ label: 'الحجم', values: SIZE }]; });

  Kit.boot({
    key: 'abeer', brand: 'عبير', currency: 'ر.س', items: items, addLabel: 'أضف إلى السلة', shipping: { free: 500, fee: 30 },
    cats: { oud: 'عود', floral: 'ورد وزهور', musk: 'مسك وعنبر' },
    theme: { bg: '#17100f', surface: '#2a1717', ink: '#efe6d8', mute: '#a99b88', line: 'rgba(201,163,91,.25)', accent: '#c9a35b', 'accent-ink': '#17100f', radius: '4px', display: "'Amiri', serif" },
    nav: [{ label: 'الرئيسية', href: 'index.html' }, { label: 'المجموعات', href: 'list.html' }, { label: 'قصتنا', href: 'about.html' }],
    header: function (c) {
      var nav = c.nav.map(function (n) { return '<a href="' + n.href + '"' + (n.on ? ' aria-current="page"' : '') + '>' + n.label + '</a>'; }).join('');
      return '<header class="head"><div class="wrap head__row"><nav class="head__nav" aria-label="القائمة">' + nav + '</nav><a class="head__logo" href="index.html">عبير</a>' +
        '<div class="head__side"><a href="list.html">بحث</a><a href="about.html">تواصل</a><a href="cart.html">السلة (<span data-cart-count>٠</span>)</a></div></div></header>';
    },
    footer: function () {
      return '<footer class="foot"><div class="wrap"><a class="head__logo" href="index.html">عبير</a><ul><li><a href="about.html">الشحن والتوصيل</a></li><li><a href="about.html">الاسترجاع</a></li><li><a href="about.html">تواصل معنا</a></li><li><a href="about.html">سياسة الخصوصية</a></li></ul>جميع الحقوق محفوظة، عبير ٢٠٢٦</div></footer>';
    },
    card: function (p) {
      return '<article class="card"><a class="card__img" href="' + Kit.link.item(p) + '" aria-label="' + p.name + '">' + p.art + '</a><h3><a href="' + Kit.link.item(p) + '">' + p.name + '</a></h3><small>' + p.sub + '</small><div class="price">' + money(p.price) + '</div><button data-add="' + p.id + '">أضف إلى السلة</button></article>';
    },
    about: {
      title: 'قصة عبير', lead: 'ورشة صغيرة، وتركيبات تنضج على مهل.',
      paragraphs: ['بدأنا من ورشة صغيرة نمزج فيها الزيوت الطبيعية على مهل، ونترك كل تركيبة تنضج أسابيع قبل أن تصل إليك.', 'نختار المواد الخام من مزارعها مباشرة، ونرفض أي إضافات صناعية تقلل من ثبات العطر.'],
      stats: [['١٢', 'عاماً من الخبرة'], ['٤٠+', 'تركيبة حصرية'], ['٩٨٪', 'تقييمات إيجابية']],
      contact: 'نرد خلال يوم عمل واحد · الشحن خلال ٢-٣ أيام · استرجاع خلال ١٤ يوماً للعبوات المغلقة'
    }
  });
})();
