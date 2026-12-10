/* remote-bridge.js — بيوصّل دوال الموقع (HP.*) بقاعدة البيانات الحقيقية
   لو config.js فاضي مابيعملش حاجة. كل العمليات بتتحفظ محليًا الأول (سريع)
   وبعدها بتتكتب في Supabase، ولو فشلت بترجع الواجهة لحالتها وتظهر رسالة خطأ. */
(function () {
  'use strict';
  if (!window.HP || !HP.remote || !HP.remote.enabled) return;

  var R = HP.remote;
  var S = HP.Store;
  var KEYS = ['bookings', 'threads', 'reviews', 'notifications', 'favorites', 'schedules', 'session'];

  /* ---------- تنضيف عند الخروج ---------- */
  function wipeLocal() {
    ['accounts', 'session', 'user', 'bookings', 'threads', 'reviews', 'favorites', 'notifications', 'schedules'].forEach(function (k) {
      try { localStorage.removeItem('hp.v2.' + k); } catch (e) {}
    });
    try {
      Object.keys(localStorage).forEach(function (k) { if (/^sb-.*-auth-token/.test(k)) localStorage.removeItem(k); });
    } catch (e) {}
  }
  document.addEventListener('click', function (e) {
    var out = e.target.closest ? e.target.closest('[data-logout]') : null;
    if (!out) return;
    var c = R.client();
    wipeLocal();
    try { c.auth.signOut(); } catch (err) {}
  }, true);
  HP.Auth.logout = function () { wipeLocal(); try { R.client().auth.signOut(); } catch (e) {} };

  /* ---------- المصادقة ---------- */
  var emailRe = /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/;

  HP.Auth.login = function (email, password, expectedRole) {
    return R.login(String(email || '').trim().toLowerCase(), String(password || '')).then(function (res) {
      if (!res.ok) return res;
      if (expectedRole && res.account.role !== expectedRole) {
        wipeLocal();
        try { R.client().auth.signOut(); } catch (e) {}
        var label = (HP.ROLES[expectedRole] || {}).label || expectedRole;
        return { ok: false, errors: { email: 'الحساب ده مش حساب ' + label + '. ادخل من الصفحة المناسبة لنوعه.' } };
      }
      return res;
    });
  };

  HP.Auth.register = function (data) {
    var errors = {};
    var name = String(data.name || '').trim();
    var email = String(data.email || '').trim().toLowerCase();
    var phone = String(data.phone || '').trim();
    var pass = String(data.password || '');
    var role = data.role || 'patient';
    if (name.length < 3) errors.name = 'اكتب الاسم (٣ حروف على الأقل).';
    if (!emailRe.test(email)) errors.email = 'اكتب بريد إلكتروني صحيح.';
    if (!/^01\d{9}$/.test(phone)) errors.phone = 'رقم الموبايل لازم ١١ رقم ويبدأ بـ 01.';
    if (pass.length < 6) errors.password = 'كلمة المرور ٦ أحرف على الأقل.';
    if (pass !== String(data.password2 || '')) errors.password2 = 'كلمتين المرور مش متطابقتين.';
    if (!HP.ROLES[role]) errors.role = 'نوع الحساب غير معروف.';
    if (role === 'admin') errors.adminCode = 'حسابات الإدارة بتتعمل من لوحة Supabase بس، مش من الموقع.';
    if (data.nationalId && !/^\d{14}$/.test(String(data.nationalId).trim())) errors.nationalId = 'الرقم القومي لازم ١٤ رقم.';
    if (!data.terms) errors.terms = 'لازم توافق على الشروط والأحكام.';
    if (Object.keys(errors).length) return Promise.resolve({ ok: false, errors: errors });
    var entityId = role === 'patient' ? null : ((data.profile && data.profile.entityId) || 1);
    return R.register({ name: name, email: email, phone: phone, password: pass, role: role, entityId: entityId });
  };

  HP.Auth.changePassword = function (cur, next, confirm) {
    var errors = {};
    var me = HP.Auth.current();
    if (!me) return Promise.resolve({ ok: false, errors: { current: 'لازم تكون داخل بحسابك.' } });
    if (String(next || '').length < 6) errors.next = 'كلمة المرور الجديدة ٦ أحرف على الأقل.';
    if (String(next) !== String(confirm)) errors.confirm = 'كلمتين المرور مش متطابقتين.';
    if (Object.keys(errors).length) return Promise.resolve({ ok: false, errors: errors });
    // نتأكد من كلمة المرور الحالية بإعادة تسجيل الدخول
    return R.client().auth.signInWithPassword({ email: me.email, password: String(cur || '') }).then(function (r) {
      if (r.error) return { ok: false, errors: { current: 'كلمة المرور الحالية غلط.' } };
      return R.changePassword(next).then(function (x) {
        return x.ok ? x : { ok: false, errors: { next: x.message } };
      });
    });
  };

  HP.Auth.resetPassword = function (email) { return R.resetPassword(email); };

  var origUpdate = HP.Auth.updateProfile;
  HP.Auth.updateProfile = function (patch) {
    var out = origUpdate(patch);
    R.updateProfile(patch).then(function (p) { if (!p) HP.toast('التعديل ماتحفظش على السيرفر', 'danger'); });
    return out;
  };

  /* ---------- الحجوزات ---------- */
  var origCreate = HP.Bookings.create;
  HP.Bookings.create = function (data) {
    var me = HP.Auth.current();
    if (!me) return { ok: false, message: 'سجّل دخول الأول عشان تحجز.' };
    var res = origCreate(data);
    if (!res.ok) return res;
    var local = res.booking;
    R.createBooking(local).then(function (r) {
      var list = S.get('bookings', []);
      if (!r.ok) {
        S.set('bookings', list.filter(function (b) { return b.id !== local.id; }));
        HP.toast(r.message, 'danger');
        setTimeout(function () { window.location.reload(); }, 1500);
        return;
      }
      S.set('bookings', list.map(function (b) { return b.id === local.id ? r.booking : b; }));
    });
    return res;
  };

  var origStatus = HP.Bookings.setStatus;
  HP.Bookings.setStatus = function (id, status) {
    var out = origStatus(id, status);
    R.setBookingStatus(id, status).then(function () {});
    return out;
  };

  /* ---------- الرسائل ---------- */
  var origSend = HP.Messages.send;
  HP.Messages.send = function (booking, from, text) {
    var res = origSend(booking, from, text);
    if (res.ok) {
      R.sendMessage(booking.id, from, String(text).trim()).then(function (r) {
        if (!r.ok) HP.toast(r.message, 'danger');
      });
    }
    return res;
  };

  /* ---------- التقييمات ---------- */
  var origAdd = HP.Reviews.add;
  HP.Reviews.add = function (data) {
    var res = origAdd(data);
    if (res.ok) {
      var local = res.review;
      R.addReview(Object.assign({}, local, { bookingId: data.bookingId })).then(function (r) {
        if (!r.ok) {
          S.set('reviews', S.get('reviews', []).filter(function (x) { return x.id !== local.id; }));
          HP.toast(r.message, 'danger');
        }
      });
    }
    return res;
  };

  var origRemove = HP.Reviews.remove;
  HP.Reviews.remove = function (id) {
    var ok = origRemove(id);
    if (ok) R.removeReview(id).then(function (r) { if (!r.ok) HP.toast('الحذف ماتحفظش: ' + r.message, 'danger'); });
    return ok;
  };

  /* ---------- مواعيد العمل ---------- */
  var origSave = HP.Schedule.save;
  HP.Schedule.save = function (key, value) {
    var out = origSave(key, value);
    var parts = String(key).split(':');
    R.saveSchedule(parts[0], parts[1], value.closed || [], value.closedSlots || []).then(function (r) {
      if (r && r.ok === false) HP.toast('مواعيد العمل ماتحفظتش: ' + (r.message || ''), 'danger');
    });
    return out;
  };

  /* ---------- المفضلة والإشعارات ---------- */
  var origFav = HP.Favorites.toggle;
  HP.Favorites.toggle = function (item) {
    var on = origFav(item);
    if (HP.Auth.current()) R.toggleFavorite(item, on);
    return on;
  };
  var origRead = HP.markAllRead;
  HP.markAllRead = function () { origRead(); R.markAllRead(); };

  /* ---------- مزامنة عند فتح أي صفحة ---------- */
  function snap() { return JSON.stringify(KEYS.map(function (k) { return S.get(k, null); })); }
  var before = snap();
  var hadSession = !!S.get('session', null);

  R.ready().then(function (ok) {
    if (!ok) return;
    var after = snap();
    var guardKey = 'hp.reloaded';
    var last = Number(sessionStorage.getItem(guardKey) || 0);
    var changed = before !== after || (hadSession && !S.get('session', null));
    if (changed && Date.now() - last > 4000) {
      sessionStorage.setItem(guardKey, String(Date.now()));
      window.location.reload();
    }
  });

  /* ---------- رابط استعادة كلمة المرور ---------- */
  R.client && setTimeout(function () {
    try {
      var c = R.client();
      c.auth.onAuthStateChange(function (event) {
        if (event !== 'PASSWORD_RECOVERY') return;
        var p = window.prompt('اكتب كلمة المرور الجديدة (٦ أحرف على الأقل):');
        if (!p || p.length < 6) { HP.toast('كلمة المرور لازم ٦ أحرف على الأقل', 'danger'); return; }
        R.changePassword(p).then(function (r) {
          HP.toast(r.ok ? 'تم تغيير كلمة المرور ✓ سجّل دخول بيها' : ('مش قادرين نغيّر: ' + r.message), r.ok ? 'success' : 'danger');
          if (r.ok) { wipeLocal(); c.auth.signOut(); }
        });
      });
    } catch (e) {}
  }, 0);
})();
