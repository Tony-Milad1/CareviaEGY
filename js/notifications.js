/* notifications.js — قراءة الإشعارات وتعليمها كمقروءة */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    var listEl = document.getElementById('list');
    var filter = 'all';

    function paint() {
      var all = HP.notifications();
      var list = filter === 'unread' ? all.filter(function (n) { return !n.read; }) : all;
      if (!list.length) {
        listEl.innerHTML = '<div class="empty"><div class="empty__icon">✓</div><p>مفيش إشعارات جديدة.</p></div>';
        return;
      }
      listEl.innerHTML = list.map(function (n) {
        return '<article class="notif' + (n.read ? '' : ' is-unread') + '">' +
          '<span class="notif__icon">' + HP.escapeHtml((n.icon || '•')) + '</span>' +
          '<div class="notif__body"><b>' + HP.escapeHtml(n.title) + '</b>' +
          '<p>' + HP.escapeHtml(n.body || n.text || '') + '</p></div>' +
          '<span class="notif__time">' + HP.escapeHtml(n.time || (n.at ? String(n.at).slice(0,10) : '')) + '</span>' +
        '</article>';
      }).join('');
    }

    HP.qsa('[data-ntab]').forEach(function (b) {
      b.addEventListener('click', function () {
        filter = b.getAttribute('data-ntab');
        HP.qsa('[data-ntab]').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', 'true');
        paint();
      });
    });

    var markBtn = document.getElementById('mark-all');
    if (markBtn) markBtn.addEventListener('click', function () {
      HP.markAllRead(); paint(); HP.toast('تم تعليم الكل كمقروء', 'success');
    });

    paint();
  });
})();
