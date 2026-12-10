
/* index.js — تفاعلات الصفحة الرئيسية */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    // أرقام الإحصائيات من الداتا الفعلية
    var real = HP.stats();
    document.querySelectorAll('[data-stat]').forEach(function (el) {
      var v = real[el.getAttribute('data-stat')];
      if (typeof v === 'number') el.textContent = v.toLocaleString('en-US');
    });

    // عدّاد تصاعدي بسيط للأرقام في قسم الإحصائيات
    var stats = document.querySelectorAll('.stat b');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    stats.forEach(function (el) {
      var target = parseInt(el.textContent.replace(/[^\d]/g, ''), 10);
      if (!target) return;
      var current = 0;
      // العداد بيخلص في حوالي نص ثانية مهما كان الرقم
      var step = Math.max(1, Math.ceil(target / 15));
      var timer = setInterval(function () {
        current += step;
        if (current >= target) { current = target; clearInterval(timer); }
        el.textContent = current.toLocaleString('en-US');
      }, 30);
    });
  });
})();
