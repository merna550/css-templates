/* خطوة - آراء العملاء: وحدة مستقلة وقابلة لإعادة الاستخدام.
   الاستخدام:  Reviews.mount(عنصر, { id, cat, for })   و   Reviews.badge({ id, cat, for })
   الآراء الظاهرة نصوص تجريبية؛ عند الربط بمتجر حقيقي استبدلي seedReviews() ببيانات الـ API
   وباقي الوحدة (الحساب، العرض، النموذج) يبقى كما هو. */
window.Reviews = (function () {
  'use strict';

  /* ---------- 1) بيانات تجريبية (منفصلة عن المنطق) ---------- */
  var NAMES = {
    f: ['نوف', 'ريم', 'هند', 'لجين', 'سارة', 'أروى', 'منيرة', 'شهد'],
    m: ['فهد', 'سلطان', 'ماجد', 'عبدالله', 'تركي', 'بدر', 'خالد', 'نايف']
  };
  var WHEN = ['قبل أسبوع', 'قبل أسبوعين', 'قبل ٣ أسابيع', 'قبل شهر', 'قبل شهرين'];
  var TEXT = {
    sneaker: ['خفيف جداً وأمشي فيه اليوم كله بدون تعب.', 'النعل مرن وثابت، والمقاس مضبوط.', 'ألوانه أجمل من الصور والتوصيل كان سريع.', 'أستخدمه للمشي كل يوم وما زال شكله جديد.'],
    heel: ['الكعب ثابت ومريح حتى بعد ساعات طويلة.', 'لبسته في مناسبة وجاني عليه كلام حلو كثير.', 'البطانة ناعمة وما أذاني أبداً.', 'شكله راقي ويناسب أكثر من إطلالة.'],
    boot: ['جلد ممتاز ويدفّي في البرد.', 'النعل ما ينزلق حتى على الأرض المبلولة.', 'مريح من أول لبسة وما احتاج كسر.', 'يستاهل سعره، الخياطة متقنة.'],
    formal: ['إطلالة رسمية أنيقة ومريح للدوام الطويل.', 'الجلد ناعم والخياطة دقيقة.', 'لبسته في مناسبة رسمية وكان مناسب جداً.', 'مقاسه مضبوط ولمعته تدوم.'],
    sandal: ['خفيف ومريح للصيف والسفر.', 'السيور ناعمة وما تجرح القدم.', 'ثابت في المشي الطويل ولونه حلو.', 'اشتريت منه زوجين من حبه.']
  };
  var LABEL = ['', 'سيئ', 'مقبول', 'جيد', 'جيد جداً', 'ممتاز'];
  var STORE = 'khotwa-reviews-';

  /* ---------- 2) أدوات صغيرة (دوال نقية) ---------- */
  var AR = '٠١٢٣٤٥٦٧٨٩';
  var ar = function (n) { return String(n).replace(/\d/g, function (d) { return AR[d]; }); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var pick = function (list, i) { return list[i % list.length]; };

  function stars(value, cls) {
    var pct = Math.max(0, Math.min(5, value)) / 5 * 100;
    return '<span class="stars ' + (cls || '') + '" style="--v:' + pct + '%" role="img" aria-label="' + ar(value.toFixed(1)) + ' من ٥"></span>';
  }
  function summarize(list) {
    var dist = [0, 0, 0, 0, 0, 0], sum = 0;
    list.forEach(function (r) { dist[r.rating]++; sum += r.rating; });
    return { count: list.length, avg: list.length ? sum / list.length : 0, dist: dist };
  }

  /* ---------- 3) مصدر البيانات ---------- */
  function seedReviews(p) {
    var names = NAMES[p.for === 'men' ? 'm' : 'f'], texts = TEXT[p.cat] || TEXT.sneaker;
    var ratings = [5, 4, 5, 4];
    return texts.map(function (t, i) {
      var n = p.id + i;
      return { name: pick(names, p.id + i * 3), text: t, rating: ratings[(n + i) % ratings.length], when: pick(WHEN, n + i * 2), verified: true };
    });
  }
  function saved(p) { try { return JSON.parse(localStorage.getItem(STORE + p.id)) || []; } catch (e) { return []; } }
  function save(p, r) { try { localStorage.setItem(STORE + p.id, JSON.stringify(saved(p).concat(r))); } catch (e) { /* ignore */ } }
  function all(p) { return saved(p).slice().reverse().concat(seedReviews(p)); }

  /* ---------- 4) القوالب (HTML) ---------- */
  function badge(p) {
    var s = summarize(all(p));
    return '<a class="rate" href="#reviews">' + stars(s.avg) + '<b>' + ar(s.avg.toFixed(1)) + '</b><span>(' + ar(s.count) + ' رأي)</span></a>';
  }
  function bars(s) {
    return [5, 4, 3, 2, 1].map(function (n) {
      return '<div class="bar"><span>' + ar(n) + '</span><i style="--w:' + (s.count ? s.dist[n] / s.count * 100 : 0) + '%"></i><em>' + ar(s.dist[n]) + '</em></div>';
    }).join('');
  }
  function item(r) {
    return '<article class="rv"><span class="rv__av" aria-hidden="true">' + esc(r.name.charAt(0)) + '</span><div>' +
      '<div class="rv__top"><b>' + esc(r.name) + '</b>' + (r.verified ? '<small>مشترية موثّقة</small>' : '') + '<time>' + esc(r.when) + '</time></div>' +
      stars(r.rating, 'stars--sm') + '<p>' + esc(r.text) + '</p></div></article>';
  }
  function form() {
    var btns = [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" data-r="' + n + '" aria-label="' + ar(n) + ' نجوم">★</button>'; }).join('');
    return '<form class="rvform" novalidate><h3>شاركينا رأيك</h3><div class="pick" role="group" aria-label="التقييم">' + btns + '<span class="pick__lbl"></span></div>' +
      '<input name="name" placeholder="اسمك" maxlength="24" aria-label="اسمك"><textarea name="text" rows="3" placeholder="اكتبي رأيك في الحذاء" maxlength="240" aria-label="رأيك"></textarea>' +
      '<p class="rvform__err" hidden></p><button class="btn" type="submit">إرسال الرأي</button></form>';
  }
  function view(p) {
    var list = all(p), s = summarize(list);
    return '<div class="rvs"><div class="rvs__sum"><b class="rvs__num">' + ar(s.avg.toFixed(1)) + '</b>' + stars(s.avg) + '<span>' + ar(s.count) + ' رأي</span></div>' +
      '<div class="rvs__bars">' + bars(s) + '</div></div><div class="rvlist">' + list.map(item).join('') + '</div>' + form();
  }

  /* ---------- 5) السلوك ---------- */
  function mount(el, p) {
    if (!el) return;
    var rating = 0;
    function draw() { el.innerHTML = '<h2 class="rvt">آراء العملاء</h2>' + view(p); rating = 0; }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('.pick button'); if (!b) return;
      rating = Number(b.dataset.r);
      var f = b.closest('form');
      f.querySelectorAll('.pick button').forEach(function (x) { x.classList.toggle('on', Number(x.dataset.r) <= rating); });
      f.querySelector('.pick__lbl').textContent = LABEL[rating];
    });
    el.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target, name = f.name.value.trim(), text = f.text.value.trim(), err = f.querySelector('.rvform__err');
      var msg = !rating ? 'اختاري عدد النجوم' : !name ? 'اكتبي اسمك' : text.length < 5 ? 'اكتبي رأيك بجملة قصيرة على الأقل' : '';
      err.hidden = !msg; err.textContent = msg;
      if (msg) return;
      save(p, { name: name, text: text, rating: rating, when: 'الآن', verified: false });
      draw();
    });
    draw();
  }
  return { mount: mount, badge: badge, stars: stars };
})();
