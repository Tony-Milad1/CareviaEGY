/* patient.js — لوحة المريض: التبويبات وكل البيانات */
(function () {
  'use strict';
  var D = window.HP_DATA || {};

  function esc(s) { return HP.escapeHtml(s); }
  function emptyBlock(msg) {
    return '<div class="empty"><div class="empty__icon">—</div><p>' + msg + '</p></div>';
  }

  document.addEventListener('DOMContentLoaded', function () {
    // حماية اللوحة: لازم تكون داخل بحساب من النوع الصح
    var account = HP.Auth.guard('patient');
    if (!account) return;

    var u = HP.user();
    var demo = !u;
    if (!u) {
      // عرض تجريبي بدون تسجيل: بنستخدم بيانات وهمية وبانر توضيحي
      u = { name: 'محمد أحمد', email: 'demo@example.com' };
      var banner = document.getElementById('demo-banner');
      if (banner) banner.hidden = false;
    }

    // بيانات المستخدم في الهيدر
    document.getElementById('who-name').textContent = u.name;
    document.getElementById('who-mail').textContent = u.email || u.phone || '';
    document.getElementById('who-avatar').textContent = u.name.charAt(0);

    var me = HP.Auth.current();
    var allB = HP.Store.get('bookings', D.demoBookings || []);
    var bookings = allB.filter(function (b) {
      if (!me) return true;
      return b.accountId === me.id;
    });
    function mine(r) {
      if (!me) return true;
      if (r.patientId) return String(r.patientId) === String(me.id);
      return me.email === 'patient@carevia.test'; // البيانات التجريبية بتاعة الحساب التجريبي
    }
    var scripts = HP.Store.get('prescriptions', D.demoPrescriptions || []).filter(mine);
    var results = HP.Store.get('results', D.demoResults || []).filter(mine);
    var favs = HP.Store.get('favorites', []);
    var timeline = HP.Store.get('timeline', D.timeline || []);

    /* ---------- KPIs ---------- */
    var upcoming = bookings.filter(function (b) { return b.status === 'confirmed' || b.status === 'pending'; });
    var kpis = [
      [upcoming.length, 'حجز قادم'],
      [scripts.filter(function (p) { return p.status === 'active'; }).length, 'روشتة نشطة'],
      [results.length, 'نتيجة تحليل'],
      [favs.length, 'في المفضلة']
    ];
    document.getElementById('kpis').innerHTML = kpis.map(function (k) {
      return '<div class="kpi"><b>' + k[0] + '</b><span>' + k[1] + '</span></div>';
    }).join('');

    /* ---------- الحجوزات ---------- */
    function bookingRow(b) {
      var cancelBtn = (b.status === 'confirmed' || b.status === 'pending')
        ? '<button class="btn btn--ghost btn--sm" data-cancel="' + esc(b.id) + '">إلغاء</button>' : '';
      return '<tr>' +
        '<td><b>' + esc(b.entity) + '</b><br><small class="muted">' + esc(HP.kindLabel(b.kind) || b.kind || '') + (b.number ? ' — ' + esc(b.number) : '') + '</small></td>' +
        '<td>' + esc(HP.formatDate(b.date)) + '</td>' +
        '<td>' + esc(b.time || '') + '</td>' +
        '<td>' + HP.statusBadge(b.status) + '</td>' +
        '<td>' + cancelBtn + '</td>' +
      '</tr>';
    }
    function paintBookings() {
      var el = document.getElementById('bookings-body');
      if (!bookings.length) { el.innerHTML = '<tr><td colspan="5">' + emptyBlock('مفيش حجوزات لسه.') + '</td></tr>'; return; }
      el.innerHTML = bookings.map(bookingRow).join('');
      HP.qsa('[data-cancel]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-cancel');
          bookings = bookings.map(function (b) { return b.id === id ? Object.assign({}, b, { status: 'cancelled' }) : b; });
          HP.Store.set('bookings', bookings);
          paintBookings(); HP.toast('تم إلغاء الحجز', 'success');
        });
      });
    }
    paintBookings();
    document.getElementById('all-bookings').innerHTML = bookings.length
      ? bookings.map(bookingRow).join('')
      : '<tr><td colspan="5">' + emptyBlock('مفيش حجوزات لسه.') + '</td></tr>';

    /* ---------- الروشتات ---------- */
    var rxEl = document.getElementById('rx-list');
    rxEl.innerHTML = scripts.length ? scripts.map(function (p) {
      var meds = (p.meds || []).map(function (m) {
        return '<div class="price-row"><span>' + esc(m.name) + ' — ' + esc(m.dose) + '</span>' +
          '<span class="row" style="gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end">' +
            '<small class="muted">' + esc(m.duration || '') + '</small>' +
            '<a class="btn btn--ghost btn--sm" href="medicine.html?q=' + encodeURIComponent(m.name) + '">مين عنده؟</a>' +
          '</span></div>';
      }).join('');
      return '<div class="card-block"><div class="row row--between"><h2>' + esc(p.doctor) + '</h2>' + HP.statusBadge(p.status) + '</div>' +
        '<p class="small muted">' + esc(HP.formatDate(p.date)) + ' — ' + esc(p.specialty || '') + '</p>' + meds +
        '<div class="row mt-3"><a class="btn btn--ghost btn--sm" href="pharmacies.html">اطلب من صيدلية</a>' +
        '<button class="btn btn--ghost btn--sm" data-print>طباعة</button></div></div>';
    }).join('') : emptyBlock('مفيش روشتات محفوظة.');

    /* ---------- النتايج ---------- */
    var resEl = document.getElementById('results-list');
    resEl.innerHTML = results.length ? results.map(function (r) {
      return '<div class="card-block"><div class="row row--between"><h2>' + esc(r.name) + '</h2>' + HP.statusBadge(r.status) + '</div>' +
        '<p class="small muted">' + esc(r.lab) + ' — ' + esc(HP.formatDate(r.date)) + '</p>' +
        '<p class="small">' + esc(r.summary || '') + '</p>' +
        '<button class="btn btn--ghost btn--sm mt-2" data-view-result="' + esc(r.id) + '">عرض التفاصيل</button></div>';
    }).join('') : emptyBlock('مفيش نتايج لسه.');

    /* ---------- التايملاين ---------- */
    document.getElementById('timeline-list').innerHTML = timeline.length ? timeline.map(function (t) {
      return '<div class="tl-item"><small>' + esc(HP.formatDate(t.date)) + '</small><b>' + esc(t.title) + '</b><p>' + esc(t.text) + '</p></div>';
    }).join('') : emptyBlock('الملف الطبي فاضي لسه.');

    /* ---------- المفضلة ---------- */
    var favEl = document.getElementById('fav-list');
    favEl.innerHTML = favs.length ? favs.map(function (f) {
      return '<div class="price-row"><span>' + esc(f.name) + '</span><a class="btn btn--ghost btn--sm" href="' + esc(f.href) + '">فتح</a></div>';
    }).join('') : emptyBlock('مفيش حاجة في المفضلة. اضغط النجمة ★ على أي دكتور أو مستشفى.');

    /* ---------- التبويبات ---------- */
    var navBtns = HP.qsa('[data-tab]');
    function show(name) {
      HP.qsa('.panel').forEach(function (p) { p.classList.toggle('is-active', p.id === 'panel-' + name); });
      navBtns.forEach(function (b) { b.setAttribute('aria-current', b.getAttribute('data-tab') === name ? 'true' : 'false'); });
      if (history.replaceState) history.replaceState(null, '', '#' + name);
    }
    navBtns.forEach(function (b) {
      b.addEventListener('click', function () { show(b.getAttribute('data-tab')); });
    });
    var initial = (location.hash || '#overview').slice(1);
    show(document.getElementById('panel-' + initial) ? initial : 'overview');


    /* ---------- بيانات الحساب + كلمة المرور ---------- */
    var profileForm = document.getElementById('profile-form');
    if (profileForm && me) {
      var pName = document.getElementById('p-name');
      var pPhone = document.getElementById('p-phone');
      var pEmail = document.getElementById('p-email');
      pName.value = me.name || '';
      pPhone.value = me.phone || '';
      pEmail.value = me.email || '';
      profileForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var okAll = true;
        function flag(el, bad, msg) {
          var f = el.closest('.field'); f.classList.toggle('has-error', bad);
          var err = f.querySelector('.field__error'); if (err) { err.hidden = !bad; if (msg) err.textContent = msg; }
          if (bad) okAll = false;
        }
        flag(pName, pName.value.trim().length < 3);
        flag(pPhone, !/^01\d{9}$/.test(pPhone.value.trim().replace(/\s|-/g, '')));
        if (!okAll) { HP.toast('راجع البيانات', 'danger'); return; }
        HP.Auth.updateProfile({ name: pName.value.trim(), phone: pPhone.value.trim() });
        document.getElementById('who-name').textContent = pName.value.trim();
        if (HP.paintUser) HP.paintUser();
        HP.toast('تم حفظ البيانات ✓', 'success');
      });
    }

    var passForm = document.getElementById('password-form');
    if (passForm) {
      var uname = document.getElementById('c-username');
      if (uname && account && account.email) uname.value = account.email;
      passForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var cur = document.getElementById('c-current');
        var nxt = document.getElementById('c-next');
        var cnf = document.getElementById('c-confirm');
        var okAll = true;
        function flag(el, bad, msg) {
          var f = el.closest('.field'); f.classList.toggle('has-error', bad);
          var err = f.querySelector('.field__error'); if (err) { err.hidden = !bad; if (msg) err.textContent = msg; }
          if (bad) okAll = false;
        }
        Promise.resolve(HP.Auth.changePassword(cur.value, nxt.value, cnf.value)).then(function (res) {
        if (!res.ok) {
          var er = res.errors || { current: res.message };
          flag(cur, !!er.current, er.current);
          flag(nxt, !!er.next, er.next);
          flag(cnf, !!er.confirm, er.confirm);
          HP.toast('مش قادرين نغيّر كلمة المرور', 'danger');
          return;
        }
        flag(cur, false); flag(nxt, false); flag(cnf, false);
        passForm.reset();
        HP.toast('تم تغيير كلمة المرور ✓', 'success');
        });
      });
    }

    /* ---------- تقييم زيارة مكتملة ---------- */
    var reviewForm = document.getElementById('review-form');
    if (reviewForm) {
      var rvBooking = document.getElementById('rv-booking');
      function paintReviewOptions() {
        var done = bookings.filter(function (b) { return b.status === 'completed'; });
        rvBooking.innerHTML = done.length
          ? '<option value="">اختار حجز</option>' + done.map(function (b) {
              return '<option value="' + esc(b.id) + '" data-entity="' + esc(b.entity) + '" data-kind="' + esc(b.kind) + '" data-eid="' + esc(b.entityId) + '">' +
                esc(b.entity) + ' — ' + esc(HP.formatDate(b.date)) + (b.reviewed ? ' (اتقيّم)' : '') + '</option>';
            }).join('')
          : '<option value="">مفيش حجوزات مكتملة لسه</option>';
        var emptyNote = document.getElementById('rv-empty');
        if (emptyNote) emptyNote.hidden = done.length > 0;
      }
      paintReviewOptions();
      reviewForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var opt = rvBooking.options[rvBooking.selectedIndex];
        var text = document.getElementById('rv-text');
        var err = reviewForm.querySelectorAll('.field__error');
        if (!rvBooking.value) {
          err[0].hidden = false; HP.toast('اختار حجز الأول', 'danger'); return;
        }
        err[0].hidden = true;
        var res = HP.Reviews.add({
          entityId: opt.getAttribute('data-eid'), kind: opt.getAttribute('data-kind'),
          entity: opt.getAttribute('data-entity'), stars: document.getElementById('rv-stars').value,
          text: text.value, bookingId: rvBooking.value
        });
        if (!res.ok) { err[2].hidden = false; err[2].textContent = res.message; HP.toast(res.message, 'danger'); return; }
        err[2].hidden = true;
        text.value = '';
        HP.toast('تم إضافة تقييمك ✓', 'success');
        paintReviewOptions();
      });
    }

    /* ---------- الإعدادات ---------- */
    var prefs = HP.Store.get('prefs', { shareAll: false, notifyEmail: true, notifySms: false });
    ['shareAll', 'notifyEmail', 'notifySms'].forEach(function (k) {
      var el = document.getElementById('pref-' + k);
      if (!el) return;
      el.checked = !!prefs[k];
      el.addEventListener('change', function () {
        prefs[k] = el.checked;
        HP.Store.set('prefs', prefs);
        HP.toast('تم حفظ الإعداد', 'success');
      });
    });

    var del = document.getElementById('wipe-data');
    if (del) del.addEventListener('click', function () {
      if (!confirm('هيتم مسح كل البيانات المحفوظة على الجهاز. متأكد؟')) return;
      Object.keys(localStorage).forEach(function (k) { if (k.indexOf('hp.v2.') === 0) localStorage.removeItem(k); });
      HP.toast('تم مسح البيانات', 'success');
      setTimeout(function () { window.location.href = 'index.html'; }, 800);
    });
  });
})();
