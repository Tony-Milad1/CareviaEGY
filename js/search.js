/* search.js — بحث موحّد في كل أقسام المنصة */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    var D = window.HP_DATA || {};
    var esc = HP.escapeHtml;
    var GROUPS = [
      { key: 'doctors', label: 'طبيب', page: 'doctor.html', kind: 'doctor',
        sub: function (d) { return d.title || d.specialty || ''; },
        meta: function (d) { return [d.location, d.fee ? d.fee + ' جنيه' : ''].filter(Boolean).join(' — '); } },
      { key: 'hospitals', label: 'مستشفى', page: 'hospital.html', kind: 'hospital',
        sub: function (d) { return (d.type || '') + (d.beds ? ' — ' + d.beds + ' سرير' : ''); },
        meta: function (d) { return d.location || ''; } },
      { key: 'pharmacies', label: 'صيدلية', page: 'pharmacy.html', kind: 'pharmacy',
        sub: function (d) { return d.hours || ''; },
        meta: function (d) { return d.location || ''; } },
      { key: 'laboratories', label: 'معمل', page: 'laboratory.html', kind: 'laboratory',
        sub: function (d) { return d.hours || ''; },
        meta: function (d) { return d.location || ''; } },
      { key: 'radiology', label: 'مركز أشعة', page: 'radiology-center.html', kind: 'radiology',
        sub: function (d) { return d.machine || ''; },
        meta: function (d) { return d.location || ''; } }
    ];

    var results = document.getElementById('results');
    var countEl = document.getElementById('count');
    var searchEl = document.getElementById('search');
    var chips = document.querySelectorAll('[data-kind]');
    var activeKind = 'all';
    var q = (new URLSearchParams(window.location.search).get('q') || '').trim();
    if (searchEl) searchEl.value = q;

    function hits() {
      var out = [];
      GROUPS.forEach(function (g) {
        if (activeKind !== 'all' && activeKind !== g.key) return;
        ((D[g.key]) || []).forEach(function (d) {
          var hay = (g.label + ' ' + JSON.stringify(d)).toLowerCase();
          if (q && hay.indexOf(q.toLowerCase()) === -1) return;
          out.push({ g: g, d: d });
        });
      });
      return out;
    }

    function card(h) {
      var d = h.d, g = h.g;
      var href = g.page + '?id=' + encodeURIComponent(d.id);
      return '<article class="card">' +
        '<div class="card__top"><h3>' + esc(d.name) + '</h3><span class="badge">' + esc(g.label) + '</span></div>' +
        '<p class="small muted">' + esc(g.sub(d)) + '</p>' +
        '<p class="small">' + esc(g.meta(d)) + '</p>' +
        '<div class="row mt-3 wrap"><a class="btn btn--ghost btn--sm" href="' + href + '">التفاصيل</a>' +
        '<a class="btn btn--sm" href="' + href + '#book">احجز</a></div>' +
      '</article>';
    }

    function paint() {
      var list = hits();
      countEl.textContent = list.length + ' نتيجة';
      results.innerHTML = list.length ? list.map(card).join('')
        : '<p class="muted">مفيش نتايج بالكلمة دي. جرّب اسم تخصص أو مدينة تانية.</p>';
    }

    searchEl.addEventListener('input', function () { q = searchEl.value.trim(); paint(); });
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        activeKind = c.getAttribute('data-kind');
        chips.forEach(function (x) { x.setAttribute('aria-pressed', x === c ? 'true' : 'false'); });
        paint();
      });
    });
    paint();
  });
})();
