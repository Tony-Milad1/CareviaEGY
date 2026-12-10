
/* pharmacies.js — بحث وتصفية صفحة الصيدليات */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    var KEY = 'pharmacies';
    var DETAIL = 'pharmacy.html';
    var CTA = 'اطلب دواء';
    var data = (window.HP_DATA || {})[KEY] || [];
    var results = document.getElementById('results');
    var countEl = document.getElementById('count');
    var searchEl = document.getElementById('search');
    var chips = document.querySelectorAll('[data-filter]');
    var active = 'الكل';
    var govEl = null;
    var gov = '';

    function matchFilter(item) {
      if (active === 'الكل') return true;
      var hay = JSON.stringify(item);
      if (active === 'مفتوحة ٢٤ ساعة') return (item.hours || '').indexOf('24') > -1;
      if (active === 'توصيل') return !!item.delivery;
      if (active === 'عينات منزلية') return !!item.home;
      return hay.indexOf(active) > -1;
    }

    function matchesQuery(item, q) {
      if (!q) return true;
      return JSON.stringify(item).toLowerCase().indexOf(q.toLowerCase()) > -1;
    }

    function initials(name) {
      return (name || '').replace('د. ', '').trim().charAt(0);
    }

    function factLine(item) {
      var out = [];
      if (item.location) out.push(item.location);
      if (item.stock && window.HP && HP.Stock) {
        var inStock = HP.Stock.of(item.id).filter(function (r) { return r.qty > 0; }).length;
        out.push('<span>' + inStock + ' <span>صنف في المخزون</span></span>');
      }
      if (item.experience) out.push(item.experience + ' سنة خبرة');
      if (item.beds) out.push(item.beds + ' سرير');
      if (item.hours) out.push(item.hours);
      if (item.type) out.push(item.type);
      return out.map(function (t) { return '<span class="badge">' + HP.escapeHtml(t) + '</span>'; }).join('');
    }

    function card(item) {
      var href = DETAIL + '?id=' + item.id;
      var desc = item.title || item.services || item.use || '';
      var price = item.fee ? '<span class="price">' + item.fee + ' جنيه</span>'
                : (item.rating ? '<span class="rating">★ ' + item.rating + '</span>' : '');
      return '' +
        '<article class="item">' +
          '<div class="item__top">' +
            '<span class="item__avatar">' + HP.escapeHtml(initials(item.name)) + '</span>' +
            '<div><div class="item__name">' + HP.escapeHtml(item.name) + '</div>' +
            '<div class="item__meta">' + HP.escapeHtml(item.specialty || item.type || '') + '</div></div>' +
          '</div>' +
          '<p class="item__desc">' + HP.escapeHtml(desc) + '</p>' +
          '<div class="item__facts">' + factLine(item) + '</div>' +
          '<div class="item__foot">' + price +
            '<span class="row">' +
              '<a class="btn btn--ghost btn--sm" href="' + href + '">التفاصيل</a>' +
              '<a class="btn btn--sm" href="' + href + '#book">' + CTA + '</a>' +
            '</span>' +
          '</div>' +
        '</article>';
    }

    function render() {
      var q = searchEl ? searchEl.value.trim() : '';
      var list = data.filter(function (i) { return matchFilter(i) && matchesQuery(i, q) && matchesGov(i); });
      if (countEl) countEl.textContent = list.length + ' نتيجة';
      if (!list.length) {
        results.innerHTML = '<div class="empty" style="grid-column:1/-1">' +
          '<div class="empty__icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></div>' +
          '<p>مفيش نتائج مطابقة. جرّب كلمة تانية أو غيّر الفلتر.</p></div>';
        return;
      }
      results.innerHTML = list.map(card).join('');
    }


    function matchesGov(item) {
      if (!gov) return true;
      var hay = (item.location || '') + ' ' + (item.area || '') + ' ' + (item.governorate || '');
      return hay.indexOf(gov) > -1;
    }

    // فلتر المدينة/المحافظة
    (function buildGovFilter() {
      var host = document.querySelector('.chips');
      if (!host || !(window.HP_DATA && window.HP_DATA.governorates)) return;
      var wrap = document.createElement('div');
      wrap.className = 'row mt-2';
      wrap.innerHTML = '<label class="small muted" for="gov-filter">المحافظة</label>' +
        '<select id="gov-filter" class="input" style="max-width:200px"><option value="">كل المحافظات</option>' +
        window.HP_DATA.governorates.map(function (g) { return '<option value="' + HP.escapeHtml(g) + '">' + HP.escapeHtml(g) + '</option>'; }).join('') +
        '</select>';
      host.parentElement.appendChild(wrap);
      govEl = document.getElementById('gov-filter');
      govEl.addEventListener('change', function () { gov = govEl.value; render(); });
    })();

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        chips.forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
        chip.setAttribute('aria-pressed', 'true');
        active = chip.getAttribute('data-filter');
        render();
      });
    });

    if (searchEl) searchEl.addEventListener('input', render);
    render();
  });
})();
