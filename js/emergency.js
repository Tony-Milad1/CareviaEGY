/* emergency.js — الحالة الحرجة: المريض بيختار المشكلة،
   والصفحة بتوريه أقرب طوارئ بتستقبلها وأقرب دكتور للتخصص،
   مرتبين بالمسافة من مكانه. البيانات كلها من جهات المنصة نفسها. */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var esc = HP.escapeHtml;
    var cases = HP.Emergency.cases();
    var grid = document.getElementById('case-grid');
    var results = document.getElementById('results');
    var empty = document.getElementById('emg-empty');
    var state = { kase: null, point: null, area: '' };

    if (!cases.length) {
      if (empty) empty.textContent = 'بيانات الحالات مش محمّلة.';
      return;
    }

    grid.innerHTML = cases.map(function (c) {
      return '<button class="case" type="button" data-case="' + esc(c.id) + '" aria-pressed="false">' +
        '<span class="case__dot" aria-hidden="true"></span><span>' + esc(c.label) + '</span></button>';
    }).join('');

    grid.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('[data-case]') : null;
      if (!btn) return;
      var id = btn.getAttribute('data-case');
      state.kase = HP.Emergency.caseById(id);
      HP.qsa('[data-case]', grid).forEach(function (b) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      paint();
      if (results) results.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    HPGeoBar.mount(document.getElementById('geo'), {
      autoLocate: true,
      onChange: function (s) {
        state.point = s.point;
        state.area = s.area;
        paint();
      }
    });

    function openBadge(place) {
      if (!place.open || !place.open.known) return '';
      return place.open.open
        ? '<span class="badge badge--open">داخل المواعيد المكتوبة</span>'
        : '<span class="badge badge--closed">برّه المواعيد المكتوبة</span>';
    }

    function metaLine(parts) {
      return '<div class="place__meta">' + parts.filter(Boolean).map(function (p) {
        return '<span>' + p + '</span>';
      }).join('') + '</div>';
    }

    function distanceText(place) {
      if (place.km == null) return '';
      var far = place.km > 40 ? ' <span class="badge badge--closed">بعيد عنك</span>' : '';
      return '<span class="place__km">' + esc(HP.Geo.formatKm(place.km)) + '</span>' + far;
    }

    function erCard(place, index) {
      var depts = (place.departments || []).slice(0, 4).map(function (d) {
        return '<span class="badge">' + esc(d) + '</span>';
      }).join('');
      return '<div class="place' + (index === 0 ? ' place--first' : '') + '">' +
        '<div class="place__main">' +
          '<div class="place__name">' + esc(place.name) +
            '<span class="badge badge--er">طوارئ</span>' + openBadge(place) +
            (index === 0 ? '<span class="badge badge--accent">الأقرب مسافة</span>' : '') +
          '</div>' +
          metaLine([place.area ? esc(place.area) : '', place.hours ? esc(place.hours) : '']) +
          '<div class="place__meta">' + depts + '</div>' +
        '</div>' +
        '<div class="place__side">' + distanceText(place) +
          '<a class="btn btn--ghost btn--sm" href="tel:' + esc(place.phone) + '">اتصل</a>' +
          '<a class="btn btn--sm" href="hospital.html?id=' + esc(place.id) + '">التفاصيل</a>' +
        '</div>' +
      '</div>';
    }

    function doctorCard(place, index) {
      return '<div class="place' + (index === 0 ? ' place--first' : '') + '">' +
        '<div class="place__main">' +
          '<div class="place__name">' + esc(place.name) +
            openBadge(place) +
            (index === 0 ? '<span class="badge badge--accent">الأقرب مسافة</span>' : '') +
          '</div>' +
          metaLine([
            place.specialty ? esc(place.specialty) : '',
            place.record.facility ? esc(place.record.facility) : '',
            place.area ? esc(place.area) : '',
            place.hours ? esc(place.hours) : ''
          ]) +
          '<div class="place__meta"><span class="badge"><span>الكشف</span> ' + esc(String(place.fee)) + ' <span>جنيه</span></span>' +
            (place.rating ? '<span class="badge">★ ' + esc(String(place.rating)) + '</span>' : '') + '</div>' +
        '</div>' +
        '<div class="place__side">' + distanceText(place) +
          '<a class="btn btn--ghost btn--sm" href="tel:' + esc(place.phone) + '">اتصل</a>' +
          '<a class="btn btn--sm" href="doctor.html?id=' + esc(place.id) + '#book">احجز</a>' +
        '</div>' +
      '</div>';
    }

    function paint() {
      if (!state.kase) return;
      var res = HP.Emergency.nearest(state.kase, state.point);

      document.getElementById('er-title').innerHTML =
        '<span>أقرب طوارئ</span>' + (state.kase.specialty ? '' : '') + ': <b>' + esc(state.kase.label) + '</b>';
      document.getElementById('er-note').innerHTML = state.area
        ? '<span>المسافة من</span> <b>' + esc(state.area) + '</b>'
        : '<span>المسافة من موقعك</span>';
      document.getElementById('er-list').innerHTML = res.hospitals.length
        ? res.hospitals.map(erCard).join('')
        : '<div class="empty"><div class="empty__icon">!</div><p>مفيش مستشفى طوارئ مسجّل للحالة دي. اتصل بالإسعاف على ١٢٣.</p></div>';

      var docBlock = document.getElementById('doc-block');
      if (!state.kase.specialty) {
        docBlock.hidden = true;
      } else {
        docBlock.hidden = false;
        document.getElementById('doc-title').innerHTML =
          '<span>أقرب أطباء</span> <b>' + esc(state.kase.specialty) + '</b>';
        document.getElementById('doc-list').innerHTML = res.doctors.length
          ? res.doctors.map(doctorCard).join('')
          : '<div class="empty"><div class="empty__icon">—</div><p>مفيش طبيب مسجّل على المنصة للتخصص ده لسه.</p></div>';
      }

      empty.hidden = true;
      results.hidden = false;
      if (window.HPI18N) window.HPI18N.apply(window.HPI18N.current());
    }
  });
})();
