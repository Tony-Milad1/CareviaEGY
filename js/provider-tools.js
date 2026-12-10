/* provider-tools.js — مواعيد العمل + تقييمات المرضى في لوحات الجهات */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    var account = HP.Auth.current();
    if (!account || account.role === 'patient' || account.role === 'admin') return;

    var kind = HP.normalizeKind(account.role);
    var entityId = account.profile && account.profile.entityId;
    if (entityId === undefined || entityId === null) entityId = 1;
    var key = HP.Schedule.key(kind, entityId);
    var slots = (window.HP_DATA && window.HP_DATA.timeSlots) || [];
    var esc = HP.escapeHtml;

    /* ---------- مواعيد العمل ---------- */
    var box = document.getElementById('schedule-editor');
    if (box) {
      // أيام الأسبوعين الجايين كقايمة عربية بدل حقل التاريخ الإنجليزي
      function dayOptions() {
        var fmt = new Intl.DateTimeFormat('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' });
        var out = '<option value="">اختار اليوم</option>';
        for (var d = 0; d < 21; d++) {
          var day = new Date();
          day.setDate(day.getDate() + d);
          var isoDay = day.getFullYear() + '-' + ('0' + (day.getMonth() + 1)).slice(-2) + '-' + ('0' + day.getDate()).slice(-2);
          out += '<option value="' + isoDay + '">' + (d === 0 ? 'النهاردة — ' : d === 1 ? 'بكرة — ' : '') + esc(fmt.format(day)) + '</option>';
        }
        return out;
      }

      function paint() {
        var sc = HP.Schedule.get(key);
        var closedSlots = sc.closedSlots || [];
        var closedDays = sc.closed || [];
        box.innerHTML =
          '<div class="sched-grid">' +
            slots.map(function (t) {
              var off = closedSlots.indexOf(t) >= 0;
              return '<button class="slot slot--toggle' + (off ? ' is-off' : '') + '" type="button" data-slot="' + esc(t) + '" aria-pressed="' + (!off) + '">' + esc(t) + '</button>';
            }).join('') +
          '</div>' +
          '<div class="row mt-3">' +
            '<select id="closed-day" class="input" style="max-width:240px">' + dayOptions() + '</select>' +
            '<button class="btn btn--ghost btn--sm" type="button" id="add-closed">اقفل اليوم ده</button>' +
          '</div>' +
          (closedDays.length
            ? '<div class="row mt-2 wrap">' + closedDays.map(function (d) {
                return '<span class="chip-tag">' + esc(d) + ' <button type="button" data-openday="' + esc(d) + '" aria-label="فتح اليوم">×</button></span>';
              }).join('') + '</div>'
            : '<p class="small muted mt-2">مفيش أيام مقفولة.</p>');

        HP.qsa('[data-slot]', box).forEach(function (b) {
          b.addEventListener('click', function () {
            var t = b.getAttribute('data-slot');
            var sc2 = HP.Schedule.get(key);
            var list = sc2.closedSlots || [];
            var i = list.indexOf(t);
            if (i >= 0) list.splice(i, 1); else list.push(t);
            HP.Schedule.save(key, { closed: sc2.closed || [], closedSlots: list });
            paint();
            HP.toast('تم تحديث المواعيد', 'success');
          });
        });
        var add = document.getElementById('add-closed');
        if (add) add.addEventListener('click', function () {
          var input = document.getElementById('closed-day');
          if (!input.value) { HP.toast('اختار اليوم الأول', 'danger'); return; }
          var sc3 = HP.Schedule.get(key);
          var days = sc3.closed || [];
          if (days.indexOf(input.value) < 0) days.push(input.value);
          HP.Schedule.save(key, { closed: days, closedSlots: sc3.closedSlots || [] });
          paint();
          HP.toast('تم قفل اليوم', 'success');
        });
        HP.qsa('[data-openday]', box).forEach(function (b) {
          b.addEventListener('click', function () {
            var d = b.getAttribute('data-openday');
            var sc4 = HP.Schedule.get(key);
            HP.Schedule.save(key, { closed: (sc4.closed || []).filter(function (x) { return x !== d; }), closedSlots: sc4.closedSlots || [] });
            paint();
          });
        });
      }
      paint();
    }

    /* ---------- تقييمات المرضى ---------- */
    var rbox = document.getElementById('reviews-list');
    if (rbox) {
      var list = HP.Reviews.for(entityId, kind);
      if (!list.length) {
        rbox.innerHTML = '<div class="empty-state">مفيش تقييمات لسه. التقييم بيظهر بعد ما المريض يقيّم زيارة مكتملة.</div>';
      } else {
        rbox.innerHTML = list.map(function (r) {
          return '<div class="card-block">' +
            '<div class="row row--between"><b>' + esc(r.name) + '</b><span class="muted small">' + '★'.repeat(r.stars) + '</span></div>' +
            '<p class="small">' + esc(r.text) + '</p>' +
            '<small class="muted">' + esc(new Date(r.at).toLocaleDateString('ar-EG')) + '</small>' +
          '</div>';
        }).join('');
      }
    }

    /* ---------- كتابة روشتة (طبيب) / رفع نتيجة (معمل وأشعة) ---------- */
    var wbox = document.getElementById('write-box');
    if (wbox) {
      var myBookings = (HP.Bookings && HP.Bookings.forRole) ? HP.Bookings.forRole(entityId, kind) : [];
      function patientOptions() {
        var seen = {}, out = '<option value="">اختار المريض</option>';
        myBookings.forEach(function (b) {
          var k = String(b.accountId || b.name);
          if (seen[k]) return; seen[k] = 1;
          out += '<option value="' + esc(k) + '" data-id="' + esc(b.accountId || '') + '">' + esc(b.name) + (b.date ? ' — ' + esc(HP.formatDate(b.date)) : '') + '</option>';
        });
        return out;
      }

      if (kind === 'doctor') {
        wbox.innerHTML =
          '<p class="small muted">اختار المريض واكتب الأدوية. الروشتة بتظهر في ملف المريض على طول.</p>' +
          '<div class="form-grid">' +
            '<div class="field"><label for="rx-patient">المريض</label><select id="rx-patient">' + patientOptions() + '</select></div>' +
            '<div class="field"><label for="rx-specialty">التخصص</label><input id="rx-specialty" type="text" placeholder="مثال: عظام"></div>' +
          '</div>' +
          '<div id="rx-meds" class="mt-3"></div>' +
          '<div class="row mt-3 wrap"><button class="btn btn--ghost btn--sm" type="button" id="rx-add">+ دواء</button>' +
          '<button class="btn btn--sm" type="button" id="rx-save">حفظ الروشتة</button></div>';

        var medsBox = wbox.querySelector('#rx-meds');
        function medRow() {
          var div = document.createElement('div');
          div.className = 'form-grid rx-row mt-2';
          div.innerHTML =
            '<div class="field"><label>الدواء</label><input class="rx-name" type="text" placeholder="اسم الدواء والجرعة"></div>' +
            '<div class="field"><label>الجرعة</label><input class="rx-dose" type="text" placeholder="قرص مرتين يوميًا"></div>' +
            '<div class="field"><label>المدة</label><input class="rx-dur" type="text" placeholder="٧ أيام"></div>';
          medsBox.appendChild(div);
        }
        medRow();
        wbox.querySelector('#rx-add').addEventListener('click', medRow);
        wbox.querySelector('#rx-save').addEventListener('click', function () {
          var sel = wbox.querySelector('#rx-patient');
          var opt = sel.options[sel.selectedIndex];
          var patientId = opt ? opt.getAttribute('data-id') : '';
          var meds = [];
          HP.qsa('.rx-row', medsBox).forEach(function (row) {
            var name = row.querySelector('.rx-name').value.trim();
            if (!name) return;
            meds.push({ name: name, dose: row.querySelector('.rx-dose').value.trim(), duration: row.querySelector('.rx-dur').value.trim() });
          });
          if (!patientId) { HP.toast('اختار المريض الأول', 'danger'); return; }
          if (!meds.length) { HP.toast('اكتب دوا واحد على الأقل', 'danger'); return; }
          HP.Write.addPrescription({
            doctor: account.name,
            specialty: wbox.querySelector('#rx-specialty').value.trim() || (account.profile && account.profile.specialty) || '',
            patientId: patientId,
            meds: meds
          });
          HP.toast('الروشتة اتحفظت وظهرت في ملف المريض', 'success');
          medsBox.innerHTML = ''; medRow();
        });
      } else {
        wbox.innerHTML =
          '<p class="small muted">اختار الطلب، اكتب اسم التحليل والملخص، والنتيجة بتظهر في ملف المريض على طول.</p>' +
          '<div class="form-grid">' +
            '<div class="field"><label for="res-patient">الطلب</label><select id="res-patient">' + patientOptions() + '</select></div>' +
            '<div class="field"><label for="res-name">اسم التحليل أو الأشعة</label><input id="res-name" type="text" placeholder="مثال: صورة دم كاملة"></div>' +
            '<div class="field field--full"><label for="res-summary">ملخص النتيجة</label><textarea id="res-summary" rows="3" placeholder="اكتب أهم النتايج في سطرين"></textarea></div>' +
          '</div>' +
          '<div class="row mt-3"><button class="btn btn--sm" type="button" id="res-save">نشر النتيجة للمريض</button></div>';

        wbox.querySelector('#res-save').addEventListener('click', function () {
          var sel = wbox.querySelector('#res-patient');
          var opt = sel.options[sel.selectedIndex];
          var patientId = opt ? opt.getAttribute('data-id') : '';
          var testName = wbox.querySelector('#res-name').value.trim();
          var summary = wbox.querySelector('#res-summary').value.trim();
          if (!patientId) { HP.toast('اختار الطلب الأول', 'danger'); return; }
          if (!testName) { HP.toast('اكتب اسم التحليل', 'danger'); return; }
          HP.Write.addResult({
            name: testName,
            lab: account.name,
            patientId: patientId,
            summary: summary
          });
          HP.toast('النتيجة اتنشرت في ملف المريض', 'success');
          wbox.querySelector('#res-name').value = '';
          wbox.querySelector('#res-summary').value = '';
        });
      }
    }

  });
})();
