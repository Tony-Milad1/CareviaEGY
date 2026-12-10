/* ==========================================================
   register.js — إنشاء حساب: ٧ أنواع + تحقق كامل من الحقول
   يعتمد على HP.Auth في app.js (تخزين محلي تجريبي)
   ========================================================== */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var form = document.getElementById('register-form');
    if (!form) return;

    var params = new URLSearchParams(window.location.search);
    var fixedRole = form.getAttribute('data-fixed-role') || '';
    var wanted = (fixedRole || params.get('type') || 'patient').toLowerCase();
    if (!HP.ROLES[wanted]) wanted = 'patient';

    var radios = HP.qsa('input[name="role"]');
    var blocks = {
      patient: document.getElementById('patient-fields'),
      doctor: document.getElementById('doctor-fields'),
      facility: document.getElementById('facility-fields'),
      admin: document.getElementById('admin-fields')
    };
    var note = document.getElementById('role-note');

    /* الأخطاء */
    function clearErrors() {
      HP.qsa('.field.has-error', form).forEach(function (f) { f.classList.remove('has-error'); });
      HP.qsa('.field__error', form).forEach(function (e) { e.hidden = true; });
    }
    function showErrors(errors) {
      clearErrors();
      var first = null;
      Object.keys(errors).forEach(function (key) {
        var el = form.querySelector('[data-err="' + key + '"]');
        if (!el) return;
        el.hidden = false;
        el.textContent = errors[key];
        var field = el.closest('.field');
        if (field) {
          field.classList.add('has-error');
          if (!first) first = field;
        }
      });
      if (first) {
        first.scrollIntoView({ block: 'center', behavior: 'smooth' });
        var input = first.querySelector('input, select, textarea');
        if (input) input.focus({ preventScroll: true });
      }
    }

    /* إظهار الحقول حسب نوع الحساب */
    function applyType(role) {
      var isFacility = role === 'hospital' || role === 'pharmacy' || role === 'laboratory' || role === 'radiology';

      blocks.patient.classList.toggle('is-on', role === 'patient');
      blocks.doctor.classList.toggle('is-on', role === 'doctor');
      blocks.facility.classList.toggle('is-on', isFacility);
      blocks.admin.classList.toggle('is-on', role === 'admin');

      // الحقول الإلزامية للجهات
      ['facility-name', 'license', 'facility-address'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.required = isFacility;
      });
      ['specialty', 'syndicate', 'clinic-name', 'exam-price'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.required = role === 'doctor';
      });
      var code = document.getElementById('admin-code');
      if (code) code.required = role === 'admin';

      if (note) note.textContent = 'هتسجّل كـ' + (HP.ROLES[role] ? HP.ROLES[role].label : 'مريض') + '، وهتدخل على لوحة ' + (HP.ROLES[role] ? HP.ROLES[role].label : 'المريض') + '.';
      form.dataset.next = HP.Auth.homeFor(role);
      form.dataset.role = role;
    }

    radios.forEach(function (r) {
      if (r.value === wanted) r.checked = true;
      r.addEventListener('change', function () { if (r.checked) { clearErrors(); applyType(r.value); } });
    });
    applyType(wanted);

    /* الإرسال */
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      clearErrors();

      var val = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
      var role = form.dataset.role || (HP.qs('input[name="role"]:checked') || {}).value || 'patient';
      var terms = document.getElementById('terms');
      var visibility = (HP.qs('input[name="visibility"]:checked') || {}).value || 'treating';

      var data = {
        name: val('full-name'),
        email: val('email'),
        phone: val('phone'),
        password: document.getElementById('password').value,
        password2: document.getElementById('password2').value,
        role: role,
        terms: !!(terms && terms.checked),
        adminCode: val('admin-code'),
        nationalId: val('national-id'),
        profile: {
          dob: val('dob'),
          gender: val('gender'),
          bloodType: val('blood-type'),
          whatsapp: val('whatsapp') || val('phone'),
          governorate: val('governorate'),
          address: role === 'patient' ? val('address') : val('facility-address'),
          emergency: {
            name: val('emergency-name'),
            relation: val('emergency-relation'),
            phone: val('emergency-phone')
          },
          visibility: visibility,
          specialty: val('specialty'),
          syndicate: val('syndicate'),
          clinicName: val('clinic-name'),
          examPrice: val('exam-price'),
          facilityName: val('facility-name'),
          license: val('license'),
          facilityAddress: val('facility-address')
        }
      };

      var camel = function (s) { return s.replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); }); };
      var more = {};
      ['chronic','allergies','meds','experience','hospital','beds','emergency24','open-time','close-time','result-time','manager-name','manager-role','manager-phone','bio','clinic-from','clinic-to'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) more[camel(id)] = String(el.value || '').trim();
      });
      ['clinic-days','services','departments','tests','imaging','permissions'].forEach(function (name) {
        more[camel(name)] = HP.qsa('input[name="' + name + '"]:checked').map(function (i) { return i.value; });
      });
      more.documents = {};
      ['doc-id','doc-lab','doc-rad','doc-syndicate','doc-license','doc-degree','doc-facility'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el && el.files && el.files.length) {
          more.documents[id] = Array.prototype.map.call(el.files, function (f) { return f.name; });
        }
      });
      Object.keys(more).forEach(function (k) { data.profile[k] = more[k]; });

      var extra = {};
      if (role === 'doctor') {
        if (!data.profile.specialty) extra.specialty = 'اختر التخصص.';
        if (data.profile.syndicate.length < 3) extra.syndicate = 'اكتب رقم القيد.';
        if (data.profile.clinicName.length < 3) extra.clinicName = 'اكتب اسم العيادة.';
        if (data.profile.examPrice === '' || Number(data.profile.examPrice) < 0) extra.examPrice = 'اكتب سعر الكشف.';
      }
      if (role === 'hospital' || role === 'pharmacy' || role === 'laboratory' || role === 'radiology') {
        if (data.profile.facilityName.length < 3) extra.facilityName = 'اكتب اسم الجهة.';
        if (data.profile.license.length < 3) extra.license = 'اكتب رقم الترخيص.';
        if (data.profile.facilityAddress.length < 3) extra.facilityAddress = 'اكتب العنوان.';
      }

      if (Object.keys(extra).length) {
        showErrors(extra);
        HP.toast('فيه حقول محتاجة تصحيح', 'danger');
        return;
      }
      Promise.resolve(HP.Auth.register(data)).then(function (res) {
      var errors = res.errors || {};
      if (Object.keys(errors).length) {
        showErrors(errors);
        HP.toast('فيه حقول محتاجة تصحيح', 'danger');
        return;
      }
      if (res.needsConfirm) {
        HP.toast('اتبعتلك إيميل تأكيد. أكّد البريد وبعدها سجّل دخول.', 'success');
        setTimeout(function () { window.location.href = HP.Auth.loginPageFor(data.role); }, 1800);
        return;
      }

      var btn = form.querySelector('button[type="submit"]');
      if (btn) { btn.disabled = true; btn.textContent = 'جاري إنشاء الحساب…'; }
      HP.toast('تم إنشاء الحساب ✓', 'success');
      setTimeout(function () { window.location.href = form.dataset.next; }, 600);
      });
    });
  });
})();
