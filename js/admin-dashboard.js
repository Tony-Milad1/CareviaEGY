/* admin-dashboard.js — لوحة الإدارة: مراجعة الحسابات، أرقام حقيقية، الحجوزات، ومراجعة التقييمات */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    var account = HP.Auth.guard('admin');
    if (!account) return;

    document.querySelectorAll('[data-user-name]').forEach(function (el) {
      el.textContent = account.name;
    });

    var tbody = document.getElementById('rows');
    var bookingBody = document.getElementById('booking-rows');
    var reviewBody = document.getElementById('review-rows');

    function statusOf(a) { return a.status || (a.profile && a.profile.demo ? 'approved' : 'pending'); }
    function esc(s) { return HP.escapeHtml(String(s == null ? '' : s)); }

    function paintStats() {
      var st = HP.stats();
      var accounts = HP.Auth.accounts();
      var bookings = HP.Bookings.all();
      var today = new Date().toISOString().slice(0, 10);
      var values = {
        doctors: st.doctors, hospitals: st.hospitals, pharmacies: st.pharmacies,
        labs: st.laboratories, radiology: st.radiology,
        pendingAccounts: accounts.filter(function (a) { return statusOf(a) === 'pending'; }).length,
        bookingsToday: bookings.filter(function (b) { return b.date === today && b.status !== 'cancelled'; }).length,
        bookingsTotal: bookings.length
      };
      Object.keys(values).forEach(function (k) {
        document.querySelectorAll('[data-stat="' + k + '"]').forEach(function (el) {
          el.textContent = String(values[k]);
        });
      });
    }

    function paintAccounts() {
      var list = HP.Auth.accounts();
      if (!list.length) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--text-soft)">مفيش حسابات لسه.</td></tr>';
        return;
      }
      tbody.innerHTML = list.map(function (a) {
        var st = statusOf(a);
        var roleLabel = (HP.ROLES[a.role] || {}).label || a.role;
        var actions = st === 'pending'
          ? '<div class="row-actions"><button class="btn btn--sm" type="button" data-acc="approved" data-id="' + esc(a.id) + '">اعتماد</button>' +
            '<button class="btn btn--ghost btn--sm" type="button" data-acc="rejected" data-id="' + esc(a.id) + '">رفض</button></div>'
          : '';
        return '<tr>' +
          '<td><b>' + esc(a.name) + '</b><br><small class="muted">' + esc(a.email) + '</small></td>' +
          '<td>' + esc(roleLabel) + '</td>' +
          '<td>' + esc(String(a.createdAt || '').slice(0, 10)) + '</td>' +
          '<td data-status>' + HP.statusBadge(st === 'approved' ? 'approved' : st === 'rejected' ? 'rejected' : 'pending') + '</td>' +
          '<td>' + actions + '</td>' +
        '</tr>';
      }).join('');

      HP.qsa('[data-acc]', tbody).forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-id');
          var next = btn.getAttribute('data-acc');
          var list2 = HP.Auth.accounts().map(function (x) {
            return x.id === id ? Object.assign({}, x, { status: next }) : x;
          });
          HP.Store.set('accounts', list2);
          HP.toast(next === 'approved' ? 'تم اعتماد الحساب' : 'تم رفض الحساب', next === 'approved' ? 'success' : 'danger');
          paintAccounts();
          paintStats();
        });
      });
    }

    function paintBookings() {
      var list = HP.Bookings.all().slice().sort(function (a, b) {
        return String(b.createdAt || b.date || '').localeCompare(String(a.createdAt || a.date || ''));
      }).slice(0, 20);
      if (!list.length) {
        bookingBody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:var(--text-soft)">مفيش حجوزات لسه.</td></tr>';
        return;
      }
      bookingBody.innerHTML = list.map(function (b) {
        return '<tr>' +
          '<td><b>' + esc(b.number || '') + '</b></td>' +
          '<td>' + esc(b.name || '') + '</td>' +
          '<td>' + esc(b.entity || '') + '</td>' +
          '<td>' + esc(HP.kindLabel(b.kind)) + '</td>' +
          '<td>' + esc((b.date || '') + ' — ' + (b.time || '')) + '</td>' +
          '<td>' + HP.statusBadge(b.status) + '</td>' +
        '</tr>';
      }).join('');
    }

    function paintReviews() {
      var list = HP.Reviews.all().slice().reverse().slice(0, 20);
      if (!list.length) {
        reviewBody.innerHTML = '<tr><td colspan="4" style="text-align:center;color:var(--text-soft)">مفيش تقييمات لسه.</td></tr>';
        return;
      }
      reviewBody.innerHTML = list.map(function (r) {
        return '<tr>' +
          '<td><b>' + esc(r.entity || '') + '</b><br><small class="muted">' + esc(HP.kindLabel(r.kind)) + '</small></td>' +
          '<td>' + esc(new Array(Number(r.stars) + 1).join('★')) + '</td>' +
          '<td>' + esc(r.text || '') + '</td>' +
          '<td><button class="btn btn--ghost btn--sm" type="button" data-del-review="' + esc(r.id) + '">حذف</button></td>' +
        '</tr>';
      }).join('');

      HP.qsa('[data-del-review]', reviewBody).forEach(function (btn) {
        btn.addEventListener('click', function () {
          var okDel = HP.Reviews.remove(btn.getAttribute('data-del-review'));
          HP.toast(okDel ? 'تم حذف التقييم' : 'التقييم مش موجود', okDel ? 'success' : 'danger');
          paintReviews();
        });
      });
    }

    paintAccounts();
    paintBookings();
    paintReviews();
    paintStats();
    window.addEventListener('storage', function () {
      paintAccounts(); paintBookings(); paintReviews(); paintStats();
    });
  });
})();
