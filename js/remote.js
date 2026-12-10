/* remote.js — طبقة Supabase
   نفس الواجهة بالحرف، بس البيانات بقت في قاعدة بيانات حقيقية مشتركة بين كل الأجهزة.
   لو القيمتين في config.js فاضيين، الملف ده مابيعملش حاجة والموقع بيشتغل محليًا زي الأول. */
(function () {
  'use strict';

  var cfg = window.HP_CONFIG || {};
  var URL_ = cfg.SUPABASE_URL;
  var KEY_ = cfg.SUPABASE_ANON_KEY;
  var enabled = !!(URL_ && KEY_);
  var sb = null;
  var myProfile = null;
  var providers = [];      // صفوف public_providers
  var scheduleRows = [];   // صفوف provider_schedule

  /* ---------- تحميل SDK عند الحاجة بس ---------- */
  function loadSdk() {
    return new Promise(function (resolve, reject) {
      if (window.supabase && window.supabase.createClient) return resolve();
      var s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
      s.onload = function () { resolve(); };
      s.onerror = function () { reject(new Error('تعذّر تحميل Supabase SDK')); };
      document.head.appendChild(s);
    });
  }

  function client() {
    if (!sb) sb = window.supabase.createClient(URL_, KEY_);
    return sb;
  }

  function fail(msg) { console.error('[supabase]', msg); }

  /* ---------- تحويلات بين صفوف الداتا بيز وشكل الواجهة ---------- */
  function providerByEntity(kind, entityId) {
    for (var i = 0; i < providers.length; i++) {
      if (providers[i].role === kind && String(providers[i].entity_id) === String(entityId)) return providers[i];
    }
    return null;
  }
  function providerById(id) {
    for (var i = 0; i < providers.length; i++) if (providers[i].id === id) return providers[i];
    return null;
  }

  function parseExtra(x) {
    if (!x) return null;
    try { return JSON.parse(x); } catch (e) { return { label: '', value: String(x) }; }
  }

  function bookingRowToObj(b) {
    return {
      id: b.id,
      number: b.number,
      entityId: b.entity_id,
      entity: b.entity_name,
      kind: b.kind,
      name: b.patient_name,
      phone: b.patient_phone,
      date: b.date,
      time: (b.time || '').slice(0, 5),
      status: b.status,
      extra: parseExtra(b.extra),
      accountId: b.patient_id,
      providerId: b.provider_id,
      createdAt: b.created_at
    };
  }

  function reviewRowToObj(r) {
    return {
      id: r.id,
      entityId: r.entity_id,
      kind: r.kind,
      entity: r.entity_name,
      stars: r.stars,
      text: r.body,
      accountId: r.patient_id,
      bookingId: r.booking_id,
      name: 'مريض',
      at: r.created_at
    };
  }

  function notifRowToObj(n) {
    return { id: n.id, title: n.title, body: n.body, kind: n.kind, ref: n.ref, read: n.read, at: n.created_at };
  }

  /* ---------- تحميل كل البيانات في الكاش المحلي ---------- */
  function hydrate() {
    var c = client();
    return c.auth.getSession().then(function (res) {
      var session = res.data.session;
      if (!session) return { session: null };

      return c.from('profiles').select('*').eq('id', session.user.id).single().then(function (p) {
        if (p.error || !p.data) return { session: session, profile: null };
        myProfile = p.data;
        var acc = {
          id: myProfile.id,
          name: myProfile.name,
          email: myProfile.email,
          phone: myProfile.phone,
          role: myProfile.role,
          status: myProfile.status,
          profile: { entityId: myProfile.entity_id, demo: false },
          createdAt: myProfile.created_at
        };
        HP.Store.set('accounts', [acc]);
        HP.Store.set('session', { userId: acc.id, at: Date.now() });
        HP.Store.set('user', { id: acc.id, name: acc.name, email: acc.email, phone: acc.phone, role: acc.role });
        return { session: session, profile: acc };
      });
    }).then(function (state) {
      var c2 = client();
      var jobs = [
        c2.from('public_providers').select('*').then(function (r) { providers = r.data || []; }),
        c2.from('provider_schedule').select('*').then(function (r) { scheduleRows = r.data || []; }),
        c2.from('reviews').select('*').order('created_at', { ascending: false }).then(function (r) {
          HP.Store.set('reviews', (r.data || []).map(reviewRowToObj));
        })
      ];

      if (state.session) {
        jobs.push(c2.from('bookings').select('*').order('created_at', { ascending: false }).then(function (r) {
          HP.Store.set('bookings', (r.data || []).map(bookingRowToObj));
        }));
        jobs.push(c2.from('messages').select('*').order('created_at').then(function (r) {
          HP.Store.set('threads', buildThreads(r.data || []));
        }));
        jobs.push(c2.from('favorites').select('*').then(function (r) {
          HP.Store.set('favorites', (r.data || []).map(function (f) {
            return { id: f.entity_id, kind: f.kind, name: f.name, href: f.href };
          }));
        }));
        jobs.push(c2.from('notifications').select('*').order('created_at', { ascending: false }).limit(50).then(function (r) {
          HP.Store.set('notifications', (r.data || []).map(notifRowToObj));
        }));
      }

      return Promise.all(jobs).then(function () {
        HP.Store.set('schedules', buildSchedules());
        var rv = {};
        HP.Store.get('reviews', []).forEach(function (x) { if (x.bookingId) rv[x.bookingId] = true; });
        HP.Store.set('bookings', HP.Store.get('bookings', []).map(function (b) { return rv[b.id] ? Object.assign({}, b, { reviewed: true }) : b; }));
        return state;
      });
    });
  }

  function buildThreads(rows) {
    var bookings = HP.Store.get('bookings', []);
    var byId = {};
    bookings.forEach(function (b) { byId[b.id] = b; });
    var map = {};
    rows.forEach(function (m) {
      var b = byId[m.booking_id];
      if (!b) return;
      if (!map[m.booking_id]) {
        map[m.booking_id] = {
          id: 'TH-' + m.booking_id,
          bookingId: m.booking_id,
          number: b.number,
          entity: b.entity,
          entityId: b.entityId,
          kind: b.kind,
          accountId: b.accountId,
          patient: b.name,
          messages: []
        };
      }
      map[m.booking_id].messages.push({ from: m.sender_role, text: m.body, at: m.created_at, id: m.id });
    });
    return Object.keys(map).map(function (k) { return map[k]; });
  }

  function buildSchedules() {
    var out = {};
    scheduleRows.forEach(function (s) {
      var p = providerById(s.provider_id);
      if (!p) return;
      out[p.role + ':' + p.entity_id] = {
        closed: s.closed_days || [],
        closedSlots: s.closed_slots || []
      };
    });
    return out;
  }

  /* ---------- المصادقة ---------- */
  function login(email, password) {
    return client().auth.signInWithPassword({ email: email, password: password }).then(function (res) {
      if (res.error) {
        var msg = res.error.message || '';
        var errors = {};
        if (/Invalid login/i.test(msg)) { errors.password = 'كلمة المرور غلط.'; }
        else if (/Email not confirmed/i.test(msg)) { errors.email = 'لازم تأكيد البريد أول. اتحقق من بريدك.'; }
        else { errors.email = 'مش قادرين ندخّلك: ' + msg; }
        return { ok: false, errors: errors };
      }
      return hydrate().then(function (st) {
        if (!st.profile) return { ok: false, errors: { email: 'الحساب اتعمل بس الملف الشخصي مش موجود. جرّب تاني.' } };
        if (st.profile.status === 'pending') {
          return { ok: true, account: st.profile, notice: 'حسابك مستني توثيق الإدارة قبل ما تقدر تستخدمه.' };
        }
        if (st.profile.status === 'rejected') {
          return { ok: false, errors: { email: 'الحساب ده مرفوض. تواصل مع الإدارة.' } };
        }
        return { ok: true, account: st.profile };
      });
    });
  }

  function register(data) {
    var meta = { name: data.name, role: data.role, phone: data.phone };
    if (data.entityId !== undefined && data.entityId !== null) meta.entity_id = String(data.entityId);
    return client().auth.signUp({
      email: data.email,
      password: data.password,
      options: { data: meta }
    }).then(function (res) {
      if (res.error) {
        var msg = res.error.message || '';
        var errors = {};
        if (/already registered|already exists/i.test(msg)) errors.email = 'البريد ده متسجّل قبل كده.';
        else errors.email = msg;
        return { ok: false, errors: errors };
      }
      if (!res.data.session) {
        // الحساب اتعمل بس محتاج تأكيد بريد
        return { ok: true, needsConfirm: true, account: null };
      }
      return hydrate().then(function (st) { return { ok: true, account: st.profile }; });
    });
  }

  function logout() {
    return client().auth.signOut().then(function () {
      ['accounts', 'session', 'user', 'bookings', 'threads', 'reviews', 'favorites', 'notifications'].forEach(function (k) {
        try { localStorage.removeItem('hp.v2.' + k); } catch (e) {}
      });
    });
  }

  function updateProfile(patch) {
    if (!myProfile) return Promise.resolve(null);
    var row = {};
    if (patch.name) row.name = patch.name;
    if (patch.phone) row.phone = patch.phone;
    return client().from('profiles').update(row).eq('id', myProfile.id).then(function (r) {
      if (r.error) { fail(r.error.message); return null; }
      myProfile = Object.assign({}, myProfile, row);
      return myProfile;
    });
  }

  function changePassword(next) {
    return client().auth.updateUser({ password: next }).then(function (r) {
      return r.error ? { ok: false, message: r.error.message } : { ok: true };
    });
  }

  function resetPassword(email) {
    return client().auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + '/login.html' }).then(function (r) {
      return r.error ? { ok: false, message: r.error.message } : { ok: true };
    });
  }

  /* ---------- الكتابة (write-through) ---------- */
  function createBooking(b) {
    var p = providerByEntity(b.kind, b.entityId);
    var row = {
      number: b.number,
      patient_id: b.accountId,
      patient_name: b.name,
      patient_phone: b.phone,
      provider_id: p ? p.id : null,
      entity_id: b.entityId,
      entity_name: b.entity,
      kind: b.kind,
      date: b.date,
      time: b.time,
      status: b.status || 'pending',
      extra: b.extra ? JSON.stringify(b.extra) : null
    };
    function attempt(tries) {
      return client().from('bookings').insert(row).select().single().then(function (r) {
        if (r.error) {
          if (r.error.code === '23505') {
            if (/number/i.test(r.error.message || '') && tries < 3) {
              row.number = row.number + '-' + Math.floor(Math.random() * 90 + 10);
              return attempt(tries + 1);
            }
            return { ok: false, message: 'الميعاد ده محجوز بالفعل. اختار ميعاد تاني.' };
          }
          return { ok: false, message: 'مش قادرين نحفظ الحجز: ' + r.error.message };
        }
        return { ok: true, booking: bookingRowToObj(r.data) };
      });
    }
    return attempt(0);
  }

  function setBookingStatus(id, status) {
    return client().from('bookings').update({ status: status, updated_at: new Date().toISOString() }).eq('id', id).then(function (r) {
      if (r.error) { fail(r.error.message); return null; }
      var list = HP.Store.get('bookings', []).map(function (b) {
        return b.id === id ? Object.assign({}, b, { status: status }) : b;
      });
      HP.Store.set('bookings', list);
      return list.filter(function (b) { return b.id === id; })[0] || null;
    });
  }

  function sendMessage(bookingId, senderRole, body) {
    return client().from('messages').insert({
      booking_id: bookingId,
      sender_id: myProfile ? myProfile.id : null,
      sender_role: senderRole,
      body: body
    }).select().single().then(function (r) {
      if (r.error) return { ok: false, message: 'الرسالة مابعتتش: ' + r.error.message };
      return { ok: true, message: r.data };
    });
  }

  function addReview(rv) {
    return client().from('reviews').insert({
      booking_id: rv.bookingId,
      provider_id: (providerByEntity(rv.kind, rv.entityId) || {}).id || null,
      patient_id: rv.accountId,
      entity_id: rv.entityId,
      kind: rv.kind,
      entity_name: rv.entity,
      stars: rv.stars,
      body: rv.text
    }).select().single().then(function (r) {
      if (r.error) {
        if (r.error.code === '23505') return { ok: false, message: 'الحجز ده اتقيّم قبل كده.' };
        return { ok: false, message: 'التقييم ماتحفظش: ' + r.error.message };
      }
      return { ok: true, review: r.data };
    });
  }

  function removeReview(id) {
    return client().from('reviews').delete().eq('id', id).then(function (r) {
      if (r.error) return { ok: false, message: r.error.message };
      HP.Store.set('reviews', HP.Store.get('reviews', []).filter(function (x) { return x.id !== id; }));
      return { ok: true };
    });
  }

  function saveSchedule(kind, entityId, closed, closedSlots) {
    if (!myProfile) return Promise.resolve({ ok: false });
    return client().from('provider_schedule').upsert({
      provider_id: myProfile.id,
      closed_days: closed || [],
      closed_slots: closedSlots || [],
      updated_at: new Date().toISOString()
    }).then(function (r) {
      if (r.error) return { ok: false, message: r.error.message };
      return { ok: true };
    });
  }

  function toggleFavorite(item, on) {
    if (!myProfile) return Promise.resolve({ ok: false });
    var q = on
      ? client().from('favorites').insert({ user_id: myProfile.id, kind: item.kind, entity_id: Number(item.id), name: item.name, href: item.href })
      : client().from('favorites').delete().eq('user_id', myProfile.id).eq('kind', item.kind).eq('entity_id', Number(item.id));
    return q.then(function (r) {
      if (r.error) return { ok: false, message: r.error.message };
      return { ok: true };
    });
  }

  function markAllRead() {
    if (!myProfile) return Promise.resolve();
    return client().from('notifications').update({ read: true }).eq('user_id', myProfile.id).eq('read', false).then(function () {});
  }

  function approveAccount(id, status) {
    return client().from('profiles').update({ status: status }).eq('id', id).then(function (r) {
      if (r.error) return { ok: false, message: r.error.message };
      return { ok: true };
    });
  }

  /* ---------- التحديث اللحظي ---------- */
  var reloadPending = false;
  function softRefresh() {
    var el = document.activeElement;
    var typing = el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT');
    if (typing) { reloadPending = true; return; }
    hydrate().then(function () { window.location.reload(); });
  }
  document.addEventListener('focusout', function () {
    if (reloadPending) { reloadPending = false; setTimeout(softRefresh, 400); }
  });

  function subscribe() {
    if (!myProfile) return;
    var c = client();
    ['bookings', 'messages', 'notifications', 'reviews'].forEach(function (table) {
      c.channel('hp-' + table)
        .on('postgres_changes', { event: '*', schema: 'public', table: table }, function () { softRefresh(); })
        .subscribe();
    });
  }

  /* ---------- نقطة الدخول ---------- */
  function ready() {
    if (!enabled) return Promise.resolve(false);
    return loadSdk().then(function () {
      return hydrate();
    }).then(function (st) {
      if (st && st.session) subscribe();
      return true;
    }).catch(function (e) {
      fail(e && e.message);
      return false;
    });
  }

  window.HP = window.HP || {};
  window.HP.remote = {
    enabled: enabled,
    ready: ready,
    hydrate: hydrate,
    login: login,
    register: register,
    logout: logout,
    updateProfile: updateProfile,
    changePassword: changePassword,
    resetPassword: resetPassword,
    createBooking: createBooking,
    setBookingStatus: setBookingStatus,
    sendMessage: sendMessage,
    addReview: addReview,
    removeReview: removeReview,
    saveSchedule: saveSchedule,
    toggleFavorite: toggleFavorite,
    markAllRead: markAllRead,
    approveAccount: approveAccount,
    client: client,
    profile: function () { return myProfile; }
  };
})();
