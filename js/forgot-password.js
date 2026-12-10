/* forgot-password.js — استعادة كلمة المرور (تحقق بالبريد + الموبايل) */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    var form = document.getElementById('reset-form');
    if (!form) return;

    function flag(input, bad, msg) {
      var field = input.closest('.field');
      field.classList.toggle('has-error', bad);
      var err = field.querySelector('.field__error');
      if (err) { err.hidden = !bad; if (msg) err.textContent = msg; }
      return !bad;
    }

    if (HP.remote && HP.remote.enabled) {
      ['r-phone', 'r-pass', 'r-pass2'].forEach(function (id) {
        var el = document.getElementById(id);
        var f = el && el.closest('.field');
        if (f) f.hidden = true;
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = document.getElementById('r-email');
      var phone = document.getElementById('r-phone');
      var pass = document.getElementById('r-pass');
      var pass2 = document.getElementById('r-pass2');
      var ok = true;
      if (HP.remote && HP.remote.enabled) {
        if (!flag(email, !/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email.value.trim()))) { HP.toast('اكتب بريد صحيح', 'danger'); return; }
        HP.remote.resetPassword(email.value.trim()).then(function (r) {
          if (!r.ok) { flag(email, true, r.message); HP.toast('مش قادرين نبعت الرابط', 'danger'); return; }
          HP.toast('اتبعتلك رابط استعادة على بريدك. افتحه وهتحط كلمة مرور جديدة.', 'success');
        });
        return;
      }

      ok = flag(email, !/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email.value.trim())) && ok;
      ok = flag(phone, !/^01\d{9}$/.test(phone.value.trim().replace(/\s|-/g, ''))) && ok;
      ok = flag(pass, pass.value.length < 6) && ok;
      ok = flag(pass2, pass.value !== pass2.value) && ok;
      if (!ok) { HP.toast('راجع الحقول', 'danger'); return; }

      var res = HP.Auth.resetPassword(email.value.trim(), phone.value.trim(), pass.value, pass2.value);
      if (!res.ok) {
        if (res.errors.email) flag(email, true, res.errors.email);
        if (res.errors.phone) flag(phone, true, res.errors.phone);
        if (res.errors.next) flag(pass, true, res.errors.next);
        if (res.errors.confirm) flag(pass2, true, res.errors.confirm);
        HP.toast('مش قادرين نغيّر كلمة المرور', 'danger');
        return;
      }
      HP.toast('تم تغيير كلمة المرور ✓', 'success');
      setTimeout(function () { window.location.href = HP.Auth.loginPageFor(res.role); }, 900);
    });
  });
})();
