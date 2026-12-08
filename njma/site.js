/* نجمة: بيانات المتجر + شكل الهيدر والبطاقة. المنطق كله في ../_kit/kit.js */
(function () {
  'use strict';
  var money = Kit.money;
  var ART = {
    ring: function (m, g) { return '<svg viewBox="0 0 100 100" fill="none" aria-hidden="true"><circle cx="50" cy="58" r="28" stroke="' + m + '" stroke-width="8"/><path d="M50 14l12 14-12 12-12-12z" fill="' + g + '"/></svg>'; },
    necklace: function (m, g) { return '<svg viewBox="0 0 100 100" fill="none" aria-hidden="true"><path d="M16 30c0 40 68 40 68 0" stroke="' + m + '" stroke-width="5"/><circle cx="50" cy="66" r="12" fill="' + g + '"/><circle cx="50" cy="66" r="5" fill="' + m + '"/></svg>'; },
    bracelet: function (m, g) { return '<svg viewBox="0 0 100 100" fill="none" aria-hidden="true"><ellipse cx="50" cy="50" rx="36" ry="22" stroke="' + m + '" stroke-width="7"/><ellipse cx="50" cy="50" rx="36" ry="22" stroke="' + g + '" stroke-width="2" stroke-dasharray="3 7"/></svg>'; },
    earring: function (m, g) { return '<svg viewBox="0 0 100 100" fill="none" aria-hidden="true"><circle cx="50" cy="16" r="6" stroke="' + m + '" stroke-width="3"/><path d="M50 22v14M50 36l-13 26 13 22 13-22z" stroke="' + m + '" stroke-width="4" stroke-linejoin="round"/><path d="M50 36l-13 26h26z" fill="' + g + '" opacity=".85"/></svg>'; }
  };
  var ROSE = '#e8b4a0', CHAMP = '#f6e3c8', SILVER = '#cfd3e0';
  var RING = [{ name: '٦', add: 0 }, { name: '٧', add: 0 }, { name: '٨', add: 0 }, { name: '٩', add: 0 }];
  var LEN = [{ name: '٤٠ سم', add: 0 }, { name: '٤٥ سم', add: 20 }, { name: '٥٠ سم', add: 40 }];
  var BR = [{ name: 'صغير', add: 0 }, { name: 'وسط', add: 0 }, { name: 'كبير', add: 0 }];
  var F = function (m, c) { return [['الخامة', m], ['العناية', c], ['الضمان', 'ستة أشهر ضد العيوب']]; };
  var items = [
    { id: 1, name: 'خاتم سوليتير', cat: 'ring', price: 480, sub: 'ذهب وردي ١٨ قيراط', tag: 'الأكثر طلباً', art: ART.ring(ROSE, CHAMP), desc: 'خاتم بحجر مركزي يلمع بهدوء، يناسب الخطوبة والهدايا.', facts: F('ذهب وردي ١٨ قيراط', 'امسحيه بقماش ناعم'), options: [{ label: 'المقاس', values: RING }] },
    { id: 2, name: 'قلادة هلال', cat: 'necklace', price: 320, sub: 'فضة مطلية بالذهب', art: ART.necklace(ROSE, CHAMP), desc: 'قلادة رقيقة بتصميم هلال وحبة لؤلؤ صغيرة تناسب كل يوم.', facts: F('فضة ٩٢٥ مطلية بالذهب', 'تجنبي العطر مباشرة'), options: [{ label: 'الطول', values: LEN }] },
    { id: 3, name: 'سوار الندى', cat: 'bracelet', price: 210, sub: 'ستانلس مضاد للصدأ', art: ART.bracelet(ROSE, CHAMP), desc: 'سوار ناعم بتفاصيل منقّطة، خفيف ولا يسبب حساسية.', facts: F('ستانلس مضاد للصدأ', 'مقاوم للماء'), options: [{ label: 'القياس', values: BR }] },
    { id: 4, name: 'قرط ماسة', cat: 'earring', price: 260, sub: 'زركون مشغول يدوياً', art: ART.earring(ROSE, CHAMP), desc: 'قرط متدلٍّ بحجر زركون يلمع من كل زاوية.', facts: F('زركون وفضة', 'احفظيه في علبته') },
    { id: 5, name: 'خاتم الوعد', cat: 'ring', price: 340, old: 420, tag: 'خصم', sub: 'فضة مطلية', art: ART.ring(SILVER, '#ffffff'), desc: 'خاتم بسيط بخط ناعم، يناسب التكديس مع غيره.', facts: F('فضة مطلية', 'امسحيه بقماش ناعم'), options: [{ label: 'المقاس', values: RING }] },
    { id: 6, name: 'قلادة نجمة', cat: 'necklace', price: 390, tag: 'جديد', sub: 'ذهب وردي مطلي', art: ART.necklace(CHAMP, ROSE), desc: 'قلادة بنجمة صغيرة تلمع بهدوء تحت الضوء.', facts: F('ذهب وردي مطلي', 'تجنبي العطر مباشرة'), options: [{ label: 'الطول', values: LEN }] },
    { id: 7, name: 'سوار اللؤلؤ', cat: 'bracelet', price: 280, sub: 'لؤلؤ صناعي فاخر', art: ART.bracelet(CHAMP, '#ffffff'), desc: 'سوار لؤلؤ ناعم للمناسبات الهادئة.', facts: F('لؤلؤ صناعي وفضة', 'بعيداً عن الماء'), options: [{ label: 'القياس', values: BR }] },
    { id: 8, name: 'قرط الهلال', cat: 'earring', price: 190, sub: 'فضة مطلية بالذهب', art: ART.earring(CHAMP, ROSE), desc: 'قرط بشكل هلال صغير يناسب الإطلالات البسيطة.', facts: F('فضة مطلية بالذهب', 'احفظيه في علبته') }
  ];
  var CATS = { ring: 'الخواتم', bracelet: 'الأساور', necklace: 'القلائد', earring: 'الأقراط' };

  Kit.boot({
    key: 'njma', brand: 'نجمة', currency: 'ر.س', items: items, addLabel: 'أضيفيه للسلة', shipping: { free: 300, fee: 25 }, cats: CATS,
    theme: { bg: '#0d0c14', surface: '#171622', ink: '#eee9f2', mute: '#a8a3b8', line: 'rgba(232,180,160,.22)', accent: '#e8b4a0', 'accent-ink': '#0d0c14', radius: '16px', display: "'Reem Kufi', 'Tajawal', sans-serif" },
    nav: [{ label: 'الخواتم', href: 'list.html?cat=ring' }, { label: 'الأساور', href: 'list.html?cat=bracelet' }, { label: 'القلائد', href: 'list.html?cat=necklace' }, { label: 'الأقراط', href: 'list.html?cat=earring' }],
    header: function (c) {
      var nav = c.nav.map(function (n) { return '<a href="' + n.href + '"' + (n.on ? ' aria-current="page"' : '') + '>' + n.label + '</a>'; }).join('');
      return '<header class="head"><a class="head__logo" href="index.html">نجمة</a><nav aria-label="القائمة">' + nav + '<a href="about.html">من نحن</a></nav><a class="head__cart" href="cart.html">السلة (<span data-cart-count>٠</span>)</a></header>';
    },
    footer: function () { return '<footer class="foot">نجمة · شحن مجاني فوق ٣٠٠ ر.س · <a href="about.html">تواصلي معنا</a> · جميع الحقوق محفوظة ٢٠٢٦</footer>'; },
    card: function (p) {
      var u = Kit.link.item(p);
      return '<article class="gem"><a class="gem__img" href="' + u + '" aria-label="' + p.name + '">' + p.art + '</a><h3><a href="' + u + '">' + p.name + '</a></h3><small>' + p.sub + '</small><span class="price">' + money(p.price) + '</span><button data-add="' + p.id + '">أضيفيه للسلة</button></article>';
    },
    about: {
      title: 'عن نجمة', lead: 'لمعة هادئة تشبهك.',
      paragraphs: ['نصمم مجوهرات خفيفة بالطلاء الذهبي والفضة، للاستخدام اليومي وللمناسبات.', 'كل قطعة تُفحص يدوياً قبل الشحن وتصلك في علبة هدية جاهزة.'],
      stats: [['١٨ قيراط', 'ذهب وردي'], ['٦ أشهر', 'ضمان العيوب'], ['٣٠٠ ر.س', 'شحن مجاني فوقها']],
      contact: 'نرد خلال يوم عمل · تغليف هدايا مجاني'
    }
  });
})();
