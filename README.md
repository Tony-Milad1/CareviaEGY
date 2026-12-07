# منصة الرعاية الصحية — واجهات المشروع (الخطوة 2)

مشروع HTML/CSS ثابت (بدون قاعدة بيانات لسه). الهدف من النسخة دي: تحويل التصميم لملفات منظمة وروابط شغالة.

## طريقة التشغيل
1. افتح المجلد في VS Code.
2. ثبّت إضافة **Live Server**، وبعدين كليك يمين على `index.html` ← **Open with Live Server**.
   (أو افتح `index.html` بالضغط المزدوج، هتشتغل برضه.)

> الخط (IBM Plex Sans Arabic) بيتحمّل من الإنترنت. من غير نت هيظهر خط النظام.

## شكل المجلد
```
healthcare-platform/
├── index.html                  الصفحة الرئيسية واختيار الدور
├── register-patient.html       تسجيل مريض
├── register-doctor.html        تسجيل دكتور
├── register-facility.html      تسجيل مستشفى / صيدلية
├── patient-home.html           الرئيسية للمريض
├── search.html                 نتائج البحث
├── drugs.html                  دليل الأدوية
├── consult.html                الاستشارة والمتابعة
├── doctor-dashboard.html       لوحة الدكتور
├── hospital-dashboard.html     لوحة المستشفى
├── pharmacy-dashboard.html     لوحة الصيدلية
└── css/
    ├── base.css                الألوان والخط والأساسيات (في كل الصفحات)
    ├── forms.css               شكل الحقول (التسجيل، البحث، الاستشارة)
    ├── search-bar.css          خانة البحث الكبيرة
    └── dashboard.css           حقول لوحات المستشفى والصيدلية
```

## تغيير ألوان المنصة
افتح `css/base.css` وعدّل المتغيرات في أول الملف (`--patient`, `--doctor`, ...).
كل صفحة لونها بيتحدد من `<body class="role-...">`.

## ملاحظات
- الصفحات لسه ثابتة: الأزرار والفورمات مش بتحفظ حاجة. ده موضوع الخطوة 3 و4.
- تنسيقات كتير لسه مكتوبة جوه الوسوم (`style="..."`) زي ما جت من التصميم. هننقلها لـ CSS تدريجيًا.
- روابط التسجيل في `index.html` بتبعت `?type=hospital` أو `?type=pharmacy` لصفحة `register-facility.html`، علشان نعرض النموذج المناسب لما نضيف JavaScript.
