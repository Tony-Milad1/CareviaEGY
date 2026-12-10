/* medicine.js — المريض بيدور على دواء بالاسم،
   وبيشوف أي صيدلية عندها منه دلوقتي، والكمية والسعر والمسافة.
   المخزون بيتحدّث من لوحة كل صيدلية (js/pharmacy-stock.js). */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var esc = HP.escapeHtml;
    var form = document.getElementById('med-form');
    var input = document.getElementById('med-q');
    var chips = document.getElementById('med-chips');
    var out = document.getElementById('med-results');
    var list = document.getElementById('med-list');
    var state = { point: null, area: '', query: '' };

    var catalog = HP.Stock.catalog();
    if (list) {
      list.innerHTML = catalog.map(function (m) {
        return '<option value="' + esc(m.name) + '"></option>';
      }).join('');
    }

    var popular = ['باراسيتامول 500', 'أموكسيسيلين 500', 'كونكور 5 مجم', 'إنسولين', 'فيتامين د 50000'];
    if (chips) {
      chips.innerHTML = popular.map(function (name) {
        return '<button class="chip" type="button" data-med="' + esc(name) + '">' + esc(name) + '</button>';
      }).join('');
      chips.addEventListener('click', function (e) {
        var b = e.target.closest ? e.target.closest('[data-med]') : null;
        if (!b) return;
        input.value = b.getAttribute('data-med');
        run();
      });
    }

    HPGeoBar.mount(document.getElementById('geo'), {
      onChange: function (s) {
        state.point = s.point;
        state.area = s.area;
        if (state.query) run();
      }
    });

    function statusBadge(offer) {
      if (offer.qty === null || offer.qty === undefined) return '<span class="badge">مخزون مش مسجّل</span>';
      if (offer.level.key === 'out') return '<span class="badge badge--out">مش متوفر</span>';
      if (offer.level.key === 'low') return '<span class="badge badge--low"><span>كمية قليلة</span> (' + esc(String(offer.qty)) + ')</span>';
      return '<span class="badge badge--open">متوفر</span>';
    }

    function openBadge(offer) {
      if (!offer.open || !offer.open.known) return '';
      return offer.open.open
        ? '<span class="badge">داخل المواعيد المكتوبة</span>'
        : '<span class="badge badge--closed">برّه المواعيد المكتوبة</span>';
    }

    function offerRow(offer) {
      var meta = [offer.area ? '<span>' + esc(offer.area) + '</span>' : '',
        offer.hours ? '<span>' + esc(offer.hours) + '</span>' : '',
        offer.at ? '<span><span>آخر تحديث</span> ' + esc(offer.at) + '</span>' : '',
        offer.delivery ? '<span class="badge">توصيل</span>' : ''].join('');
      return '<div class="med-offer">' +
        '<div class="med-offer__main">' +
          '<div class="med-offer__name">' + esc(offer.pharmacy) + '</div>' +
          '<div class="med-offer__meta">' + meta + '</div>' +
        '</div>' +
        '<div class="med-offer__side">' +
          statusBadge(offer) + openBadge(offer) +
          (offer.price ? '<span class="med-price">' + esc(String(offer.price)) + ' جنيه</span>' : '') +
          (offer.km != null ? '<span class="place__km">' + esc(HP.Geo.formatKm(offer.km)) + '</span>' : '') +
          (offer.km != null && offer.km > 40 ? '<span class="badge badge--closed">بعيد عنك</span>' : '') +
          '<a class="btn btn--ghost btn--sm" href="tel:' + esc(offer.phone) + '">اتصل</a>' +
          '<a class="btn btn--sm" href="pharmacy.html?id=' + esc(offer.pharmacyId) + '">الصيدلية</a>' +
        '</div>' +
      '</div>';
    }

    function medCard(med) {
      var head = '<div class="med-card__head">' +
        '<div><div class="med-card__name">' + esc(med.name) + '</div>' +
        '<div class="med-offer__meta">' +
          (med.form ? '<span>' + esc(med.form) + '</span>' : '') +
          (med.category ? '<span>' + esc(med.category) + '</span>' : '') +
        '</div></div>' +
        '<div class="med-offer__side">' +
          (med.inStock
            ? '<span class="badge badge--open">' + esc(String(med.inStock)) + ' <span>صيدلية مسجّلة عندها منه</span></span>'
            : '<span class="badge badge--out">مفيش صيدلية عندها منه</span>') +
        '</div></div>';
      var body;
      if (!med.offers.length) {
        // مفيش أي صيدلية سجّلت الدواء ده: بنوري أقرب صيدليات يسألها، من غير أي وعد بتوفر
        var near = HP.Stock.nearby(state.point, 3);
        body = '<p class="med-note">مفيش صيدلية مسجّلة عندها الدواء ده في مخزونها. دي أقرب صيدليات تقدر تتصل بيها تسأل.</p>' +
          (near.length ? '<div class="med-offers">' + near.map(offerRow).join('') + '</div>' : '');
      } else {
        body = (med.inStock
            ? ''
            : '<p class="med-note">كل الصيدليات اللي مسجّلة الدواء ده كتبت إن الكمية خلصت. اتصل قبل ما تروح.</p>') +
          '<div class="med-offers">' + med.offers.slice(0, 6).map(offerRow).join('') + '</div>';
      }
      return '<div class="med-card">' + head + body + '</div>';
    }

    function run() {
      var q = String(input.value || '').trim();
      state.query = q;
      if (q.length < 2) {
        out.innerHTML = '<div class="empty"><div class="empty__icon">—</div><p>اكتب حرفين على الأقل من اسم الدواء.</p></div>';
        return;
      }
      var matches = HP.Stock.find(q, state.point);
      if (!matches.length) {
        out.innerHTML = '<div class="empty"><div class="empty__icon">—</div><p>مفيش دواء بالاسم ده على المنصة. جرّب اسم تاني، أو اسأل أقرب صيدلية.</p></div>' +
          '<p class="small muted mt-3"><a href="pharmacies.html">شوف كل الصيدليات</a></p>';
        return;
      }
      var shown = matches.slice(0, 4);
      var extra = matches.length - shown.length;
      out.innerHTML = shown.map(medCard).join('') +
        (extra > 0 ? '<p class="small muted">فيه ' + esc(String(extra)) + ' <span>نتيجة تانية، اكتب الاسم كامل أكتر.</span></p>' : '') +
        '<p class="small muted">المخزون بيتحدّث من لوحة كل صيدلية، وكل الأرقام في النسخة دي تجريبية.</p>';
      if (window.HPI18N) window.HPI18N.apply(window.HPI18N.current());
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      run();
    });
    input.addEventListener('search', function () { if (!input.value) { state.query = ''; out.innerHTML = ''; } });

    var initial = new URLSearchParams(window.location.search).get('q');
    if (initial) {
      input.value = initial;
      run();
    } else {
      out.innerHTML = '<div class="empty"><div class="empty__icon">—</div><p>اكتب اسم الدواء فوق، أو اختار واحد من الاقتراحات.</p></div>';
    }
  });
})();
