/* settings.js — إعدادات حساب الجهة (طبيب / مستشفى / صيدلية / معمل / أشعة / إدارة) */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    var account = HP.Auth.current();
    if (!account) {
      window.location.href = 'login.html?next=settings.html';
      return;
    }
    var dash = HP.Auth.homeFor ? HP.Auth.homeFor(account.role) : 'index.html';
    var back = document.getElementById('back-dash');
    if (back) back.href = dash;

    var p = account.profile || {};
    var isDoctor = HP.normalizeKind(account.role) === 'doctor';
    document.querySelectorAll('[data-only="doctor"]').forEach(function (el) {
      el.hidden = !isDoctor;
    });

    var f = {
      name: document.getElementById('s-name'),
      phone: document.getElementById('s-phone'),
      email: document.getElementById('s-email'),
      address: document.getElementById('s-address'),
      specialty: document.getElementById('s-specialty'),
      fee: document.getElementById('s-fee'),
      about: document.getElementById('s-about'),
      services: document.getElementById('s-services')
    };
    f.name.value = account.name || '';
    f.phone.value = account.phone || '';
    f.email.value = account.email || '';
    f.address.value = p.address || '';
    if (f.specialty) f.specialty.value = p.specialty || '';
    if (f.fee) f.fee.value = p.fee || '';
    f.about.value = p.about || '';
    f.services.value = (p.services || []).join('\n');

    var form = document.getElementById('prov-form');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      function flag(el, bad, msg) {
        var field = el.closest('.field');
        field.classList.toggle('has-error', bad);
        var err = field.querySelector('.field__error');
        if (err) { err.hidden = !bad; if (msg) err.textContent = msg; }
        if (bad) ok = false;
      }
      flag(f.name, f.name.value.trim().length < 3);
      flag(f.phone, !/^01\d{9}$/.test(f.phone.value.trim().replace(/\s|-/g, '')));
      if (!ok) { HP.toast('راجع البيانات', 'danger'); return; }
      HP.Auth.updateProfile({
        name: f.name.value.trim(),
        phone: f.phone.value.trim(),
        profile: {
          address: f.address.value.trim(),
          about: f.about.value.trim(),
          services: f.services.value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean),
          specialty: isDoctor ? f.specialty.value.trim() : p.specialty,
          fee: isDoctor ? Number(f.fee.value || 0) : p.fee
        }
      });
      HP.paintUser();
      HP.toast('تم حفظ البيانات ✓', 'success');
    });

    var passForm = document.getElementById('password-form');
    var uname = document.getElementById('c-username');
    if (uname) uname.value = account.email;
    passForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var cur = document.getElementById('c-current');
      var nxt = document.getElementById('c-next');
      var cnf = document.getElementById('c-confirm');
      var ok = true;
      function flag(el, bad, msg) {
        var field = el.closest('.field');
        field.classList.toggle('has-error', bad);
        var err = field.querySelector('.field__error');
        if (err) { err.hidden = !bad; if (msg) err.textContent = msg; }
        if (bad) ok = false;
      }
      Promise.resolve(HP.Auth.changePassword(cur.value, nxt.value, cnf.value)).then(function (res) {
        if (!res.ok) {
          var er = res.errors || { current: res.message };
          flag(cur, !!er.current, er.current);
          flag(nxt, !!er.next, er.next);
          flag(cnf, !!er.confirm, er.confirm);
          return;
        }
        cur.value = nxt.value = cnf.value = '';
        HP.toast('تم تغيير كلمة المرور ✓', 'success');
      });
    });
  });
})();
