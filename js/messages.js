/* messages.js — محادثات المريض مع الجهات، والجهة مع المرضى (محادثة لكل حجز) */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    var account = HP.Auth.current();
    if (!account) { window.location.replace('login.html'); return; }

    var listEl = document.getElementById('threads');
    var panel = document.getElementById('panel');
    var isPatient = account.role === 'patient';
    var entityId = account.profile && account.profile.entityId;
    var activeId = null;

    function esc(s) { return HP.escapeHtml(String(s == null ? '' : s)); }

    function myBookings() {
      if (isPatient) {
        return HP.Bookings.all().filter(function (b) { return b.accountId === account.id; });
      }
      return HP.Bookings.forRole(entityId, account.role);
    }

    function items() {
      return myBookings().map(function (b) {
        var t = HP.Messages.forBooking(b.id);
        return {
          bookingId: b.id,
          entity: b.entity,
          number: b.number,
          patient: b.name,
          kind: b.kind,
          entityId: b.entityId,
          booking: b,
          messages: (t && t.messages) || []
        };
      }).sort(function (a, b) {
        var la = a.messages.length ? a.messages[a.messages.length - 1].at : '';
        var lb = b.messages.length ? b.messages[b.messages.length - 1].at : '';
        return String(lb).localeCompare(String(la));
      });
    }

    function paintList() {
      var list = items();
      if (!list.length) {
        listEl.innerHTML = '<div class="empty-state">' +
          (isPatient ? 'مفيش حجوزات لسه. أول ما تحجز عند جهة، المحادثة معاها تفتح هنا.' : 'مفيش حجوزات لسه. أول ما يوصل حجز، المحادثة مع المريض تفتح هنا.') +
          '</div>';
        return;
      }
      listEl.innerHTML = list.map(function (t) {
        var last = t.messages[t.messages.length - 1];
        return '<button class="msg-item' + (t.bookingId === activeId ? ' is-active' : '') + '" type="button" data-thread="' + esc(t.bookingId) + '">' +
          '<b>' + esc(isPatient ? t.entity : (t.patient || 'مريض')) + '</b>' +
          '<small>' + esc(t.number || '') + ' — ' + (last ? esc(last.text.slice(0, 40)) : 'مفيش رسائل — ابدأ المحادثة') + '</small>' +
        '</button>';
      }).join('');
      HP.qsa('[data-thread]', listEl).forEach(function (b) {
        b.addEventListener('click', function () { openThread(b.getAttribute('data-thread')); });
      });
    }

    function openThread(bookingId) {
      activeId = bookingId;
      paintList();
      var t = items().filter(function (x) { return x.bookingId === bookingId; })[0];
      if (!t) { panel.innerHTML = '<div class="empty-state">المحادثة مش موجودة.</div>'; return; }
      var me = isPatient ? 'patient' : 'provider';
      panel.innerHTML =
        '<div class="msg-head"><b>' + esc(isPatient ? t.entity : (t.patient || 'مريض')) + '</b>' +
          '<div class="small muted">حجز ' + esc(t.number || '') + (isPatient ? '' : ' — ' + esc(t.entity || '')) + '</div></div>' +
        '<div class="msg-body" id="msg-body">' +
          (t.messages.length ? t.messages.map(function (m) {
            var mine = m.from === me;
            return '<div class="bubble ' + (mine ? 'bubble--me' : 'bubble--them') + '">' + esc(m.text) +
              '<small>' + esc(new Date(m.at).toLocaleString('ar-EG')) + '</small></div>';
          }).join('') : '<div class="empty-state">ابدأ المحادثة.</div>') +
        '</div>' +
        '<form class="msg-form" id="msg-form"><input id="msg-text" placeholder="اكتب رسالتك…" autocomplete="off"><button class="btn btn--sm" type="submit">إرسال</button></form>';

      var body = document.getElementById('msg-body');
      body.scrollTop = body.scrollHeight;
      document.getElementById('msg-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var input = document.getElementById('msg-text');
        var text = input.value.trim();
        if (!text) return;
        var res = HP.Messages.send(t.booking, me, text);
        if (!res.ok) { HP.toast(res.message, 'danger'); return; }
        HP.pushNotification({
          title: isPatient ? 'رسالة لـ ' + t.entity : 'رسالة من ' + (t.patient || 'مريض'),
          body: text.slice(0, 60), kind: 'message', ref: t.bookingId
        });
        openThread(bookingId);
      });
    }

    paintList();
    var first = items()[0];
    if (first) openThread(first.bookingId);
  });
})();
