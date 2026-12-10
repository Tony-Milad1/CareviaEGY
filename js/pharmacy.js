/* pharmacy.js — صفحة التفاصيل: تحميل العنصر من الرابط + الحجز */
(function () {
  'use strict';
  var KEY = 'pharmacies';
  var EXTRA = { key: 'stock', label: 'الدواء المطلوب' };
  var BACK = 'pharmacies.html';
  var BACK_LABEL = 'كل الصيدليات';
  var LIST_KEY = 'stock';
  var LIST_TITLE = 'المخزون المسجّل';
  var INFO = [["location","العنوان"],["phone","الهاتف"],["hours","ساعات العمل"],["delivery","التوصيل"],["area","المنطقة"]];

  function param(name) {
    return new URLSearchParams(window.location.search).get(name);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var data = (window.HP_DATA || {})[KEY] || [];
    var id = param('id') || (data[0] && data[0].id);
    var item = data.filter(function (x) { return String(x.id) === String(id); })[0];

    if (!item) {
      document.getElementById('detail').innerHTML =
        '<div class="empty"><div class="empty__icon">!</div><p>الصفحة المطلوبة غير موجودة. ' +
        '<a href="' + BACK + '">' + BACK_LABEL + '</a></p></div>';
      return;
    }

    document.title = item.name + ' | CareviaEGT';

    var initials = (item.name || '').replace('د. ', '').trim().charAt(0);
    var badges = [item.specialty || item.type, item.location, item.rating ? '★ ' + item.rating : '']
      .filter(Boolean).map(function (b) { return '<span class="badge">' + HP.escapeHtml(b) + '</span>'; }).join('');

    var infoHtml = INFO.map(function (pair) {
      var v = item[pair[0]];
      if (v === true) v = 'متاح';
      if (v === false) v = 'غير متاح';
      if (!v) return '';
      return '<div class="info-cell"><span>' + HP.escapeHtml(pair[1]) + '</span><b>' + HP.escapeHtml(v) + '</b></div>';
    }).join('');

    var list = item[LIST_KEY] || [];
    var listHtml = '';
    if (list.length) {
      // المخزون بيتقرأ من السجل الحالي للصيدلية (اللي بتعدله من لوحتها)
      var stockRows = (LIST_KEY === 'stock' && HP.Stock) ? HP.Stock.of(item.id) : null;
      var rows = stockRows || list;
      listHtml = '<section class="list-block"><h2>' + LIST_TITLE + '</h2>' + rows.map(function (row) {
        var name = typeof row === 'string' ? row : row.name;
        var price = (typeof row === 'string' || !row.price) ? '' : '<b>' + row.price + ' جنيه</b>';
        var badge = '';
        if (typeof row !== 'string' && row.qty !== undefined) {
          var lv = HP.Stock.level(row.qty);
          badge = '<span class="badge ' + (lv.key === 'out' ? 'badge--out' : lv.key === 'low' ? 'badge--low' : 'badge--open') + '">' + HP.escapeHtml(lv.label) + '</span>';
        }
        return '<div class="price-row"><span>' + HP.escapeHtml(name) + '</span>' +
          '<span class="row" style="gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end">' + badge + price + '</span></div>';
      }).join('') +
      '<p class="small muted">الحالة دي مسجّلة من الصيدلية على النسخة التجريبية، ومش مخزون لحظي. اتصل قبل ما تروح.</p>' +
      '<p class="small"><a href="medicine.html?q=' + encodeURIComponent(rows[0] ? (rows[0].name || rows[0]) : '') + '">دوّر على دوا تاني في كل الصيدليات</a></p>' +
      '</section>';
    }

    var liveReviews = HP.Reviews.for(item.id, KEY);
    var reviews = liveReviews.map(function (r) {
      return '<div class="review"><div class="review__head"><b>' + HP.escapeHtml(r.name) +
        '</b><span class="rating">★ ' + HP.escapeHtml(String(r.stars)) + '</span></div><p>' +
        HP.escapeHtml(r.text) + '</p></div>';
    }).join('') + (item.reviews || []).map(function (r) {
      return '<div class="review"><div class="review__head"><b>' + HP.escapeHtml(r.name) +
        '</b><span class="rating">★ ' + HP.escapeHtml(String(r.stars)) + '</span></div><p>' +
        HP.escapeHtml(r.text) + '</p></div>';
    }).join('');
    var reviewsHtml = reviews ? '<section class="list-block"><h2>تقييمات المرضى</h2>' + reviews + '</section>' : '';

    document.getElementById('detail').innerHTML =
      '<div class="detail-top">' +
        '<div>' +
          '<div class="profile">' +
            '<div class="profile__head">' +
              '<div class="profile__avatar">' + HP.escapeHtml(initials) + '</div>' +
              '<div><h1>' + HP.escapeHtml(item.name) + '</h1>' +
              '<div class="profile__sub">' + HP.escapeHtml(item.title || item.services || '') + '</div></div>' +
            '</div>' +
            '<div class="profile__badges">' + badges + '</div>' +
            '<p class="profile__about">' + HP.escapeHtml(item.about || '') + '</p>' +
            '<div class="info-grid">' + infoHtml + '</div>' +
          '</div>' +
          listHtml + reviewsHtml +
        '</div>' +
        '<aside class="book-card" id="book">' +
          '<h2>اطلب دواء أو ارفع روشتة</h2><p>اكتب اسم الدواء أو ارفع صورة الروشتة.</p>' +
          '<button class="btn btn--ghost w-full" type="button" id="fav-btn" data-fav-id="' + item.id + '" data-fav-kind="' + KEY + '" data-fav-name="' + HP.escapeHtml(item.name) + '" data-fav-href="' + window.location.pathname.split("/").pop() + window.location.search + '">☆ أضف للمفضلة</button>' +
          '<form id="book-form" novalidate>' +
            '<div class="field"><label for="b-name">الاسم</label>' +
              '<input id="b-name" name="name" type="text" required placeholder="اكتب اسمك">' +
              '<span class="field__error" hidden>اكتب الاسم.</span></div>' +
            '<div class="field"><label for="b-phone">رقم الموبايل</label>' +
              '<input id="b-phone" name="phone" type="tel" required placeholder="01xxxxxxxxx" inputmode="tel">' +
              '<span class="field__error" hidden>رقم غير صحيح، اكتب ١١ رقم.</span></div>' +
            (EXTRA ? '<div class="field"><label for="b-extra">' + EXTRA.label + '</label>' +
              '<select id="b-extra" name="extra"><option value="">اختار</option></select>' +
              '<span class="field__error" hidden>اختار من القايمة.</span></div>' : '') +
            '<div class="field"><label for="b-date">اليوم</label>' +
              '<select id="b-date" name="date" required></select>' +
              '<span class="field__error" hidden>اختار يوم.</span></div>' +
            '<div class="field"><label>الميعاد</label><div class="slots" id="slots"></div>' +
              '<span class="field__error" hidden>اختار ميعاد.</span></div>' +
            '<button class="btn" type="submit">تأكيد الحجز</button>' +
            '<p class="small muted">الحجز هنا تجريبي ومحفوظ على جهازك فقط، ومفيش أي بيانات بتتبعت لجهة خارجية.</p>' +
          '</form>' +
        '</aside>' +
      '</div>';

    // المواعيد
    var slotsEl = document.getElementById('slots');
    var chosen = null;
    (window.HP_DATA.timeSlots || []).forEach(function (t) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'slot';
      b.textContent = t;
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () {
        chosen = t;
        Array.prototype.forEach.call(slotsEl.children, function (c) { c.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', 'true');
      });
      slotsEl.appendChild(b);
    });

    // أيام الحجز: النهاردة + ٢٠ يوم
    var dateEl = document.getElementById('b-date');
    var fmt = new Intl.DateTimeFormat('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' });
    for (var d = 0; d < 21; d++) {
      var day = new Date();
      day.setDate(day.getDate() + d);
      var isoDay = day.getFullYear() + '-' + ('0' + (day.getMonth() + 1)).slice(-2) + '-' + ('0' + day.getDate()).slice(-2);
      var opt = document.createElement('option');
      opt.value = isoDay;
      opt.textContent = (d === 0 ? 'النهاردة — ' : d === 1 ? 'بكرة — ' : '') + fmt.format(day);
      dateEl.appendChild(opt);
    }

    // القسم / التحليل / الأشعة / الدواء حسب نوع الجهة
    var extraEl = document.getElementById('b-extra');
    if (extraEl && EXTRA) {
      (item[EXTRA.key] || []).forEach(function (v) {
        var o = document.createElement('option');
        o.value = typeof v === 'string' ? v : (v.name || v.label || '');
        o.textContent = o.value;
        extraEl.appendChild(o);
      });
    }

    // تعبئة بيانات المريض لو داخل بحسابه
    var me = HP.Auth.current();
    if (me && me.role === 'patient') {
      var nameInput = document.getElementById('b-name');
      var phoneInput = document.getElementById('b-phone');
      if (nameInput && !nameInput.value) nameInput.value = me.name || '';
      if (phoneInput && !phoneInput.value) phoneInput.value = me.phone || '';
    }

    // المواعيد المحجوزة بالفعل بتتقفل
    function refreshSlots() {
      Array.prototype.forEach.call(slotsEl.children, function (btn) {
        var taken = HP.Bookings.isTaken(item.id, dateEl.value, btn.textContent, KEY);
        var off = !HP.Schedule.isOpen(KEY, item.id, dateEl.value, btn.textContent);
        btn.disabled = taken || off;
        btn.classList.toggle('is-taken', taken);
        btn.classList.toggle('is-off', off && !taken);
        btn.setAttribute('aria-disabled', taken ? 'true' : 'false');
        if (taken && btn.getAttribute('aria-pressed') === 'true') {
          btn.setAttribute('aria-pressed', 'false');
          chosen = null;
        }
      });
    }
    dateEl.addEventListener('change', refreshSlots);
    refreshSlots();

    var form = document.getElementById('book-form');
    HP.Favorites.bindButton();

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nameEl = document.getElementById('b-name');
      var phoneEl = document.getElementById('b-phone');
      var ok = true;

      function flag(input, bad) {
        input.closest('.field').classList.toggle('has-error', bad);
        var err = input.closest('.field').querySelector('.field__error');
        if (err) err.hidden = !bad;
        if (bad) ok = false;
      }

      flag(nameEl, nameEl.value.trim().length < 3);
      flag(phoneEl, !/^01\d{9}$/.test(phoneEl.value.trim()));
      flag(dateEl, !dateEl.value);
      if (extraEl) flag(extraEl, !extraEl.value);
      var slotErr = slotsEl.parentElement.querySelector('.field__error');
      var noSlot = !chosen;
      if (slotErr) slotErr.hidden = !noSlot;
      if (noSlot) ok = false;

      if (!ok) { HP.toast('راجع البيانات الناقصة', 'danger'); return; }

      var res = HP.Bookings.create({
        entityId: item.id,
        entity: item.name,
        kind: KEY,
        name: nameEl.value.trim(),
        phone: phoneEl.value.trim(),
        date: dateEl.value,
        time: chosen,
        extra: extraEl ? { label: EXTRA.label, value: extraEl.value } : null
      });
      if (!res.ok) {
        HP.toast(res.message, 'danger');
        refreshSlots();
        return;
      }
      var booking = res.booking;

      form.innerHTML = '<div class="confirm-box"><b>تم إرسال طلب الحجز ✓</b><br>' +
        HP.escapeHtml(item.name) + ' — ' + HP.formatDate(booking.date) + ' الساعة ' + HP.escapeHtml(booking.time) +
        '<br>رقم الحجز: <b>' + booking.number + '</b>' +
        '<br>الحجز مستني موافقة الجهة، وهتلاقيه في <a href="patient.html#bookings">حجوزاتك</a>.</div>';
      HP.toast('تم إرسال طلب الحجز — الجهة هتأكده', 'success');
    });
  });
})();
