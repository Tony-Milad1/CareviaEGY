/* geo-bar.js — شريط تحديد الموقع المشترك
   بيستخدم في صفحة الطوارئ وصفحة الأدوية.
   لو المتصفح رفض تحديد الموقع، المريض بيختار منطقته من القايمة،
   والمسافات بتتحسب من مركز المنطقة (تقديرية). */
(function () {
  'use strict';

  function guessHomeArea() {
    var me = HP.Auth && HP.Auth.current ? HP.Auth.current() : null;
    var text = '';
    if (me && me.profile) {
      text = [me.profile.address, me.profile.governorate, me.profile.facilityAddress].filter(Boolean).join(' ');
    }
    if (!text) return null;
    var areas = HP.Geo.areas();
    for (var i = 0; i < areas.length; i++) {
      if (text.indexOf(areas[i].name) >= 0) return areas[i];
    }
    return null;
  }

  /* لو مفيش أي معلومة عن مكان المريض: نبدأ بالمنطقة اللي فيها أكبر عدد جهات */
  function busiestArea() {
    var counts = {};
    ['doctors', 'hospitals', 'pharmacies', 'laboratories', 'radiology'].forEach(function (k) {
      ((window.HP_DATA || {})[k] || []).forEach(function (rec) {
        if (!rec.area) return;
        counts[rec.area] = (counts[rec.area] || 0) + 1;
      });
    });
    var best = null;
    Object.keys(counts).forEach(function (name) {
      if (!best || counts[name] > counts[best]) best = name;
    });
    return best ? HP.Geo.area(best) : (HP.Geo.areas()[0] || null);
  }

  function mount(host, options) {
    if (!host) return null;
    options = options || {};
    var onChange = options.onChange || function () {};

    var areas = HP.Geo.areas();
    var home = guessHomeArea();
    var start = home || busiestArea();
    var state = {
      point: start ? { lat: start.lat, lng: start.lng } : null,
      area: start ? start.name : '',
      city: start ? start.city : '',
      source: home ? 'home' : 'default',
      asked: false
    };

    /* اسم المنطقة بالإنجليزي لو اللغة إنجليزي */
    function placeLabel(name, city) {
      var dict = (window.HPI18N && window.HPI18N.dict) || {};
      var en = window.HPI18N && window.HPI18N.current() === 'en';
      var n = en && dict[name] ? dict[name] : name;
      var c = en && dict[city] ? dict[city] : city;
      return c ? n + ' — ' + c : n;
    }

    function areaOptions() {
      return '<option value="">' + HP.escapeHtml(window.HPI18N && window.HPI18N.current() === 'en' ? 'Pick your area' : 'اختار منطقتك') + '</option>' +
        areas.map(function (a) {
          return '<option value="' + HP.escapeHtml(a.name) + '"' + (a.name === state.area ? ' selected' : '') + '>' +
            HP.escapeHtml(placeLabel(a.name, a.city)) + '</option>';
        }).join('');
    }

    host.innerHTML =
      '<div class="geo-bar">' +
        '<div class="geo-bar__row">' +
          '<button class="btn btn--sm" type="button" data-geo-here>استخدم موقعي</button>' +
          '<label for="geo-area">بتحسب من</label>' +
          '<select id="geo-area" data-geo-area>' + areaOptions() + '</select>' +
        '</div>' +
        '<p class="geo-bar__status" data-geo-status></p>' +
      '</div>';

    var select = host.querySelector('[data-geo-area]');
    var status = host.querySelector('[data-geo-status]');
    var btn = host.querySelector('[data-geo-here]');

    function repaint() {
      var parts;
      if (state.source === 'gps') {
        parts = ['موقعك اتحدد، والمسافات محسوبة من مكانك الحالي.'];
      } else if (state.source === 'area') {
        parts = ['المسافات محسوبة من مركز منطقة', state.area, '.'];
      } else if (state.source === 'home') {
        parts = ['المسافات محسوبة من منطقتك المسجّلة:', state.area, 'غيّرها لو مش مكانك دلوقتي.'];
      } else {
        parts = ['المسافات محسوبة من', state.area, 'كنقطة بداية، اختار منطقتك عشان تبقى دقيقة.'];
      }
      status.innerHTML = parts.map(function (p, i) {
        return i === 1 ? '<b>' + HP.escapeHtml(p) + '</b>' : '<span>' + HP.escapeHtml(p) + '</span>';
      }).join(' ');
      if (window.HPI18N) window.HPI18N.apply(window.HPI18N.current());
    }

    function emit() { onChange({ point: state.point, area: state.area, city: state.city, source: state.source }); }

    select.addEventListener('change', function () {
      var a = HP.Geo.area(select.value);
      state.area = a ? a.name : '';
      state.city = a ? a.city : '';
      state.point = a ? { lat: a.lat, lng: a.lng } : null;
      state.source = a ? 'area' : 'default';
      repaint();
      emit();
    });

    function locate() {
      if (!navigator.geolocation) {
        HP.toast('المتصفح ده مش بيدعم تحديد الموقع. اختار منطقتك من القايمة.', 'danger');
        return;
      }
      btn.disabled = true;
      btn.textContent = 'بنحدد موقعك…';
      navigator.geolocation.getCurrentPosition(function (pos) {
        var point = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        var near = HP.Geo.nearestArea(point, 60);
        state.point = point;
        state.source = 'gps';
        state.area = near ? near.name : '';
        state.city = near ? near.city : '';
        if (near && select) select.value = near.name;
        btn.disabled = false;
        btn.textContent = 'استخدم موقعي';
        repaint();
        emit();
      }, function () {
        btn.disabled = false;
        btn.textContent = 'استخدم موقعي';
        HP.toast('مش قادرين نحدد موقعك. اختار منطقتك من القايمة.', 'danger');
        repaint();
        emit();
      }, { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 });
    }

    btn.addEventListener('click', locate);

    /* لما اللغة تتغيّر: نعيد رسم قايمة المناطق بالأسماء المترجمة */
    document.addEventListener('hp:lang', function () {
      var keep = state.area;
      select.innerHTML = areaOptions();
      select.value = keep || '';
      repaint();
    });

    repaint();
    if (options.autoLocate) {
      state.asked = true;
      locate();
    }
    emit();

    return {
      state: state,
      locate: locate,
      setArea: function (name) {
        var a = HP.Geo.area(name);
        if (!a) return;
        select.value = a.name;
        select.dispatchEvent(new Event('change'));
      }
    };
  }

  window.HPGeoBar = { mount: mount };
})();
