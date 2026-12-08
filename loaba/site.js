/* لُعبة: بيانات المتجر + شكل الهيدر والبطاقة. المنطق كله في ../_kit/kit.js */
(function () {
  'use strict';
  var money = Kit.money;
  var ART = {
    blocks: function () { return '<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="14" y="40" width="72" height="46" rx="8" fill="#ff6b6b"/><rect x="14" y="40" width="72" height="14" fill="#263159"/><rect x="26" y="20" width="22" height="22" rx="4" fill="#ffd23f"/><rect x="52" y="14" width="22" height="28" rx="4" fill="#5bc0ff"/></svg>'; },
    robot: function (c) { return '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="34" r="22" fill="' + c + '"/><circle cx="42" cy="30" r="3" fill="#263159"/><circle cx="58" cy="30" r="3" fill="#263159"/><path d="M40 42q10 8 20 0" stroke="#263159" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="30" y="56" width="40" height="32" rx="14" fill="' + c + '"/></svg>'; },
    car: function () { return '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M14 70h72l-6-26H34z" fill="#ffd23f"/><circle cx="32" cy="76" r="10" fill="#263159"/><circle cx="68" cy="76" r="10" fill="#263159"/><rect x="48" y="30" width="26" height="16" rx="3" fill="#ff6b6b"/></svg>'; },
    puzzle: function (c) { return '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M10 50h28V32h24v18h28v24H62v18H38V74H10z" fill="' + c + '"/><circle cx="50" cy="60" r="6" fill="#fff"/></svg>'; },
    rattle: function (c) { return '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="34" r="24" fill="' + c + '"/><rect x="45" y="56" width="10" height="32" rx="5" fill="#263159"/><circle cx="42" cy="30" r="5" fill="#fff" opacity=".6"/></svg>'; },
    ball: function (c) { return '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="52" r="34" fill="' + c + '"/><path d="M20 40c20 8 40 8 60 0M20 64c20-8 40-8 60 0" stroke="#fff" stroke-width="5" fill="none" opacity=".7"/></svg>'; },
    cards: function (c) { return '<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="12" y="24" width="38" height="52" rx="6" fill="' + c + '"/><rect x="38" y="20" width="38" height="52" rx="6" fill="#fff" stroke="#263159" stroke-width="4"/><circle cx="57" cy="46" r="8" fill="' + c + '"/></svg>'; },
    flask: function (c) { return '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M40 12h20v26l22 42a8 8 0 01-7 12H25a8 8 0 01-7-12l22-42z" fill="' + c + '"/><path d="M30 70h40" stroke="#fff" stroke-width="5" opacity=".7"/></svg>'; }
  };
  var F = function (age, kind) { return [['العمر', age], ['النوع', kind], ['السلامة', 'مواد آمنة وخالية من BPA']]; };
  var items = [
    { id: 1, name: 'مكعبات البناء', cat: 'pre', price: 65, sub: '٣+ سنوات · ٥٠ قطعة', tint: '#ffe4e4', art: ART.blocks(), desc: 'مكعبات ملونة بزوايا ناعمة لبناء الأبراج والبيوت وتنمية الخيال.', facts: F('٣+ سنوات', 'بناء وتركيب') },
    { id: 2, name: 'روبوت صغير', cat: 'mid', price: 120, old: 150, tag: '-٢٠٪', sub: '٦+ سنوات · يتحرك', tint: '#d9f7ef', art: ART.robot('#3ddbb4'), desc: 'روبوت يتحرك ويضيء ويغني، يعمل ببطاريتين.', facts: F('٦+ سنوات', 'إلكتروني'), options: [{ label: 'اللون', values: ['أخضر', 'أزرق', 'برتقالي'] }] },
    { id: 3, name: 'سيارة سباق', cat: 'pre', price: 95, sub: '٤+ سنوات · بالريموت', tint: '#fff3c4', art: ART.car(), desc: 'سيارة سباق سريعة بريموت كنترول ومدى تحكم ٢٠ متراً.', facts: F('٤+ سنوات', 'ريموت كنترول') },
    { id: 4, name: 'لغز الأشكال', cat: 'pre', price: 45, sub: '٥+ سنوات · ٦٠ قطعة', tint: '#dff1ff', art: ART.puzzle('#5bc0ff'), desc: 'لغز أشكال يعلّم الأطفال التركيز وحل المشكلات.', facts: F('٥+ سنوات', 'ألغاز') },
    { id: 5, name: 'خشخيشة ملونة', cat: 'toddler', price: 25, sub: '٠-٢ سنة · آمنة للفم', tint: '#fff3c4', art: ART.rattle('#ffd23f'), desc: 'خشخيشة خفيفة ذات صوت لطيف تناسب اليد الصغيرة.', facts: F('٠-٢ سنة', 'ألعاب رضع') },
    { id: 6, name: 'كرة ناعمة', cat: 'toddler', price: 30, tag: 'جديد', sub: '٠-٢ سنة · قماش ناعم', tint: '#dff1ff', art: ART.ball('#5bc0ff'), desc: 'كرة قماشية ناعمة بخيوط ملونة للمس والزحف.', facts: F('٠-٢ سنة', 'ألعاب رضع') },
    { id: 7, name: 'لعبة الذاكرة', cat: 'mid', price: 55, sub: '٦+ سنوات · ٤٠ بطاقة', tint: '#ffe4e4', art: ART.cards('#ff6b6b'), desc: 'لعبة بطاقات تقوّي الذاكرة والانتباه، تُلعب مع العائلة.', facts: F('٦+ سنوات', 'ألعاب جماعية') },
    { id: 8, name: 'مجموعة العلوم', cat: 'big', price: 140, tag: 'جديد', sub: '٩+ سنوات · ١٥ تجربة', tint: '#d9f7ef', art: ART.flask('#3ddbb4'), desc: 'مجموعة تجارب علمية آمنة مع دليل مصوّر خطوة بخطوة.', facts: F('٩+ سنوات', 'تعليمية') },
    { id: 9, name: 'لعبة ذكاء ٩+', cat: 'big', price: 90, old: 110, tag: '-٢٠٪', sub: '٩+ سنوات · لاعبان', tint: '#fff3c4', art: ART.puzzle('#ffd23f'), desc: 'لعبة استراتيجية سريعة تنمي التفكير المنطقي.', facts: F('٩+ سنوات', 'ذكاء واستراتيجية') }
  ];
  var CATS = { toddler: '٠-٢ سنة', pre: '٣-٥ سنوات', mid: '٦-٨ سنوات', big: '٩+ سنوات' };

  Kit.boot({
    key: 'loaba', brand: 'لُعبة', currency: 'ر.س', items: items, addLabel: 'أضف للسلة', shipping: { free: 150, fee: 20 }, cats: CATS,
    theme: { bg: '#fffdf6', surface: '#ffffff', ink: '#263159', mute: '#5d6683', line: '#e5e0d0', accent: '#ff6b6b', 'accent-ink': '#fff', radius: '22px', display: "'Changa', 'Tajawal', sans-serif" },
    nav: [{ label: 'ألعاب', href: 'list.html' }, { label: 'عروض', href: 'list.html?sale=1' }, { label: 'من نحن', href: 'about.html' }],
    header: function (c) {
      var logo = 'لعبـة'.split('').map(function (ch, i) { return '<span style="--i:' + i + '">' + ch + '</span>'; }).join('');
      var nav = c.nav.map(function (n) { return '<a class="pill" href="' + n.href + '">' + n.label + '</a>'; }).join('');
      return '<header class="head"><a class="head__logo" href="index.html" aria-label="لعبة">' + logo + '</a><nav aria-label="القائمة">' + nav + '<a class="pill" href="cart.html">السلة (<span data-cart-count>٠</span>)</a></nav></header>';
    },
    footer: function () { return '<footer class="foot">لُعبة · شحن سريع وضمان استبدال ١٤ يوم · <a href="about.html">تواصلي معنا</a> · جميع الحقوق محفوظة ٢٠٢٦</footer>'; },
    card: function (p) {
      var u = Kit.link.item(p);
      return '<article class="card reveal"><a class="card__img" href="' + u + '" style="--bg:' + p.tint + '" aria-label="' + p.name + '">' + p.art + '</a><h3><a href="' + u + '">' + p.name + '</a></h3><small>' + p.sub + '</small><span class="price">' + money(p.price) + '</span><button class="btn" data-add="' + p.id + '">أضف للسلة</button></article>';
    },
    about: {
      title: 'عن لُعبة', lead: 'ألعاب آمنة تكبّر مع طفلك.',
      paragraphs: ['نختار ألعاباً آمنة وتعليمية بمواد خالية من المواد الضارة، ونجرّبها مع الأطفال قبل عرضها.', 'لو ما أعجبت اللعبة طفلك، تقدرين تستبدليها خلال ١٤ يوم.'],
      stats: [['١٤ يوم', 'ضمان استبدال'], ['٣٠٠+', 'لعبة متنوعة'], ['٤', 'فئات عمرية']],
      contact: 'نرد على الأسئلة والتوصيات حسب عمر الطفل'
    }
  });
})();
