/* contact.js — نموذج التواصل (حفظ محلي) */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    var form = document.getElementById('contact-form');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      function flag(input, bad) {
        input.closest('.field').classList.toggle('has-error', bad);
        var err = input.closest('.field').querySelector('.field__error');
        if (err) err.hidden = !bad;
        if (bad) ok = false;
      }
      var name = document.getElementById('c-name');
      var email = document.getElementById('c-email');
      var msg = document.getElementById('c-msg');
      flag(name, name.value.trim().length < 3);
      flag(email, !/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email.value.trim()));
      flag(msg, msg.value.trim().length < 10);
      if (!ok) { HP.toast('راجع الحقول الناقصة', 'danger'); return; }

      HP.Store.push('messages', {
        id: HP.uid('MSG'), name: name.value.trim(), email: email.value.trim(),
        subject: document.getElementById('c-subject').value,
        body: msg.value.trim(), at: new Date().toISOString()
      });
      form.innerHTML = '<div class="confirm-box"><b>وصلتنا رسالتك ✓</b><br>هيتم الرد على ' +
        HP.escapeHtml(email.value.trim()) + ' في أقرب وقت.<br>' +
        '<small class="muted">(الرسالة محفوظة على جهازك في النسخة التجريبية.)</small></div>';
      HP.toast('تم إرسال الرسالة', 'success');
    });
  });
})();
