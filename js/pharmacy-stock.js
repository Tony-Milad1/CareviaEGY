/* pharmacy-stock.js — لوحة الصيدلية: إدارة المخزون
   اللي بيتكتب هنا هو اللي المرضى بيشوفوه في صفحة "دواؤك — مين عنده؟".
   التعديل بيتحفظ على طول في تخزين المتصفح (نفس طريقة باقي البيانات). */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var box = document.getElementById('stock-box');
    if (!box) return;
    var account = HP.Auth.current();
    if (!account || account.role !== 'pharmacy') return;

    var esc = HP.escapeHtml;
    var entityId = account.profile && account.profile.entityId;
    if (entityId === undefined || entityId === null || entityId === '') entityId = 1;
    var pharmacy = ((window.HP_DATA || {}).pharmacies || []).filter(function (p) {
      return String(p.id) === String(entityId);
    })[0] || null;

    /* اسم الصيدلية في عنوان اللوحة من بيانات المنصة */
    var title = document.querySelector('.dash-head h1');
    if (title && pharmacy) title.textContent = pharmacy.name + (pharmacy.area ? ' — ' + pharmacy.area : '');

    var filterText = '';

    function rows() { return HP.Stock.of(entityId); }

    function save(next, message) {
      HP.Stock.save(entityId, next);
      paintKpis();
      paint();
      if (message) HP.toast(message, 'success');
    }

    function paintKpis() {
      var list = rows();
      var inStock = list.filter(function (r) { return Number(r.qty) > 0; }).length;
      var out = list.filter(function (r) { return Number(r.qty) <= 0; }).length;
      var a = document.querySelector('[data-kpi="stock"]');
      var b = document.querySelector('[data-kpi="stockLow"]');
      if (a) a.textContent = String(inStock);
      if (b) b.textContent = String(out);
    }

    function paint() {
      var list = rows();
      var q = HP.Stock.norm(filterText);
      var shown = list.filter(function (r) { return !q || HP.Stock.norm(r.name).indexOf(q) >= 0; });

      var body = shown.length
        ? shown.map(function (r, i) {
            var level = HP.Stock.level(r.qty);
            var badge = level.key === 'out' ? 'badge--out' : level.key === 'low' ? 'badge--low' : 'badge--open';
            return '<tr data-row="' + esc(r.name) + '">' +
              '<td><b>' + esc(r.name) + '</b><br><small class="muted">' + (r.at ? '<span>آخر تحديث</span> ' + esc(r.at) : '') + '</small></td>' +
              '<td><input class="stock-qty" type="number" min="0" step="1" value="' + esc(String(r.qty)) + '" aria-label="الكمية" style="max-width:96px"></td>' +
              '<td><input class="stock-price" type="number" min="0" step="1" value="' + esc(String(r.price)) + '" aria-label="السعر" style="max-width:110px"></td>' +
              '<td><span class="badge ' + badge + '">' + esc(level.label) + '</span></td>' +
              '<td><button class="btn btn--ghost btn--sm" type="button" data-remove="' + esc(r.name) + '">حذف</button></td>' +
            '</tr>';
          }).join('')
        : '<tr><td colspan="5" style="text-align:center;color:var(--text-soft)">مفيش أصناف مطابقة.</td></tr>';

      box.innerHTML =
        '<div class="row wrap" style="gap:10px;align-items:center">' +
          '<div class="filters__search" style="flex:1 1 220px">' +
            '<label class="visually-hidden" for="stock-filter">بحث في المخزون</label>' +
            '<input id="stock-filter" type="search" placeholder="دوّر على صنف في مخزونك" value="' + esc(filterText) + '">' +
          '</div>' +
          '<span class="small muted">' + esc(String(list.length)) + ' <span>صنف في المخزون</span></span>' +
        '</div>' +
        '<div class="table-wrap mt-3">' +
          '<table class="table">' +
            '<thead><tr><th>الصنف</th><th>الكمية</th><th>السعر (جنيه)</th><th>الحالة</th><th></th></tr></thead>' +
            '<tbody>' + body + '</tbody>' +
          '</table>' +
        '</div>' +
        '<form id="stock-add" class="row wrap mt-3" style="gap:10px;align-items:flex-end" novalidate>' +
          '<div class="field" style="flex:1 1 240px;margin:0"><label for="stock-name">صنف جديد</label>' +
            '<input id="stock-name" type="text" list="stock-catalog" placeholder="اسم الدواء والجرعة" autocomplete="off"></div>' +
          '<div class="field" style="margin:0"><label for="stock-new-qty">الكمية</label>' +
            '<input id="stock-new-qty" type="number" min="0" step="1" value="0" style="max-width:110px"></div>' +
          '<div class="field" style="margin:0"><label for="stock-new-price">السعر</label>' +
            '<input id="stock-new-price" type="number" min="0" step="1" value="0" style="max-width:110px"></div>' +
          '<button class="btn btn--sm" type="submit">أضف للمخزون</button>' +
        '</form>' +
        '<datalist id="stock-catalog">' + HP.Stock.catalog().map(function (m) {
          return '<option value="' + esc(m.name) + '"></option>';
        }).join('') + '</datalist>' +
        '<p class="small muted mt-2">المرضى بيشوفوا الكمية والحالة على طول. الكمية صفر معناها "مش متوفر".</p>';

      var filter = box.querySelector('#stock-filter');
      filter.addEventListener('input', function () {
        filterText = filter.value;
        var pos = filter.selectionStart;
        paint();
        var again = box.querySelector('#stock-filter');
        if (again) { again.focus(); try { again.setSelectionRange(pos, pos); } catch (e) {} }
      });

      HP.qsa('.stock-qty', box).forEach(function (input) {
        input.addEventListener('change', function () {
          var name = input.closest('tr').getAttribute('data-row');
          var next = rows().map(function (r) {
            return r.name === name ? Object.assign({}, r, { qty: Math.max(0, Math.floor(Number(input.value) || 0)) }) : r;
          });
          save(next, 'اتحدّثت الكمية');
        });
      });
      HP.qsa('.stock-price', box).forEach(function (input) {
        input.addEventListener('change', function () {
          var name = input.closest('tr').getAttribute('data-row');
          var next = rows().map(function (r) {
            return r.name === name ? Object.assign({}, r, { price: Math.max(0, Math.round(Number(input.value) || 0)) }) : r;
          });
          save(next, 'اتحدّث السعر');
        });
      });
      HP.qsa('[data-remove]', box).forEach(function (btn) {
        btn.addEventListener('click', function () {
          var name = btn.getAttribute('data-remove');
          save(rows().filter(function (r) { return r.name !== name; }), 'اتشال من المخزون');
        });
      });

      var addForm = box.querySelector('#stock-add');
      addForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var nameEl = box.querySelector('#stock-name');
        var qtyEl = box.querySelector('#stock-new-qty');
        var priceEl = box.querySelector('#stock-new-price');
        var name = nameEl.value.trim();
        if (name.length < 2) { HP.toast('اكتب اسم الصنف', 'danger'); return; }
        var list2 = rows();
        var exists = list2.some(function (r) { return HP.Stock.norm(r.name) === HP.Stock.norm(name); });
        if (exists) { HP.toast('الصنف ده موجود بالفعل، عدّل كميته من الجدول', 'danger'); return; }
        list2.unshift({ name: name, qty: Math.max(0, Math.floor(Number(qtyEl.value) || 0)), price: Math.max(0, Math.round(Number(priceEl.value) || 0)) });
        save(list2, 'اتضاف للمخزون');
      });
    }

    paintKpis();
    paint();
    window.addEventListener('storage', function () { paintKpis(); paint(); });
  });
})();
