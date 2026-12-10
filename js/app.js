/* ==========================================================
   app.js — الكود المشترك: التخزين المحلي، التنبيهات، القوائم
   ملاحظة: البيانات تُحفظ في localStorage على جهاز المستخدم فقط.
   لا يوجد سيرفر ولا قاعدة بيانات في هذه النسخة.
   ========================================================== */
(function () {
  'use strict';

  var KEY = 'hp.v2.';

  /* ---------- تخزين محلي ---------- */
  var Store = {
    get: function (k, fallback) {
      try {
        var raw = localStorage.getItem(KEY + k);
        return raw ? JSON.parse(raw) : fallback;
      } catch (e) { return fallback; }
    },
    set: function (k, v) {
      try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch (e) {}
      return v;
    },
    push: function (k, item) {
      var list = Store.get(k, []);
      list.unshift(item);
      return Store.set(k, list);
    },
    remove: function (k, id) {
      return Store.set(k, Store.get(k, []).filter(function (x) { return x.id !== id; }));
    }
  };

  /* ---------- المستخدم الحالي ---------- */
  function currentUser() { return Store.get('user', null); }
  function setUser(u) { return Store.set('user', u); }
  function logout() { localStorage.removeItem(KEY + 'user'); }

  /* ---------- التنبيهات ---------- */
  function notifications() {
    var saved = Store.get('notifications', null);
    if (saved) return saved;
    // البيانات التجريبية تظهر للزائر بس، مش لحساب حقيقي لسه متسجل
    if (currentUser()) return [];
    return window.HP_DATA ? window.HP_DATA.demoNotifications : [];
  }
  function unreadCount() {
    return notifications().filter(function (n) { return !n.read; }).length;
  }
  function markAllRead() {
    var list = notifications().map(function (n) { n.read = true; return n; });
    Store.set('notifications', list);
    paintBell();
  }

  /* ---------- شريط التنبيه (Toast) ---------- */
  function toast(message, kind) {
    var stack = document.querySelector('.toast-stack');
    if (!stack) {
      stack = document.createElement('div');
      stack.className = 'toast-stack';
      document.body.appendChild(stack);
    }
    var el = document.createElement('div');
    el.className = 'toast' + (kind ? ' toast--' + kind : '');
    el.setAttribute('role', 'status');
    el.textContent = message;
    stack.appendChild(el);
    setTimeout(function () { el.remove(); }, 4200);
  }

  /* ---------- أدوات ---------- */
  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function escapeHtml(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function formatDate(iso) {
    if (!iso) return '';
    var d = new Date(iso + 'T00:00:00');
    if (isNaN(d)) return iso;
    var months = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
    return d.getDate() + ' ' + months[d.getMonth()] + ' ' + d.getFullYear();
  }

  function statusBadge(status) {
    var map = {
      pending:   ['قيد الانتظار', 'warning'],
      confirmed: ['مؤكد', 'success'],
      completed: ['مكتمل', 'info'],
      cancelled: ['ملغي', 'danger'],
      ready:     ['متاحة', 'success'],
      active:    ['نشطة', 'success'],
      past:      ['سابقة', ''],
      approved:  ['معتمد', 'success'],
      rejected:  ['مرفوض', 'danger']
    };
    var m = map[status] || [status, ''];
    return '<span class="badge ' + (m[1] ? 'badge--' + m[1] : '') + '">' + escapeHtml(m[0]) + '</span>';
  }

  function uid(prefix) {
    return prefix + '-' + Math.floor(1000 + Math.random() * 9000);
  }

  /* ---------- الهيدر: القائمة والجرس ---------- */
  function paintBell() {
    var badge = qs('[data-bell-count]');
    if (!badge) return;
    var n = unreadCount();
    badge.textContent = n > 9 ? '٩+' : String(n);
    badge.hidden = n === 0;
  }

  function paintUser() {
    var u = currentUser();
    qsa('[data-auth="in"]').forEach(function (el) { el.hidden = !u; });
    qsa('[data-auth="out"]').forEach(function (el) { el.hidden = !!u; });
    qsa('[data-user-name]').forEach(function (el) {
      el.textContent = u ? u.name : '';
    });
    if (u) {
      qsa('[data-auth="in"]').forEach(function (chip) {
        var bar = chip.parentElement;
        if (!bar || bar.querySelector('[data-logout]')) return;
        var btn = document.createElement('a');
        btn.href = '#';
        btn.setAttribute('data-logout', '');
        btn.className = 'btn btn--ghost btn--sm';
        btn.textContent = 'خروج';
        bar.appendChild(btn);
      });
    }
  }

  function initHeader() {
    var toggle = qs('[data-nav-toggle]');
    var nav = qs('#site-nav');
    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        var open = nav.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }

    var bell = qs('[data-bell]');
    if (bell) {
      bell.addEventListener('click', function (e) {
        e.preventDefault();
        markAllRead();
        window.location.href = bell.getAttribute('data-bell-target') || 'notifications.html';
      });
    }

    document.addEventListener('click', function (e) {
      var out = e.target.closest ? e.target.closest('[data-logout]') : null;
      if (!out) return;
      e.preventDefault();
      logout();
      toast('تم تسجيل الخروج', 'success');
      setTimeout(function () { window.location.href = 'index.html'; }, 600);
    });

    paintBell();
    paintUser();
  }

  /* ---------- تحميل الملفات المشتركة ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    initHeader();

    // إغلاق القائمة عند اختيار رابط على الموبايل
    qsa('#site-nav a').forEach(function (a) {
      a.addEventListener('click', function () {
        var nav = qs('#site-nav');
        if (nav) nav.classList.remove('is-open');
      });
    });
  });


  /* ==========================================================
     المصادقة — حسابات محلية (تجريبية)
     ملاحظة أمنية: التخزين هنا محلي على جهاز المستخدم فقط.
     كلمات المرور بتتخزن كـ hash بسيط (demo) — التشفير الحقيقي
     (bcrypt/argon2) لازم يكون على السيرفر مع قاعدة بيانات.
     ========================================================== */
  var ROLES = {
    patient:    { label: 'مريض',      en: 'Patient',  home: 'patient.html' },
    doctor:     { label: 'طبيب',      en: 'Doctor',   home: 'doctor-dashboard.html' },
    hospital:   { label: 'مستشفى',    en: 'Hospital', home: 'hospital-dashboard.html' },
    pharmacy:   { label: 'صيدلية',    en: 'Pharmacy', home: 'pharmacy-dashboard.html' },
    laboratory: { label: 'معمل',      en: 'Laboratory', home: 'laboratory-dashboard.html' },
    radiology:  { label: 'مركز أشعة', en: 'Radiology center', home: 'radiology-dashboard.html' },
    admin:      { label: 'إدارة',     en: 'Admin',    home: 'admin-dashboard.html' }
  };
  var ADMIN_CODE = 'CAREVIA-ADMIN-2026';

  function hashPassword(pw, salt) {
    /* دالة تجريبية غير تشفيرية — للعرض فقط */
    var s = salt + '|' + pw, h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = (h * 16777619) >>> 0; }
    for (var j = 0; j < 5; j++) { h ^= (h >>> 13); h = (h * 0x5bd1e995) >>> 0; }
    return ('00000000' + h.toString(16)).slice(-8) + ('00000000' + ((h >>> 7) ^ 0x9e3779b9).toString(16)).slice(-8);
  }

  function accounts() { return Store.get('accounts', []); }
  function saveAccounts(list) { return Store.set('accounts', list); }
  function normalizeEmail(e) { return String(e || '').trim().toLowerCase(); }
  function findByEmail(email) {
    var e = normalizeEmail(email);
    var list = accounts();
    for (var i = 0; i < list.length; i++) { if (normalizeEmail(list[i].email) === e) return list[i]; }
    return null;
  }

  function startSession(a) {
    Store.set('session', { userId: a.id, at: Date.now() });
    Store.set('user', { id: a.id, name: a.name, email: a.email, phone: a.phone, role: a.role });
    return a;
  }

  function currentAccount() {
    var s = Store.get('session', null);
    if (!s) return null;
    var list = accounts();
    for (var i = 0; i < list.length; i++) { if (list[i].id === s.userId) return list[i]; }
    return null;
  }

  function register(data) {
    var errors = {};
    var name = String(data.name || '').trim();
    var email = normalizeEmail(data.email);
    var phone = String(data.phone || '').trim();
    var pass = String(data.password || '');
    var pass2 = String(data.password2 || '');
    var role = data.role || 'patient';

    if (name.length < 3) errors.name = 'اكتب الاسم (٣ حروف على الأقل).';
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email)) errors.email = 'اكتب بريد إلكتروني صحيح.';
    else if (findByEmail(email)) errors.email = 'البريد ده مسجّل بالفعل. ادخل بحسابك أو استخدم بريد تاني.';
    if (!/^01\d{9}$/.test(phone)) errors.phone = 'رقم الموبايل لازم ١١ رقم ويبدأ بـ 01.';
    if (pass.length < 6) errors.password = 'كلمة المرور ٦ أحرف على الأقل.';
    if (pass !== pass2) errors.password2 = 'كلمتين المرور مش متطابقين.';
    if (!ROLES[role]) errors.role = 'نوع الحساب غير معروف.';
    if (role === 'admin' && String(data.adminCode || '').trim().toUpperCase() !== ADMIN_CODE) {
      errors.adminCode = 'كود الإدارة غير صحيح.';
    }
    if (data.nationalId && !/^\d{14}$/.test(String(data.nationalId).trim())) {
      errors.nationalId = 'الرقم القومي لازم ١٤ رقم.';
    }
    if (!data.terms) errors.terms = 'لازم توافق على الشروط والأحكام.';

    if (Object.keys(errors).length) return { ok: false, errors: errors };

    var salt = Math.random().toString(36).slice(2, 10);
    var account = {
      id: uid('acc'),
      name: name,
      email: email,
      phone: phone,
      role: role,
      pass: hashPassword(pass, salt),
      salt: salt,
      profile: data.profile || {},
      createdAt: new Date().toISOString()
    };
    var list = accounts();
    list.push(account);
    saveAccounts(list);
    startSession(account);
    return { ok: true, account: account };
  }

  function login(email, password, expectedRole) {
    var errors = {};
    var a = findByEmail(email);
    if (!a) { errors.email = 'مفيش حساب بالبريد ده. تقدر تنشئ حساب جديد.'; return { ok: false, errors: errors }; }
    if (hashPassword(String(password || ''), a.salt) !== a.pass) {
      errors.password = 'كلمة المرور غلط.';
      return { ok: false, errors: errors };
    }
    if (expectedRole && a.role !== expectedRole) {
      errors.email = 'الحساب ده مش حساب ' + ((ROLES[expectedRole] || {}).label || expectedRole) + '. ادخل من الصفحة المناسبة لنوعه.';
      return { ok: false, errors: errors };
    }
    startSession(a);
    return { ok: true, account: a };
  }

  function logoutAccount() {
    try { localStorage.removeItem(KEY + 'session'); localStorage.removeItem(KEY + 'user'); } catch (e) {}
  }

  function homeFor(role) { return (ROLES[role] || ROLES.patient).home; }

  function loginPageFor(role) {
    if (!role || role === 'patient') return 'login.html';
    return 'login-' + role + '.html';
  }

  function guard(role) {
    var a = currentAccount();
    var here = window.location.pathname.split('/').pop() || 'index.html';
    if (!a) { window.location.replace(loginPageFor(role) + '?next=' + encodeURIComponent(here)); return null; }
    if (role && a.role !== role) { window.location.replace(homeFor(a.role)); return null; }
    return a;
  }

  /* حسابات تجريبية جاهزة للتجربة — كلمة المرور للكل: Demo@1234 */
  function seedDemoAccounts() {
    if (window.HP_CONFIG && window.HP_CONFIG.SUPABASE_URL && window.HP_CONFIG.SUPABASE_ANON_KEY) return; // وضع Supabase: مفيش حسابات تجريبية محلية
    if (Store.get('seeded', false)) return;
    var demo = [
      ['منى عبد الرحمن', 'patient@carevia.test', 'patient', '01000000001'],
      ['د. أحمد سامي',    'doctor@carevia.test',  'doctor',  '01000000002'],
      ['مستشفى النور',    'hospital@carevia.test','hospital','01000000003'],
      ['صيدلية الشفاء',   'pharmacy@carevia.test','pharmacy','01000000004'],
      ['معمل المختبر',    'lab@carevia.test',     'laboratory','01000000005'],
      ['مركز أشعة الحياة','radiology@carevia.test','radiology','01000000006'],
      ['إدارة CareviaEGT','admin@carevia.test',   'admin',   '01000000007']
    ];
    var list = accounts();
    demo.forEach(function (d) {
      if (findByEmail(d[1])) return;
      var salt = Math.random().toString(36).slice(2, 10);
      list.push({
        id: uid('acc'), name: d[0], email: d[1], phone: d[3], role: d[2],
        pass: hashPassword('Demo@1234', salt), salt: salt,
        profile: { demo: true, entityId: d[2] === 'patient' || d[2] === 'admin' ? null : 1 },
        createdAt: new Date().toISOString()
      });
    });
    saveAccounts(list);
    Store.set('seeded', true);

    /* حجوزات تجريبية مربوطة بحساب المريض التجريبي */
    if (!Store.get('bookings', null) && window.HP_DATA && window.HP_DATA.demoBookings) {
      var patientAcc = findByEmail('patient@carevia.test');
      var seeded = window.HP_DATA.demoBookings.map(function (b, i) {
        return Object.assign({}, b, {
          number: 'CV-' + String(b.date || '').replace(/-/g, '').slice(2, 8) + '-' + (1000 + i),
          accountId: patientAcc ? patientAcc.id : null,
          status: i === 0 ? 'pending' : (b.status || 'confirmed')
        });
      });
      Store.set('bookings', seeded);
    }
  }

  function updateProfile(patch) {
    var a = currentAccount();
    if (!a) return null;
    var list = accounts().map(function (x) {
      if (x.id !== a.id) return x;
      return Object.assign({}, x, patch, { profile: Object.assign({}, x.profile, patch.profile || {}) });
    });
    saveAccounts(list);
    var fresh = currentAccount();
    if (fresh) Store.set('user', { id: fresh.id, name: fresh.name, email: fresh.email, phone: fresh.phone, role: fresh.role });
    return fresh;
  }

  /* ترقية الحسابات القديمة: ربط حساب الجهة بالجهة بتاعتها */
  function migrateEntityLinks() {
    var map = { 'doctor@carevia.test': 1, 'hospital@carevia.test': 1, 'pharmacy@carevia.test': 1,
                'lab@carevia.test': 1, 'radiology@carevia.test': 1 };
    var list = accounts(), changed = false;
    list.forEach(function (a) {
      if (map[a.email] && (!a.profile || a.profile.entityId === undefined)) {
        a.profile = Object.assign({}, a.profile, { entityId: map[a.email] });
        changed = true;
      }
    });
    if (changed) saveAccounts(list);
  }

  seedDemoAccounts();
  migrateEntityLinks();


  /* ==========================================================
     الحجوزات — تخزين موحّد بين لوحة المريض ولوحة الجهة
     ========================================================== */
  function arDigits(str) {
    var map = { '٠':'0','١':'1','٢':'2','٣':'3','٤':'4','٥':'5','٦':'6','٧':'7','٨':'8','٩':'9' };
    return String(str || '').replace(/[٠-٩]/g, function (d) { return map[d]; });
  }

  function timeTo24(label) {
    var t = arDigits(label).trim();
    var m = t.match(/(\d{1,2}):(\d{2})\s*([صم]?)/);
    if (!m) return null;
    var h = parseInt(m[1], 10);
    var min = m[2];
    var period = m[3];
    if (period === 'م' && h < 12) h += 12;
    if (period === 'ص' && h === 12) h = 0;
    return (h < 10 ? '0' + h : '' + h) + ':' + min;
  }

  function allBookings() { return Store.get('bookings', []); }
  function saveBookings(list) { return Store.set('bookings', list); }

  function bookingTaken(entityId, date, time, kind) {
    var want = kind ? normalizeKind(kind) : null;
    return allBookings().some(function (b) {
      if (want && normalizeKind(b.kind) !== want) return false;
      return String(b.entityId) === String(entityId) && b.date === date && b.time === time && b.status !== 'cancelled';
    });
  }

  function bookingIsPast(date, time) {
    var t = timeTo24(time) || '23:59';
    var when = new Date(date + 'T' + t + ':00');
    return when.getTime() < Date.now();
  }

  function newBookingNumber() {
    var list = allBookings(), n = '';
    do {
      var d = new Date();
      var stamp = String(d.getFullYear()).slice(2) + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2);
      n = 'CV-' + stamp + '-' + Math.floor(1000 + Math.random() * 9000);
    } while (list.some(function (b) { return b.number === n; }));
    return n;
  }

  function createBooking(data) {
    var name = String(data.name || '').trim();
    var phone = String(data.phone || '').trim();
    var date = String(data.date || '').trim();
    var time = String(data.time || '').trim();

    if (name.length < 3) return { ok: false, message: 'اكتب الاسم بالكامل.' };
    if (!/^01\d{9}$/.test(phone)) return { ok: false, message: 'رقم الموبايل لازم ١١ رقم يبدأ بـ 01.' };
    if (!date) return { ok: false, message: 'اختار اليوم.' };
    if (!time) return { ok: false, message: 'اختار الميعاد.' };
    if (bookingIsPast(date, time)) return { ok: false, message: 'الميعاد ده عدّى. اختار ميعاد جاي.' };
    if (bookingTaken(data.entityId, date, time, data.kind)) return { ok: false, message: 'الميعاد ده محجوز بالفعل. اختار ميعاد تاني.' };

    var me = currentAccount();
    var booking = {
      id: uid('BK'),
      number: newBookingNumber(),
      entityId: data.entityId,
      entity: data.entity,
      kind: normalizeKind(data.kind),
      name: name,
      phone: phone,
      date: date,
      time: time,
      status: 'pending',
      extra: data.extra || null,
      accountId: me ? me.id : null,
      createdAt: new Date().toISOString()
    };
    var list = allBookings();
    list.unshift(booking);
    saveBookings(list);
    pushNotification({
      title: 'حجز جديد رقم ' + booking.number,
      body: booking.entity + ' — ' + booking.date + ' ' + booking.time,
      kind: 'booking',
      ref: booking.id
    });
    return { ok: true, booking: booking };
  }

  function setBookingStatus(id, status) {
    var list = allBookings();
    var found = null;
    list = list.map(function (b) {
      if (b.id !== id) return b;
      found = Object.assign({}, b, { status: status, updatedAt: new Date().toISOString() });
      return found;
    });
    if (!found) return null;
    saveBookings(list);
    var labels = { confirmed: 'تم تأكيد الحجز', rejected: 'تم رفض الحجز', cancelled: 'تم إلغاء الحجز', completed: 'تم إكمال الحجز' };
    pushNotification({
      title: (labels[status] || 'تحديث حجز') + ' — ' + found.number,
      body: found.entity + ' — ' + found.date + ' ' + found.time,
      kind: 'booking',
      ref: found.id
    });
    return found;
  }

  function bookingsFor(entityId) {
    return allBookings().filter(function (b) { return String(b.entityId) === String(entityId); });
  }
  function bookingsForRole(entityId, kind) {
    var want = normalizeKind(kind);
    return allBookings().filter(function (b) {
      return String(b.entityId) === String(entityId) && normalizeKind(b.kind) === want;
    });
  }

  function pushNotification(n) {
    var list = notifications();
    list = [{ id: uid('ntf'), read: false, at: new Date().toISOString() }].concat(list);
    var merged = Object.assign(list[0], n);
    list[0] = merged;
    Store.set('notifications', list);
    paintBell();
    return merged;
  }


  /* ---------- جدول الحجوزات في لوحات الجهات ---------- */
  /* توحيد اسم نوع الجهة بين صفحات العرض واللوحات */
  var KIND_ALIASES = {
    doctors: 'doctor', hospitals: 'hospital', pharmacies: 'pharmacy',
    laboratories: 'laboratory', labs: 'laboratory',
    'radiology-centers': 'radiology', radiology: 'radiology'
  };
  var KIND_LABELS = {
    doctor: 'طبيب', hospital: 'مستشفى', pharmacy: 'صيدلية',
    laboratory: 'معمل تحاليل', radiology: 'مركز أشعة'
  };
  function normalizeKind(k) { return KIND_ALIASES[String(k || '')] || String(k || ''); }
  function kindLabel(k) { return KIND_LABELS[normalizeKind(k)] || ''; }

  /* هل الحجز بتاع الجهة صاحبة الحساب ده؟ */
  function bookingBelongsTo(b, account) {
    if (!account) return true;
    var eid = account.profile && account.profile.entityId;
    if (eid !== undefined && eid !== null && eid !== '') return String(b.entityId) === String(eid);
    return String(b.entity || '') === String(account.name || '');
  }

  function renderBookingTable(tbodyId, kind, account) {
    var tbody = document.getElementById(tbodyId);
    if (!tbody) return;
    var want = kind ? normalizeKind(kind) : null;
    var list = allBookings().filter(function (b) {
      if (want && normalizeKind(b.kind) !== want) return false;
      return bookingBelongsTo(b, account);
    });

    if (!list.length) {
      tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--text-soft)">مفيش طلبات لسه.</td></tr>';
      return;
    }

    tbody.innerHTML = list.map(function (b) {
      var actions = '';
      if (b.status === 'pending') {
        actions = '<div class="row-actions">' +
          '<button class="btn btn--sm" type="button" data-do="confirmed" data-id="' + b.id + '">قبول</button>' +
          '<button class="btn btn--ghost btn--sm" type="button" data-do="rejected" data-id="' + b.id + '">رفض</button>' +
        '</div>';
      } else if (b.status === 'confirmed') {
        actions = '<div class="row-actions">' +
          '<button class="btn btn--ghost btn--sm" type="button" data-do="completed" data-id="' + b.id + '">إكمال</button>' +
        '</div>';
      }
      return '<tr>' +
        '<td><b>' + escapeHtml(b.name) + '</b><br><small class="muted">' + escapeHtml(b.number || '') + (b.extra && b.extra.value ? ' — ' + escapeHtml(b.extra.value) : '') + '</small></td>' +
        '<td>' + escapeHtml(formatDate(b.date)) + '</td>' +
        '<td>' + escapeHtml(b.time || '') + '</td>' +
        '<td data-status>' + statusBadge(b.status) + '</td>' +
        '<td>' + actions + '</td>' +
      '</tr>';
    }).join('');

    qsa('[data-do]', tbody).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var updated = setBookingStatus(btn.getAttribute('data-id'), btn.getAttribute('data-do'));
        if (!updated) return;
        toast(updated.status === 'rejected' ? 'تم رفض الطلب' : updated.status === 'completed' ? 'تم إكمال الطلب' : 'تم تأكيد الطلب', updated.status === 'rejected' ? 'danger' : 'success');
        renderBookingTable(tbodyId, kind, account);
      });
    });
  }

  function paintKpis(kind, account) {
    var kpis = document.querySelectorAll('.kpis .kpi b');
    if (kpis.length < 2) return;
    var want = kind ? normalizeKind(kind) : null;
    var list = allBookings().filter(function (b) {
      if (want && normalizeKind(b.kind) !== want) return false;
      return bookingBelongsTo(b, account);
    });
    var today = new Date().toISOString().slice(0, 10);
    var pendingCount = list.filter(function (b) { return b.status === 'pending'; }).length;
    var todayCount = list.filter(function (b) { return b.date === today && b.status !== 'cancelled'; }).length;
    kpis[0].textContent = String(todayCount);
    kpis[1].textContent = String(pendingCount);
    document.querySelectorAll('[data-kpi="pending"]').forEach(function (el) { el.textContent = String(pendingCount); });
    document.querySelectorAll('[data-kpi="today"]').forEach(function (el) { el.textContent = String(todayCount); });
  }


  /* ---------- المفضلة ---------- */
  function favAll() { return Store.get('favorites', []); }
  function favHas(kind, id) {
    return favAll().some(function (f) { return String(f.id) === String(id) && f.kind === kind; });
  }
  function favToggle(item) {
    var list = favAll();
    var exists = list.some(function (f) { return String(f.id) === String(item.id) && f.kind === item.kind; });
    if (exists) {
      list = list.filter(function (f) { return !(String(f.id) === String(item.id) && f.kind === item.kind); });
    } else {
      list.unshift({ id: item.id, kind: item.kind, name: item.name, href: item.href });
    }
    Store.set('favorites', list);
    return !exists;
  }
  function bindFavButton() {
    var btn = document.getElementById('fav-btn');
    if (!btn) return;
    var id = btn.getAttribute('data-fav-id');
    var kind = btn.getAttribute('data-fav-kind');
    var name = btn.getAttribute('data-fav-name');
    var href = btn.getAttribute('data-fav-href') || (window.location.pathname.split('/').pop() + window.location.search);

    function paint() {
      var on = favHas(kind, id);
      btn.textContent = on ? '★ في المفضلة' : '☆ أضف للمفضلة';
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.classList.toggle('is-on', on);
    }
    btn.addEventListener('click', function () {
      var added = favToggle({ id: id, kind: kind, name: name, href: href });
      paint();
      toast(added ? 'تمت الإضافة للمفضلة' : 'تم الحذف من المفضلة', added ? 'success' : '');
    });
    paint();
  }

  /* ---------- الواجهة العامة ---------- */

  /* ==========================================================
     وحدة إضافية: كلمة المرور، الرسائل، التقييمات، مواعيد العمل
     ========================================================== */

  /* ---- تغيير / استعادة كلمة المرور ---- */
  function changePassword(currentPass, nextPass, confirmPass) {
    var a = currentAccount();
    if (!a) return { ok: false, errors: { form: 'لازم تكون داخل بحسابك.' } };
    var errors = {};
    if (hashPassword(String(currentPass || ''), a.salt) !== a.pass) errors.current = 'كلمة المرور الحالية غلط.';
    if (String(nextPass || '').length < 6) errors.next = 'كلمة المرور الجديدة ٦ أحرف على الأقل.';
    if (String(nextPass) !== String(confirmPass)) errors.confirm = 'كلمتين المرور مش متطابقتين.';
    if (Object.keys(errors).length) return { ok: false, errors: errors };
    var salt = Math.random().toString(36).slice(2, 10);
    var list = accounts().map(function (x) {
      return x.id === a.id ? Object.assign({}, x, { salt: salt, pass: hashPassword(nextPass, salt) }) : x;
    });
    saveAccounts(list);
    return { ok: true };
  }

  function resetPassword(email, phone, nextPass, confirmPass) {
    var errors = {};
    var acc = findByEmail(email);
    var cleanPhone = String(phone || '').replace(/\s|-/g, '');
    if (!acc) errors.email = 'مفيش حساب بالبريد ده.';
    else if (String(acc.phone || '').replace(/\s|-/g, '') !== cleanPhone) errors.phone = 'رقم الموبايل مش مطابق للرقم المسجّل على الحساب.';
    if (String(nextPass || '').length < 6) errors.next = 'كلمة المرور الجديدة ٦ أحرف على الأقل.';
    if (String(nextPass) !== String(confirmPass)) errors.confirm = 'كلمتين المرور مش متطابقتين.';
    if (Object.keys(errors).length) return { ok: false, errors: errors };
    var salt = Math.random().toString(36).slice(2, 10);
    var list = accounts().map(function (x) {
      return x.id === acc.id ? Object.assign({}, x, { salt: salt, pass: hashPassword(nextPass, salt) }) : x;
    });
    saveAccounts(list);
    return { ok: true, role: acc.role };
  }

  /* ---- الرسائل بين المريض والجهة (لكل حجز محادثة) ---- */
  function threads() { return Store.get('threads', []); }
  function threadFor(bookingId) {
    var list = threads();
    for (var i = 0; i < list.length; i++) if (list[i].bookingId === bookingId) return list[i];
    return null;
  }
  function threadOf(booking) {
    var t = threadFor(booking.id);
    if (t) return t;
    t = {
      id: uid('TH'), bookingId: booking.id, number: booking.number,
      entity: booking.entity, entityId: booking.entityId, kind: booking.kind,
      accountId: booking.accountId, patient: booking.name, messages: []
    };
    var list = threads(); list.unshift(t); Store.set('threads', list);
    return t;
  }
  function sendMessage(booking, from, text) {
    var clean = String(text || '').trim();
    if (clean.length < 1) return { ok: false, message: 'اكتب رسالة.' };
    var t = threadOf(booking);
    var list = threads().map(function (x) {
      if (x.id !== t.id) return x;
      x.messages = (x.messages || []).concat([{ from: from, text: clean, at: new Date().toISOString() }]);
      return x;
    });
    Store.set('threads', list);
    return { ok: true, thread: threadFor(booking.id) };
  }
  function threadsForPatient(accountId) {
    return threads().filter(function (t) { return t.accountId === accountId; });
  }
  function threadsForProvider(entityId, kind) {
    var want = normalizeKind(kind);
    return threads().filter(function (t) {
      return String(t.entityId) === String(entityId) && normalizeKind(t.kind) === want;
    });
  }

  /* ---- التقييمات ---- */
  function reviews() { return Store.get('reviews', []); }
  function removeReview(id) {
    var before = reviews();
    var after = before.filter(function (r) { return r.id !== id; });
    Store.set('reviews', after);
    return after.length < before.length;
  }
  function reviewsFor(entityId, kind) {
    var want = normalizeKind(kind);
    return reviews().filter(function (r) {
      return String(r.entityId) === String(entityId) && normalizeKind(r.kind) === want;
    });
  }
  function addReview(data) {
    var stars = Number(data.stars || 0);
    var text = String(data.text || '').trim();
    if (!(stars >= 1 && stars <= 5)) return { ok: false, message: 'اختار عدد النجوم من ١ لـ٥.' };
    if (text.length < 5) return { ok: false, message: 'اكتب رأيك في سطرين (٥ حروف على الأقل).' };
    var me = currentAccount();
    var item = {
      id: uid('RV'), entityId: data.entityId, kind: normalizeKind(data.kind),
      entity: data.entity, accountId: me ? me.id : null,
      name: me ? me.name : (data.name || 'مريض'),
      stars: stars, text: text, at: new Date().toISOString(), bookingId: data.bookingId || null
    };
    var list = reviews(); list.unshift(item); Store.set('reviews', list);
    if (data.bookingId) {
      var bs = allBookings().map(function (b) { return b.id === data.bookingId ? Object.assign({}, b, { reviewed: true }) : b; });
      saveBookings(bs);
    }
    return { ok: true, review: item };
  }
  function ratingOf(entityId, kind, fallback) {
    var list = reviewsFor(entityId, kind);
    if (!list.length) return fallback || 0;
    var sum = list.reduce(function (a, r) { return a + Number(r.stars || 0); }, 0);
    return Math.round((sum / list.length) * 10) / 10;
  }

  /* ---- مواعيد العمل لكل جهة ---- */
  function scheduleOf(key) {
    var all = Store.get('schedules', {});
    return all[key] || { closed: [], closedSlots: [] };
  }
  function saveSchedule(key, value) {
    var all = Store.get('schedules', {});
    all[key] = value;
    Store.set('schedules', all);
    return value;
  }
  function scheduleKey(kind, id) { return normalizeKind(kind) + ':' + id; }
  function slotOpen(kind, id, date, time) {
    var sc = scheduleOf(scheduleKey(kind, id));
    if ((sc.closed || []).indexOf(date) >= 0) return false;
    if ((sc.closedSlots || []).indexOf(time) >= 0) return false;
    return true;
  }

  /* ---- أرقام الصفحة الرئيسية من الداتا الفعلية ---- */
  function stats() {
    var d = window.HP_DATA || {};
    var count = function (k) { return (d[k] || []).length; };
    return {
      doctors: count('doctors'), hospitals: count('hospitals'), pharmacies: count('pharmacies'),
      laboratories: count('laboratories'), radiology: count('radiology')
    };
  }


  /* ---------- كتابة الروشتات والنتايج من لوحة الجهة ---------- */
  function nextSeqId(prefix, list) {
    var n = 1;
    (list || []).forEach(function (r) {
      var m = String(r.id || '').match(/(\d+)$/);
      if (m) n = Math.max(n, parseInt(m[1], 10) + 1);
    });
    return prefix + '-' + n;
  }
  function todayISO() {
    var d = new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  function addPrescription(data) {
    var list = Store.get('prescriptions', []);
    var rx = {
      id: nextSeqId('RX', list),
      doctor: data.doctor || '',
      specialty: data.specialty || '',
      date: data.date || todayISO(),
      status: 'active',
      meds: data.meds || [],
      patientId: data.patientId || null
    };
    list.unshift(rx);
    Store.set('prescriptions', list);
    pushNotification({ title: 'روشتة جديدة', body: (rx.doctor || 'الطبيب') + ' أضاف روشتة لملفك', kind: 'prescription', ref: rx.id });
    return rx;
  }
  function addResult(data) {
    var list = Store.get('results', []);
    var rs = {
      id: nextSeqId('RS', list),
      name: data.name || '',
      lab: data.lab || '',
      date: data.date || todayISO(),
      status: 'ready',
      summary: data.summary || '',
      patientId: data.patientId || null
    };
    list.unshift(rs);
    Store.set('results', list);
    pushNotification({ title: 'نتيجة جديدة', body: (rs.lab || 'الجهة') + ' — ' + rs.name, kind: 'result', ref: rs.id });
    return rs;
  }

  window.HP = {
    Store: Store,
    user: currentUser,
    setUser: setUser,
    logout: logout,
    toast: toast,
    qs: qs,
    qsa: qsa,
    escapeHtml: escapeHtml,
    formatDate: formatDate,
    statusBadge: statusBadge,
    uid: uid,
    notifications: notifications,
    unreadCount: unreadCount,
    markAllRead: markAllRead,
    paintBell: paintBell,
    paintUser: paintUser,
    ROLES: ROLES,
    ADMIN_CODE: ADMIN_CODE,
    Bookings: {
      all: allBookings,
      create: createBooking,
      setStatus: setBookingStatus,
      forEntity: bookingsFor,
      forRole: bookingsForRole,
      isTaken: bookingTaken,
      isPast: bookingIsPast,
      timeTo24: timeTo24,
      arDigits: arDigits
    },
    renderBookingTable: renderBookingTable,
    kindLabel: kindLabel,
    normalizeKind: normalizeKind,
    paintKpis: paintKpis,
    Favorites: { all: favAll, has: favHas, toggle: favToggle, bindButton: bindFavButton },
    pushNotification: pushNotification,
    Write: { addPrescription: addPrescription, addResult: addResult },
    Auth: {
      register: register,
      login: login,
      logout: logoutAccount,
      current: currentAccount,
      guard: guard,
      homeFor: homeFor,
      loginPageFor: loginPageFor,
      accounts: accounts,
      findByEmail: findByEmail,
      updateProfile: updateProfile,
      hashPassword: hashPassword,
      changePassword: changePassword,
      resetPassword: resetPassword
    },
    Messages: {
      list: threads,
      forPatient: threadsForPatient,
      forProvider: threadsForProvider,
      forBooking: threadFor,
      open: threadOf,
      send: sendMessage
    },
    Reviews: { all: reviews, for: reviewsFor, add: addReview, rating: ratingOf, remove: removeReview },
    Schedule: { get: scheduleOf, save: saveSchedule, key: scheduleKey, isOpen: slotOpen },
    stats: stats
  };
})();
