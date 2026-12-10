/* favorites.js — قائمة المفضلة المحفوظة */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    var el = document.getElementById('fav-grid');
    var favs = HP.Store.get('favorites', []);

    function paint() {
      if (!favs.length) {
        el.innerHTML = '<div class="empty" style="grid-column:1/-1">' +
          '<div class="empty__icon">★</div><p>مفيش حاجة في المفضلة لسه. افتح أي دكتور أو مستشفى واضغط "أضف للمفضلة".</p>' +
          '<a class="btn btn--sm mt-3" href="doctors.html">تصفح الأطباء</a></div>';
        return;
      }
      el.innerHTML = favs.map(function (f) {
        return '<div class="fav"><span class="fav__avatar">' + HP.escapeHtml(f.name.charAt(0)) + '</span>' +
          '<div><b>' + HP.escapeHtml(f.name) + '</b><small>' + HP.escapeHtml(HP.kindLabel(f.kind) || f.kind || '') + '</small></div>' +
          '<div class="fav__actions">' +
            '<a class="btn btn--ghost btn--sm" href="' + HP.escapeHtml(f.href) + '">فتح</a>' +
            '<button class="btn btn--ghost btn--sm" data-del="' + HP.escapeHtml(f.id) + '">إزالة</button>' +
          '</div></div>';
      }).join('');
      HP.qsa('[data-del]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-del');
          favs = favs.filter(function (f) { return String(f.id) !== id; });
          HP.Store.set('favorites', favs);
          paint();
          HP.toast('تم الحذف من المفضلة');
        });
      });
    }
    paint();
  });
})();
