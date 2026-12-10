/* laboratory-dashboard.js — لوحة معمل تحاليل */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    // حماية اللوحة: لازم تكون داخل بحساب من النوع الصح
    var account = HP.Auth.guard('laboratory');
    if (!account) return;

    document.querySelectorAll('[data-user-name]').forEach(function (el) {
      el.textContent = account.name;
    });

    function paint() {
      HP.renderBookingTable('rows', 'laboratory', account);
      HP.paintKpis('laboratory', account);
    }
    paint();
    // تحديث الجدول لو حصل تغيير من تاب تاني
    window.addEventListener('storage', paint);
  });
})();
