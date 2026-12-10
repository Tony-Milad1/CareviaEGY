/* ==========================================================
   login-role.js — دخول جهة محددة (طبيب/مستشفى/صيدلية/معمل/أشعة/إدارة)
   بيفحص إن الحساب فعلاً من النوع الصح
   ========================================================== */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var form = document.getElementById('login-form');
    if (!form) return;
    var role = form.getAttribute('data-role') || 'patient';
    var emailEl = document.getElementById('email');
    var passEl = document.getElementById('password');

    var me = HP.Auth.current();
    if (me) { window.location.replace(HP.Auth.homeFor(me.role)); return; }

    function clearErrors() {
      HP.qsa('.field.has-error', form).forEach(function (f) { f.classList.remove('has-error'); });
      HP.qsa('.field__error', form).forEach(function (e) { e.hidden = true; });
    }
    function showErrors(errors) {
      clearErrors();
      var first = null;
      Object.keys(errors).forEach(function (key) {
        var el = form.querySelector('[data-err="' + key + '"]');
        if (!el) return;
        el.hidden = false;
        el.textContent = errors[key];
        var field = el.closest('.field');
        if (field) { field.classList.add('has-error'); if (!first) first = field; }
      });
      if (first) { var i = first.querySelector('input'); if (i) i.focus(); }
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      Promise.resolve(HP.Auth.login(emailEl.value, passEl.value, role)).then(function (res) {
      if (!res.ok) {
        showErrors(res.errors);
        HP.toast('بيانات الدخول غير صحيحة', 'danger');
        return;
      }
      var btn = form.querySelector('button[type="submit"]');
      if (btn) { btn.disabled = true; btn.textContent = 'جاري الدخول…'; }
      HP.toast('أهلاً بيك تاني 👋', 'success');
      if (res.notice) HP.toast(res.notice, 'success');
      setTimeout(function () { window.location.href = HP.Auth.homeFor(res.account.role); }, 500);
      });
    });
  });
})();
