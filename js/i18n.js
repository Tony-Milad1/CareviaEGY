/* ==========================================================
   i18n.js — تبديل لغة الموقع (عربي / إنجليزي)
   طريقة العمل:
   - كل نص عربي في الصفحة بيتقابل مع ترجمته من القاموس DICT.
   - الضغط على EN بيبدّل النصوص + اتجاه الصفحة لـ LTR، والاختيار بيتحفظ.
   - أي نص مش موجود في القاموس بيفضل زي ما هو (زي أسماء الأطباء والبيانات).
   ========================================================== */
(function () {
  'use strict';
  var KEY = 'hp.v2.lang';

  var DICT = {
    /* ---- الهيدر ---- */
    "CareviaEGT": "CareviaEGT",
    "الرئيسية": "Home", "الأطباء": "Doctors", "المستشفيات": "Hospitals",
    "الصيدليات": "Pharmacies", "المعامل": "Labs", "الأشعة": "Radiology",
    "تسجيل الدخول": "Log in", "حسابي": "My account", "تسجيل الخروج": "Log out",
    "الإشعارات": "Notifications", "فتح القائمة": "Open menu", "التنقل الرئيسي": "Main navigation",
    "تجاوز إلى المحتوى": "Skip to content",
    /* ---- الفوتر ---- */
    "الخدمات": "Services", "حسابي": "My account", "المنصة": "Platform",
    "حجز طبيب": "Book a doctor", "معامل التحاليل": "Laboratories", "مراكز الأشعة": "Radiology centers",
    "إنشاء حساب": "Sign up", "لوحة المريض": "Patient dashboard", "المفضلة": "Favorites",
    "عن المنصة": "About", "تواصل معنا": "Contact", "المساعدة والأسئلة الشائعة": "Help & FAQ",
    "سياسة الخصوصية": "Privacy policy", "الشروط والأحكام": "Terms of use",
    "منصة رعاية صحية تجمع المريض والطبيب والمستشفى والصيدلية والمعمل ومركز الأشعة في مكان واحد، وتحفظ الملف الطبي بشكل منظم وآمن.":
      "A healthcare platform that brings patients, doctors, hospitals, pharmacies, labs and radiology centers together, and keeps the medical record organized and secure.",
    "© 2026 CareviaEGT — مشروع تجريبي.": "© 2026 CareviaEGT — demo project.",
    "⚠ جميع البيانات والأسماء والأسعار في هذا الموقع تجريبية (Demo Data) وليست بيانات مرضى حقيقية.":
      "⚠ All names, prices and records on this site are demo data, not real patient data.",

    /* ---- الجولة الجديدة: الرسائل، استعادة كلمة المرور، الإعدادات، مواعيد العمل، التقييمات، الإدارة ---- */
    "الرسائل": "Messages",
    "محادثاتك مع الجهات الطبية حول حجوزاتك.": "Your conversations with providers about your bookings.",
    "كل محادثة مربوطة بحجز، وبتوصل للجهة صاحبة الحجز.": "Every conversation is tied to a booking and reaches the provider who owns it.",
    "اختار محادثة من القايمة.": "Pick a conversation from the list.",
    "اكتب رسالتك…": "Write your message…",
    "مفيش رسائل": "No messages",
    "ابدأ المحادثة.": "Start the conversation.",
    "ابدأ المحادثة": "Start the conversation",
    "المحادثة مش موجودة.": "Conversation not found.",
    "رسالة لـ": "Message to",
    "رسالة من": "Message from",
    "حجز": "Booking",
    "مفيش حجوزات لسه. أول ما تحجز عند جهة، المحادثة معاها تفتح هنا.": "No bookings yet. Once you book with a provider, your conversation with them opens here.",
    "مفيش حجوزات لسه. أول ما يوصل حجز، المحادثة مع المريض تفتح هنا.": "No bookings yet. Once a booking comes in, your conversation with the patient opens here.",
    "استعادة كلمة المرور": "Reset password",
    "استعيد كلمة مرور حسابك على": "Recover your account password on",
    "اكتب بريدك ورقم الموبايل المسجّل على الحساب، وبعدها اختار كلمة مرور جديدة.":
      "Enter your email and the mobile number registered on the account, then choose a new password.",
    "رقم الموبايل المسجّل": "Registered mobile number",
    "كلمة المرور الجديدة": "New password",
    "تغيير كلمة المرور": "Change password",
    "كلمتين المرور مش متطابقتين.": "The two passwords don't match.",
    "اكتب بريد إلكتروني صحيح.": "Enter a valid email address.",
    "رقم غير صحيح.": "Invalid number.",
    "٦ أحرف على الأقل": "At least 6 characters",
    "رجوع لتسجيل الدخول": "Back to log in",
    "في النسخة النهائية، الاستعادة بتتم برابط يتبعت على بريدك": "In the final version, recovery happens through a link sent to your email",
    "ده محتاج سيرفر (موضّح في": "This needs a server (explained in",
    "في النسخة النهائية، الاستعادة بتتم برابط يتبعت على بريدك — ده محتاج سيرفر. الخطوات كلها متوضّحة في ملف": "In the final version, recovery happens through a link sent to your email — that needs a server. The steps are documented in",
    "راجع الحقول": "Check the fields",
    "بياناتك، كلمة المرور، ومين يشوف ملفك الطبي.": "Your details, your password, and who can see your medical record.",
    "بيانات الحساب": "Account details",
    "كلمة المرور الحالية": "Current password",
    "كلمة المرور الحالية غلط.": "The current password is wrong.",
    "حفظ البيانات": "Save details",
    "تم حفظ البيانات": "Details saved",
    "البريد مش بيتغيّر من هنا.": "Email can't be changed here.",
    "قيّم زيارتك": "Rate your visit",
    "اختار حجز مكتمل.": "Pick a completed booking.",
    "اكتب رأيك (٥ حروف على الأقل).": "Write your review (at least 5 characters).",
    "اكتب تجربتك في سطرين": "Tell us about your visit in a couple of lines",
    "أضف التقييم": "Add review",
    "التقييم بيظهر على صفحة الجهة وبيوصلها في لوحتها.": "Your review shows on the provider's page and reaches them in their dashboard.",
    "مفيش حجوزات مكتملة لسه": "No completed bookings yet",
    "مفيش تقييمات لسه. التقييم بيظهر بعد ما المريض يقيّم زيارة مكتملة.": "No reviews yet. A review shows once a patient rates a completed visit.",
    "مفيش تقييمات لسه.": "No reviews yet.",
    "ممتاز": "Excellent",
    "كويس جدًا": "Very good",
    "مقبول": "Fair",
    "ضعيف": "Poor",
    "سيء": "Bad",
    "رأيك": "Your review",
    "رأيك في": "Your review of",
    "مواعيد العمل": "Working hours",
    "اقفل الأيام أو المواعيد اللي مش متاحة، وهتتقفل تلقائيًا في صفحة الحجز.":
      "Close the days or slots you're unavailable, and they close automatically on the booking page.",
    "اقفل اليوم ده": "Close this day",
    "فتح اليوم": "Open the day",
    "تم قفل اليوم": "Day closed",
    "تم تحديث المواعيد": "Schedule updated",
    "مفيش أيام مقفولة.": "No closed days.",
    "اختار اليوم الأول": "Pick the first day",
    "آخر الحجوزات على المنصة": "Latest bookings on the platform",
    "كل حجز اتعمل من أي مريض عند أي جهة، بحالته الحقيقية.": "Every booking any patient made with any provider, with its real status.",
    "التقييمات ومراجعة المحتوى": "Reviews & content moderation",
    "أحدث تقييمات المرضى. تقدر تحذف أي تقييم مخالف، والحذف بيتطبق على بيانات المنصة فورًا.":
      "The newest patient reviews. You can delete any review that breaks the rules, and the deletion applies to the platform data right away.",
    "رقم الحجز": "Booking no.",
    "الحساب": "Account",
    "الرأي": "Review",
    "حذف": "Delete",
    "تم حذف التقييم": "Review deleted",
    "التقييم مش موجود": "Review not found",
    "مفيش حسابات لسه.": "No accounts yet.",
    "مفيش حجوزات لسه.": "No bookings yet.",
    "إجمالي الحجوزات": "Total bookings",
    "حجز النهاردة": "Today's bookings",
    "اعتماد": "Approve",
    "كل المحافظات": "All governorates",
    "الأقسام": "Departments",
    "القسم المطلوب": "Department",
    "نوع التحليل": "Test type",
    "الدواء المطلوب": "Medicine",
    "اختار": "Select",
    "القسم": "Department",
    "التحليل": "Test",
    "الدواء": "Medicine",
    "نوع الأشعة": "Scan type",
    /* ---- الرئيسية ---- */
    "منصة رعاية صحية متكاملة": "All-in-one healthcare platform",
    "ابدأ التسجيل": "Get started", "ابحث عن طبيب": "Find a doctor",
    "٦ أنواع حسابات لكل دور لوحة خاصة": "6 account types, a dashboard for each role",
    "حجوزات ونتائج وروشتات في مكان واحد": "Bookings, results and prescriptions in one place",
    "أنت تتحكم في من يرى ملفك": "You control who sees your record",
    "طبيب موثّق": "verified doctors", "مستشفى": "hospitals", "صيدلية": "pharmacies",
    "معمل تحاليل": "labs", "مركز أشعة": "radiology centers",
    "كل خدماتك الطبية في مكان واحد": "All your healthcare in one place",
    "اختار الخدمة اللي محتاجها وابدأ من غير ما تلف على عشر مواقع.":
      "Pick what you need and start, without jumping between ten websites.",
    "ابحث عن طبيب بالتخصص أو الموقع، شوف مواعيده المتاحة، واحجز في دقيقة.":
      "Search by specialty or location, see open slots, and book in a minute.",
    "أقسام وخدمات وأسرّة وطوارئ، مع إمكانية الحجز والاطلاع على الأطباء.":
      "Departments, services, beds and emergency care, with booking and doctor listings.",
    "دواء متوفر، ساعات عمل، توصيل، وإرسال روشتة للصيدلية بموافقتك.":
      "Medicine availability, opening hours, delivery, and prescriptions sent with your consent.",
    "تحاليل وأسعار ومواعيد، ونتائجك تتحفظ في ملفك الطبي فور ظهورها.":
      "Tests, prices and appointments, with results saved to your record as soon as they land.",
    "أشعة عادية ومقطعية ورنين، مع تقاريرك وصورك محفوظة في حسابك.":
      "X-ray, CT and MRI, with your reports and images kept in your account.",
    "حساب لجهة طبية": "Account for a provider",
    "سجّل عيادتك أو مستشفاك أو صيدليتك أو معملك، وأدر حجوزاتك من لوحة خاصة.":
      "Register your clinic, hospital, pharmacy or lab and manage bookings from your own dashboard.",
    "ابدأ الآن ←": "Start now →",
    "كيف تعمل المنصة": "How it works",
    "سجّل وأكمل بياناتك": "Sign up and complete your profile",
    "اختار نوع حسابك، وأدخل بياناتك ومستنداتك خطوة بخطوة.":
      "Choose your account type and add your details and documents step by step.",
    "التوثيق للأطباء والجهات": "Verification for doctors and providers",
    "نراجع الترخيص ورقم القيد قبل ظهور الحساب للمرضى.":
      "We review the license and registration number before your account goes live.",
    "ابدأ الاستخدام": "Start using it",
    "احجز، اطلب، ارفع نتيجة، وتابع كل حاجة من لوحتك.":
      "Book, order, upload a result, and follow everything from your dashboard.",
    "بياناتك الطبية لا يراها إلا من تسمح له": "Your medical data is seen only by those you allow",
    "تتحكم أنت في من يطّلع على ملفك: أطباؤك فقط، أو كل الأطباء الموثّقين، ويمكنك تغيير ذلك في أي وقت من إعدادات الحساب.":
      "You decide who can see your record: only your doctors, or every verified doctor. Change it anytime from settings.",
    "اقرأ سياسة الخصوصية": "Read the privacy policy",
    "جاهز تبدأ؟": "Ready to start?", "أنشئ حسابك في دقيقتين، وأول حجز ممكن يكون النهاردة.":
      "Create your account in two minutes. Your first booking could be today.",
    "اعرف أكتر": "Learn more",
    /* ---- القوائم ---- */
    "الكل": "All", "نتيجة": "results", "بحث": "Search",
    "ابحث باسم الطبيب أو التخصص": "Search by doctor or specialty",
    "ابحث باسم المستشفى أو المدينة": "Search by hospital or city",
    "ابحث باسم الصيدلية أو المنطقة": "Search by pharmacy or area",
    "ابحث باسم المعمل أو التحليل": "Search by lab or test",
    "ابحث باسم المركز أو نوع الأشعة": "Search by center or scan type",
    "تصفية النتائج": "Filter results", "التفاصيل": "Details", "احجز موعد": "Book",
    "عرض المستشفى": "View hospital", "اطلب دواء": "Order medicine",
    "احجز تحليل": "Book a test", "احجز أشعة": "Book a scan",
    "مفيش نتائج مطابقة. جرّب كلمة تانية أو غيّر الفلتر.": "No matches. Try another word or filter.",
    "جارٍ تحميل النتائج…": "Loading results…",
    "عظام": "Orthopedics", "باطنة": "Internal medicine", "أطفال": "Pediatrics",
    "قلب": "Cardiology", "عيون": "Ophthalmology", "جلدية": "Dermatology", "أسنان": "Dentistry",
    "نساء وتوليد": "Obstetrics & gynecology", "أنف وأذن": "ENT", "مخ وأعصاب": "Neurology",
    "مسالك": "Urology", "جهاز هضمي": "Gastroenterology",
    "حكومي": "Public", "خاص": "Private", "استثماري": "Investment",
    "مفتوحة ٢٤ ساعة": "Open 24h", "توصيل": "Delivery", "عينات منزلية": "Home sampling",
    "رنين مغناطيسي": "MRI", "أشعة مقطعية": "CT scan", "سونار": "Ultrasound", "أشعة عادية": "X-ray",
    "سنة خبرة": "yrs experience", "سرير": "beds",
    /* ---- صفحة التفاصيل ---- */
    "احجز موعد": "Book an appointment", "اختار اليوم والميعاد المناسب ليك.": "Pick a day and a time that works.",
    "التخصص": "Specialty", "العنوان": "Address", "سنوات الخبرة": "Years of experience",
    "سعر الكشف": "Consultation fee", "الهاتف": "Phone", "ساعات العمل": "Working hours",
    "النوع": "Type", "عدد الأسرّة": "Beds", "الطوارئ": "Emergency", "التوصيل": "Delivery",
    "المنطقة": "Area", "سحب منزلي": "Home sampling", "الجهاز": "Machine",
    "خدمات واهتمامات": "Services", "الأقسام والخدمات": "Departments & services",
    "أدوية متوفرة": "Available medicines", "التحاليل والأسعار": "Tests & prices",
    "أنواع الأشعة والأسعار": "Scans & prices", "تقييمات المرضى": "Patient reviews",
    "الاسم": "Name", "رقم الموبايل": "Mobile number", "اليوم": "Day", "الميعاد": "Time",
    "اكتب اسمك": "Enter your name", "اختار يوم.": "Pick a day.", "اختار ميعاد.": "Pick a time.",
    "اكتب الاسم.": "Enter your name.", "رقم غير صحيح، اكتب ١١ رقم.": "Invalid number, enter 11 digits.",
    "تأكيد الحجز": "Confirm booking",
    "الحجز هنا تجريبي ومحفوظ على جهازك فقط، ومفيش أي بيانات بتتبعت لجهة خارجية.":
      "Bookings here are demo data, saved on your device only. Nothing is sent anywhere.",
    "تم تأكيد الحجز ✓": "Booking confirmed ✓", "رقم الحجز: ": "Booking no: ",
    "شوف حجوزاتك": "See your bookings", "تم تأكيد الحجز": "Booking confirmed",
    "راجع البيانات الناقصة": "Check the missing fields",
    "الصفحة المطلوبة غير موجودة. ": "The page you asked for doesn't exist. ",
    "مسار التنقل": "Breadcrumb", "جارٍ التحميل…": "Loading…",
    /* ---- الحالات ---- */
    "قيد الانتظار": "Pending", "مؤكد": "Confirmed", "مكتمل": "Completed",
    "ملغي": "Cancelled", "متاحة": "Ready", "نشطة": "Active", "سابقة": "Past",
    "معتمد": "Approved", "مرفوض": "Rejected",
    /* ---- المصادقة ---- */
    "ادخل ببريدك وكلمة المرور للوصول لملفك الطبي.": "Log in with your email and password to reach your medical record.",
    "البريد الإلكتروني": "Email", "كلمة المرور": "Password", "دخول": "Log in",
    "اكتب بريد صحيح.": "Enter a valid email.", "بريد غير صحيح.": "Invalid email.",
    "كلمة المرور ٦ أحرف على الأقل.": "Password must be at least 6 characters.",
    "٦ أحرف على الأقل.": "At least 6 characters.",
    "راجع البريد وكلمة المرور": "Check your email and password",
    "معندكش حساب؟ ": "No account? ", "أنشئ حساب جديد": "Create one",
    "عندك حساب؟ ": "Have an account? ", "ادخل من هنا": "Log in here",
    "ملفك الطبي في مكان واحد": "Your medical record in one place",
    "سجّل مرة واحدة، وبعدها احجز واطلب وشوف نتايجك من أي جهاز على نفس المتصفح.":
      "Sign up once, then book, order and check results from any device on the same browser.",
    "حجوزات مؤكدة ومتابعة حالتها": "Confirmed bookings with live status",
    "روشتات إلكترونية وطلبات صيدلية": "E-prescriptions and pharmacy orders",
    "نتايج تحاليل وأشعة محفوظة": "Lab and radiology results saved",
    "تتحكم مين يشوف ملفك": "You control who sees your record",
    "إنشاء حساب": "Create account",
    "اختار نوع حسابك وكمّل بياناتك. الحسابات الطبية بتتراجع قبل ما تظهر للمرضى.":
      "Choose your account type and complete your details. Provider accounts are reviewed before they go live.",
    "نوع الحساب": "Account type", "مريض": "Patient", "طبيب": "Doctor",
    "مستشفى": "Hospital", "صيدلية": "Pharmacy", "معمل": "Lab", "مركز أشعة": "Radiology center",
    "الاسم بالكامل": "Full name", "رقم الموبايل": "Mobile number",
    "تأكيد كلمة المرور": "Confirm password", "كلمتين المرور مش متطابقين.": "Passwords don't match.",
    "اسم الجهة": "Provider name", "رقم الترخيص": "License number", "العنوان": "Address",
    "مستند التوثيق (صورة الترخيص)": "Verification document (license image)",
    "أوافق على ": "I agree to the ", "الشروط والأحكام": "Terms", " وسياسة الخصوصية": " and privacy policy",
    "لازم توافق على الشروط.": "You must accept the terms.",
    "إنشاء الحساب": "Create account", "فيه حقول ناقصة أو غلط": "Some fields are missing or invalid",
    "تم إنشاء الحساب ✓": "Account created ✓", "حساب واحد لكل دور": "One account per role",
    "اختيار نوع الحساب": "Account type",
    /* ---- لوحة المريض ---- */
    "نظرة عامة": "Overview", "حجوزاتي": "My bookings", "الروشتات": "Prescriptions",
    "النتايج": "Results", "الملف الطبي": "Medical record", "المفضلة": "Favorites", "الإعدادات": "Settings",
    "حجز قادم": "upcoming", "روشتة نشطة": "active prescription", "نتيجة تحليل": "test result", "في المفضلة": "saved",
    "حجوزاتك": "Your bookings", "الجهة": "Provider", "الحالة": "Status", "إلغاء": "Cancel",
    "أهلاً بيك 👋": "Welcome back 👋",
    "دي نظرة سريعة على حجوزاتك ونتايجك وآخر حاجة في ملفك الطبي.":
      "A quick look at your bookings, results and latest record entries.",
    "مفيش حجوزات لسه.": "No bookings yet.", "احجز دكتور": "Book a doctor", "احجز تحليل": "Book a test",
    "كل حجوزاتك وحالتها، وتقدر تلغي أي حجز قادم.": "All your bookings and their status. You can cancel any upcoming one.",
    "روشتاتك الإلكترونية محفوظة هنا، وتقدر تطلبها من أي صيدلية.":
      "Your e-prescriptions live here. Order any of them from a pharmacy.",
    "اطلب من صيدلية": "Order from a pharmacy", "طباعة": "Print",
    "مفيش روشتات محفوظة.": "No prescriptions saved.",
    "نتايج التحاليل والأشعة في مكان واحد، بترتيب الأحدث.": "Lab and radiology results in one place, newest first.",
    "عرض التفاصيل": "View details", "مفيش نتايج لسه.": "No results yet.",
    "تاريخك المرضي: زيارات، تحاليل، روشتات، وأي حاجة اتسجلت.":
      "Your history: visits, tests, prescriptions and everything recorded.",
    "الملف الطبي فاضي لسه.": "Your record is still empty.",
    "الأطباء والجهات اللي حفظتها للوصول السريع.": "Doctors and providers you saved for quick access.",
    "مفيش حاجة في المفضلة. اضغط النجمة ★ على أي دكتور أو مستشفى.":
      "Nothing saved yet. Tap the ★ on any doctor or hospital.",
    "تحكم في مين يشوف ملفك الطبي، وإزاي توصلك التنبيهات.":
      "Control who can see your record and how you get notified.",
    "مشاركة الملف مع كل الأطباء الموثّقين": "Share with all verified doctors",
    "لما تكون مقفولة، ملفك يظهر بس للطبيب اللي بتحجز عنده.":
      "When off, your record is visible only to the doctor you book with.",
    "تنبيهات بالبريد": "Email alerts", "عند تأكيد حجز أو ظهور نتيجة.": "On booking confirmation or a new result.",
    "تنبيهات SMS": "SMS alerts", "رسالة قصيرة قبل الموعد بساعة.": "A short text an hour before your appointment.",
    "بيانات محفوظة على الجهاز": "Data saved on this device",
    "كل حاجة بتتخزن في localStorage على المتصفح ده بس. مسحها بيرجّع الموقع لحالته الأصلية.":
      "Everything is stored in this browser's localStorage only. Clearing it resets the site.",
    "مسح البيانات المحفوظة": "Clear saved data", "تم حفظ الإعداد": "Setting saved",
    "تم إلغاء الحجز": "Booking cancelled", "تم مسح البيانات": "Data cleared",
    "عرض تجريبي:": "Demo view:",
    "أنت مش مسجّل دخول، فالصفحة بتعرض بيانات وهمية. ": "You're not logged in, so this page shows sample data. ",
    "سجّل دخولك": "Log in",
    " عشان حجوزاتك تتحفظ.": " to save your bookings.",
    /* ---- اللوحات ---- */
    "لوحة الطبيب": "Doctor dashboard", "لوحة المستشفى": "Hospital dashboard",
    "لوحة الصيدلية": "Pharmacy dashboard", "لوحة المعمل": "Lab dashboard",
    "لوحة مركز الأشعة": "Radiology dashboard", "لوحة الإدارة": "Admin dashboard",
    "إجراء": "Action", "إجراءات سريعة": "Quick actions", "قبول الطلب": "Accept",
    "رفض": "Reject", "قبول الدخول": "Accept", "تجهيز الطلب": "Prepare",
    "اعتماد النتيجة": "Approve result", "اعتماد التقرير": "Approve report",
    "مراجعة الطلب": "Review", "المساعدة": "Help", "الصفحة الرئيسية": "Home page",
    "طلبات الحجز": "Booking requests", "المريض": "Patient", "الوقت": "Time",
    "تم تحديث الحالة": "Status updated", "تم الرفض": "Rejected",
    " عشان التعديلات تتحفظ.": " to save your changes.",
    /* ---- الإشعارات ---- */
    "غير مقروء": "Unread", "تعليم الكل كمقروء": "Mark all as read",
    "مفيش إشعارات جديدة.": "No new notifications.", "تم تعليم الكل كمقروء": "All marked as read",
    "تأكيد حجز، نتيجة جديدة، روشتة، أو تنبيه موعد.": "Booking confirmations, new results, prescriptions and reminders.",
    /* ---- ثابتة ---- */
    "إيه اللي بنعمله": "What we do", "لمين": "Who it's for", "إزاي بنحمي بياناتك": "How we protect your data",
    "عن النسخة دي": "About this build", "أسئلة شائعة": "FAQ", "لسه محتاج مساعدة؟": "Still need help?",
    "ابعتلنا من ": "Message us from the ", "صفحة التواصل": "contact page", " وهنرد عليك.": " and we'll reply.",
    "ابعت رسالة": "Send a message", "الموضوع": "Subject", "الرسالة": "Message", "إرسال": "Send",
    "بيانات التواصل": "Contact details", "مواعيد الرد": "Reply hours", "البريد": "Email",
    "وصلتنا رسالتك ✓": "We got your message ✓", "تم إرسال الرسالة": "Message sent",
    "راجع الحقول الناقصة": "Check the missing fields",
    "الصفحة مش موجودة": "Page not found",
    "يمكن الرابط قديم أو فيه غلطة إملائية. خلينا نرجّعك لمكان مألوف.":
      "The link may be old or mistyped. Let's get you back somewhere familiar.",
    "تصفح الأطباء": "Browse doctors",

    /* ---- إضافات ---- */
    "ملفك الطبي في مكان واحد،": "Your medical record in one place,",
    "وأقرب رعاية إليك بضغطة": "and the nearest care, one tap away",
    "سجّل بياناتك مرة واحدة، وابحث عن أقرب طبيب أو مستشفى أو صيدلية أو معمل أو مركز أشعة، واحتفظ بتاريخك المرضي ونتائجك وروشتاتك جاهزة لمن تسمح له بالاطلاع.":
      "Register once, find the nearest doctor, hospital, pharmacy, lab or radiology center, and keep your history, results and prescriptions ready for whoever you allow to see them.",
    "ابحث عن دكتور عظام قريب مني": "Find an orthopedic doctor near me",
    "متاح اليوم": "Available today", "متاح الآن": "Open now", "مفتوحة": "Open", "مفتوح": "Open",
    "مستشفيات": "hospitals", "صيدليات": "pharmacies", "معامل تحاليل": "labs", "مراكز أشعة": "radiology centers",
    "عيادة الشفاء": "Al-Shifa Clinic",
    "تم تسجيل الخروج": "Logged out", "أهلاً بيك تاني 👋": "Welcome back 👋",
    "أهلاً بيك 👋": "Welcome back 👋",
    "الحجز محتاج تسجيل دخول؟": "Do I need an account to book?",
    "لغة": "Language"
  };

  function normalize(s) { return s.replace(/\s+/g, ' ').trim(); }

  function translateTextNodes(root, toEnglish) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue || !normalize(n.nodeValue)) return NodeFilter.FILTER_REJECT;
        var p = n.parentNode && n.parentNode.nodeName;
        if (p === 'SCRIPT' || p === 'STYLE' || p === 'NOSCRIPT') return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);

    nodes.forEach(function (node) {
      var raw = node.nodeValue;
      var key = normalize(raw);
      if (toEnglish) {
        var out = DICT[key];
        if (out === undefined) out = transform(key);
        if (out !== undefined && out !== null) {
          if (!node.__ar) node.__ar = raw;
          var lead = (raw.match(/^\s*/) || [''])[0];
          var trail = (raw.match(/\s*$/) || [''])[0];
          node.nodeValue = lead + out + trail;
        }
      } else if (node.__ar) {
        node.nodeValue = node.__ar;
      }
    });

    // السمات
    Array.prototype.forEach.call(root.querySelectorAll('[placeholder],[title],[aria-label]'), function (el) {
      ['placeholder', 'title', 'aria-label'].forEach(function (attr) {
        var v = el.getAttribute(attr);
        if (!v) return;
        var key = normalize(v);
        if (toEnglish) {
          var aout = DICT[key];
          if (aout === undefined) aout = transform(key);
          if (aout !== undefined && aout !== null) {
            if (!el['__ar_' + attr]) el['__ar_' + attr] = v;
            el.setAttribute(attr, aout);
          }
        } else if (el['__ar_' + attr]) {
          el.setAttribute(attr, el['__ar_' + attr]);
        }
      });
    });
  }

  function apply(lang) {
    var en = lang === 'en';
    document.documentElement.lang = en ? 'en' : 'ar';
    document.documentElement.dir = en ? 'ltr' : 'rtl';
    document.body.classList.toggle('is-en', en);
    if (!document.__arTitle) document.__arTitle = document.title;
    document.title = en ? (function () {
      var t = document.__arTitle;
      var hit = DICT[normalize(t)] || transform(normalize(t));
      return hit || t;
    })() : document.__arTitle;
    translateTextNodes(document.body, en);

    var btn = document.getElementById('lang-toggle');
    if (btn) {
      btn.textContent = en ? 'عربي' : 'EN';
      btn.setAttribute('aria-label', en ? 'التبديل للعربية' : 'Switch to English');
      btn.setAttribute('title', en ? 'التبديل للعربية' : 'Switch to English');
    }
    try {
      document.dispatchEvent(new CustomEvent('hp:lang', { detail: { lang: en ? 'en' : 'ar' } }));
    } catch (e) {}
  }

  function current() {
    try {
      var qp = new URLSearchParams(window.location.search).get('lang');
      if (qp === 'en' || qp === 'ar') { localStorage.setItem(KEY, qp); return qp; }
      return localStorage.getItem(KEY) || 'ar';
    } catch (e) { return 'ar'; }
  }

  function injectButton() {
    var host = document.querySelector('.header-actions');
    if (!host || document.getElementById('lang-toggle')) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'lang-toggle';
    btn.className = 'lang-toggle';
    btn.addEventListener('click', function () {
      var next = current() === 'en' ? 'ar' : 'en';
      try { localStorage.setItem(KEY, next); } catch (e) {}
      apply(next);
    });
    host.insertBefore(btn, host.firstChild);
  }

  document.addEventListener('DOMContentLoaded', function () {
    injectButton();
    apply(current());
  });

  // إعادة التطبيق بعد ما سكربتات الصفحة ترسم المحتوى الديناميكي
  window.addEventListener('load', function () { apply(current()); });

  /* ---- إضافات: صفحات الدخول والتسجيل واللوحات ---- */
  Object.assign(DICT, {
    "، وأقر بصحة البيانات المُدخلة.": ", and I confirm the data is correct.",
    "أسوان": "Aswan", "أسيوط": "Asyut", "الإسكندرية": "Alexandria", "البحر الأحمر": "Red Sea",
    "الجيزة": "Giza", "الدقهلية": "Dakahlia", "الشرقية": "Sharqia", "الغربية": "Gharbia",
    "القاهرة": "Cairo", "المنوفية": "Menoufia",
    "أشعة": "Radiology", "أنا بس": "Only me", "أنثى": "Female", "ذكر": "Male",
    "أوافق على": "I agree to", "إدارة": "Admin", "إدارة —": "Admin —",
    "اختر": "Select", "اختر التخصص": "Select a specialty", "اختر التخصص.": "Select a specialty.",
    "اختر المحافظة": "Select governorate",
    "أنت مش مسجّل دخول، فالصفحة بتعرض بيانات وهمية.": "You are not signed in, so this page shows demo data.",
    "ادخل بحسابك لمتابعة مواعيدك، وقبول طلبات الحجز، وملفات مرضاك.": "Sign in to follow your appointments, accept booking requests and see your patients' files.",
    "ادخل بحساب المستشفى لإدارة الأقسام والأسرّة وطلبات الدخول.": "Sign in to manage departments, beds and admission requests.",
    "ادخل بحساب الصيدلية لمتابعة طلبات الأدوية والروشتات والمخزون.": "Sign in to follow medicine orders, prescriptions and stock.",
    "ادخل بحساب المعمل لمتابعة طلبات التحاليل واعتماد النتائج.": "Sign in to follow lab requests and approve results.",
    "ادخل بحساب مركز الأشعة لمتابعة طلبات الأشعة واعتماد التقارير.": "Sign in to follow scan requests and approve reports.",
    "ادخل بحساب الإدارة لمراجعة الحسابات وتوثيق الجهات ومتابعة الحجوزات.": "Sign in to review accounts, verify providers and follow bookings.",
    "دخول الأطباء": "Doctor sign in", "دخول المستشفيات": "Hospital sign in",
    "دخول الصيدليات": "Pharmacy sign in", "دخول المعامل": "Laboratory sign in",
    "دخول مراكز الأشعة": "Radiology sign in", "دخول الإدارة": "Admin sign in",
    "دخول جهة طبية أو إدارة:": "Provider or admin sign in:",
    "الدخول العام": "General sign in", "حساب من نوع تاني؟": "A different account type?",
    "سجّل من هنا": "Register here",
    "حسابات تجريبية جاهزة (كلمة المرور:": "Ready demo accounts (password:",
    "حساب تجريبي (كلمة المرور:": "Demo account (password:",
    "معندكش حساب؟": "No account yet?", "معندكش حساب طبيب؟": "No doctor account?",
    "معندكش حساب مستشفى؟": "No hospital account?", "معندكش حساب صيدلية؟": "No pharmacy account?",
    "معندكش حساب معمل تحاليل؟": "No laboratory account?", "معندكش حساب مركز أشعة؟": "No radiology account?",
    "معندكش حساب إدارة؟": "No admin account?",
    "الحساب بيتحفظ على جهازك بس في النسخة التجريبية. الصفحة دي بتقبل حسابات طبيب فقط.": "Accounts are stored on your device only in this demo. This page accepts doctor accounts only.",
    "الحساب بيتحفظ على جهازك بس في النسخة التجريبية. الصفحة دي بتقبل حسابات مستشفى فقط.": "Accounts are stored on your device only in this demo. This page accepts hospital accounts only.",
    "الحساب بيتحفظ على جهازك بس في النسخة التجريبية. الصفحة دي بتقبل حسابات صيدلية فقط.": "Accounts are stored on your device only in this demo. This page accepts pharmacy accounts only.",
    "الحساب بيتحفظ على جهازك بس في النسخة التجريبية. الصفحة دي بتقبل حسابات معمل تحاليل فقط.": "Accounts are stored on your device only in this demo. This page accepts laboratory accounts only.",
    "الحساب بيتحفظ على جهازك بس في النسخة التجريبية. الصفحة دي بتقبل حسابات مركز أشعة فقط.": "Accounts are stored on your device only in this demo. This page accepts radiology accounts only.",
    "الحساب بيتحفظ على جهازك بس في النسخة التجريبية. الصفحة دي بتقبل حسابات إدارة فقط.": "Accounts are stored on your device only in this demo. This page accepts admin accounts only.",
    "الحساب بيتحفظ على جهازك بس في النسخة التجريبية. الدخول بيتم بالبريد وكلمة المرور اللي سجّلت بيهم، وكل نوع حساب بيفتح لوحته.": "Accounts are stored on your device only in this demo. Sign in with the email and password you registered with; each account type opens its own dashboard.",
    "اسم الجهة *": "Provider name *", "اسم العيادة *": "Clinic name *",
    "اعتماد أو رفض الطلبات": "Approve or reject requests", "اعتماد التقارير وإتاحتها": "Approve and release reports",
    "اعتماد النتائج ونشرها للمريض": "Approve and publish results to the patient",
    "اكتب اسم الجهة.": "Enter the provider name.", "اكتب اسم العيادة.": "Enter the clinic name.",
    "اكتب الاسم (٣ حروف على الأقل).": "Enter the name (3 letters minimum).", "اكتب العنوان.": "Enter the address.",
    "اكتب رقم الترخيص.": "Enter the licence number.", "اكتب رقم القيد.": "Enter the registration number.",
    "اكتب سعر الكشف.": "Enter the consultation fee.",
    "الأطباء اللي بحجز معاهم بس": "Only doctors I book with",
    "الأطباء والمستشفيات والصيدليات اللي حفظتها.": "The doctors, hospitals and pharmacies you saved.",
    "الأقسام والأسرّة المتاحة": "Available departments and beds",
    "الاسم بالكامل *": "Full name *", "البريد الإلكتروني *": "Email *", "رقم الموبايل *": "Mobile number *",
    "الرقم القومي *": "National ID *", "الرقم القومي لازم ١٤ رقم.": "The national ID must be 14 digits.",
    "التخصص الرئيسي *": "Main specialty *", "تأكيد كلمة المرور *": "Confirm password *", "كلمة المرور *": "Password *",
    "العنوان *": "Address *", "العنوان بالتفصيل": "Full address", "المحافظة": "Governorate",
    "رقم الترخيص *": "Licence number *", "رقم القيد بنقابة الأطباء *": "Doctors' syndicate number *",
    "رقم الواتساب": "WhatsApp number", "سعر الكشف (جنيه) *": "Consultation fee (EGP) *",
    "صلة القرابة": "Relation", "تاريخ الميلاد": "Date of birth", "تاريخ الطلب": "Request date",
    "فصيلة الدم": "Blood type", "لا أعرف": "I don't know",
    "جهة اتصال للطوارئ": "Emergency contact",
    "مين يقدر يشوف ملفك الطبي؟": "Who can see your medical file?",
    "— أمنح الإذن يدويًا لكل دكتور": "— I approve each doctor manually",
    "— يظهر لهم ملفي عند الحجز أو الاستشارة": "— my file shows to them when I book or consult",
    "— يقدروا يبحثوا عني بالرقم القومي": "— they can find me by national ID",
    "كل الأطباء الموثّقين": "All verified doctors",
    "بريد غير صحيح أو مسجّل بالفعل.": "Invalid email, or already registered.",
    "رقم غير صحيح، ١١ رقم يبدأ بـ 01.": "Invalid number: 11 digits starting with 01.",
    "كلمة المرور غلط.": "Wrong password.",
    "نوع الحساب غير معروف.": "Unknown account type.",
    "هتسجّل كمريض.": "You are registering as a patient.",
    "كود إنشاء حساب إدارة *": "Admin account code *", "كود الإدارة غير صحيح.": "Wrong admin code.",
    "حسابات الإدارة مش بتتفتح للتسجيل العام. الكود التجريبي موجود في README.": "Admin accounts are not open for public registration. The demo code is in the README.",
    "الملف مش بيترفع لأي سيرفر في النسخة دي، وبيتسجل اسمه بس على جهازك.": "The file is not uploaded anywhere in this demo; only its name is recorded on your device.",
    "الحسابات الطبية بتحتاج توثيق الترخيص قبل التفعيل.": "Medical accounts need licence verification before activation.",
    "طلبات توثيق": "Verification requests", "طلب توثيق": "Verification request",
    "طلبات توثيق الحسابات، إحصائيات المنصة، ومراقبة المحتوى.": "Account verification requests, platform statistics and content monitoring.",
    "مواعيد النهاردة": "Today's appointments", "طلبات جديدة": "New requests",
    "مريض في ملفك": "Patients in your file", "تقييمك": "Your rating",
    "مواعيد النهاردة وطلبات جديدة": "Today's appointments and new requests",
    "قبول أو رفض أو إكمال الحجوزات": "Accept, reject or complete bookings",
    "ملفات المرضى اللي حجزوا معاك": "Files of patients who booked with you",
    "طلبات الدخول والحجز": "Admission and booking requests",
    "أطباء المستشفى والخدمات": "Hospital doctors and services",
    "طلبات الأدوية والروشتات": "Medicine and prescription requests",
    "تجهيز الطلبات وحالتها": "Order preparation and status",
    "المخزون وساعات العمل": "Stock and opening hours",
    "طلبات التحاليل الجديدة": "New lab requests", "سحب العينات والمواعيد": "Sample collection and appointments",
    "طلبات الأشعة والمواعيد": "Scan requests and appointments", "حالة كل طلب": "Status of each request",
    "مراجعة حسابات الأطباء والجهات": "Review doctor and provider accounts",
    "اعتماد أو رفض الطلبات": "Approve or reject requests",
    "متابعة كل الحجوزات على المنصة": "Follow every booking on the platform",
    "إدارة المنصة": "Platform admin",
    "● لوحة الإدارة": "● Admin dashboard", "● لوحة الطبيب": "● Doctor dashboard",
    "عشان التعديلات تتحفظ.": "so your changes are saved.",
    "عشان حجوزاتك تتحفظ.": "so your bookings are saved.",
    "كل نوع حساب له لوحة خاصة وإجراءاته. المريض بيحجز، والطبيب بيقبل، والصيدلية بتجهّز، والإدارة بتوثّق.":
      "Every account type has its own dashboard and actions. Patients book, doctors approve, pharmacies prepare, and admin verifies.",
    "مريض: حجز، روشتات، نتايج": "Patient: bookings, prescriptions, results",
    "طبيب: مواعيد وملفات": "Doctor: appointments and files",
    "مستشفى: أقسام وأسرّة": "Hospital: departments and beds",
    "صيدلية: روشتات ومخزون": "Pharmacy: prescriptions and stock",
    "معمل وأشعة: عينات وتقارير": "Labs and radiology: samples and reports",
    "معمل تحاليل": "Laboratory",
    "هتسجّل كمريض، وهتدخل على لوحة مريض.": "You are registering as a patient and will enter the patient dashboard.",
    "هتسجّل كطبيب، وهتدخل على لوحة طبيب.": "You are registering as a doctor and will enter the doctor dashboard.",
    "هتسجّل كمستشفى، وهتدخل على لوحة مستشفى.": "You are registering as a hospital and will enter the hospital dashboard.",
    "هتسجّل كصيدلية، وهتدخل على لوحة صيدلية.": "You are registering as a pharmacy and will enter the pharmacy dashboard.",
    "هتسجّل كمعمل تحاليل، وهتدخل على لوحة معمل تحاليل.": "You are registering as a laboratory and will enter the laboratory dashboard.",
    "هتسجّل كمركز أشعة، وهتدخل على لوحة مركز أشعة.": "You are registering as a radiology center and will enter its dashboard.",
    "هتسجّل كإدارة، وهتدخل على لوحة إدارة.": "You are registering as an admin and will enter the admin dashboard.",
    "هتسجّل كـطبيب، وهتدخل على لوحة طبيب.": "You are registering as a doctor and will enter the doctor dashboard.",
    "هتسجّل كـمريض، وهتدخل على لوحة مريض.": "You are registering as a patient and will enter the patient dashboard.",
    "هتسجّل كـمستشفى، وهتدخل على لوحة مستشفى.": "You are registering as a hospital and will enter the hospital dashboard.",
    "هتسجّل كـصيدلية، وهتدخل على لوحة صيدلية.": "You are registering as a pharmacy and will enter the pharmacy dashboard.",
    "هتسجّل كـمعمل تحاليل، وهتدخل على لوحة معمل تحاليل.": "You are registering as a laboratory and will enter the laboratory dashboard.",
    "هتسجّل كـمركز أشعة، وهتدخل على لوحة مركز أشعة.": "You are registering as a radiology center and will enter its dashboard.",
    "هتسجّل كـإدارة، وهتدخل على لوحة إدارة.": "You are registering as an admin and will enter the admin dashboard.",
    "⚠ نسخة تجريبية: الحسابات بتتحفظ في متصفحك بس (localStorage)، مفيش سيرفر ولا قاعدة بيانات. كلمة المرور بتتخزن كـ hash بسيط للعرض فقط — التشفير الحقيقي بيتم على السيرفر.":
      "⚠ Demo build: accounts are stored in your browser only (localStorage), with no server or database. Passwords are kept as a simple hash for demonstration only; real hashing belongs on the server."
  });


  /* ---- تغطية كاملة للواجهة (إضافة) ---- */
  Object.assign(DICT, {
    "دي نسخة تجريبية (Demo) من الموقع، مبنية بـ HTML وCSS وJavaScript بس، من غير سيرفر ولا قاعدة بيانات. التسجيل والحجوزات والروشتات بتتحفظ في متصفحك (localStorage)، فمفيش أي بيانات بتتبعت لأي جهة، ومفيش اتصال حقيقي بأي مستشفى أو معمل.": "This is a demo build of the site, made with HTML, CSS and JavaScript only, with no server and no database. Registrations, bookings and prescriptions are saved in your browser (localStorage), so no data is sent anywhere and there is no real connection to any hospital or lab.",
    "ملفك الطبي مش متاح للعامة. أنت اللي بتحدد مين يشوفه: الطبيب اللي بتحجز عنده بس، أو كل الأطباء الموثّقين، وتقدر تغيّر الاختيار في أي وقت من الإعدادات. الحسابات الطبية بتتراجع قبل ما تظهر للمرضى.": "Your medical file is not public. You decide who sees it: only the doctor you book with, or every verified doctor, and you can change that anytime from settings. Medical accounts are reviewed before they appear to patients.",
    "المنصة بتجمع رحلة المريض كاملة في مكان واحد: يدور على دكتور مناسب، يحجز، يستلم روشتة إلكترونية، يطلب الدواء، يعمل تحاليل وأشعة، وكل النتايج والتقارير بتتحفظ في ملفه الطبي.": "The platform brings the whole patient journey together in one place: find the right doctor, book, receive an e-prescription, order medicine, get lab tests and scans, and keep every result and report in the medical file.",
    "الحجز بيعتبر مؤكد لما يظهر بحالة \"مؤكد\". تقدر تلغي الحجز القادم من صفحة حجوزاتك. الجهة الطبية ممكن تغيّر الميعاد، وده بيوصلك كإشعار.": "A booking counts as confirmed once it shows the status \"Confirmed\". You can cancel an upcoming booking from your bookings page. The provider may change the time, and you get a notification when they do.",
    "الموقع دلوقتي نسخة تجريبية بدون سيرفر. البيانات بتتحفظ على جهازك، ومفيش ضمان لاستمراريتها. البيانات والأسعار والأسماء كلها تجريبية.": "The site is currently a demo build with no server. Data is saved on your device and its persistence is not guaranteed. All data, prices and names are demo content.",
    "لو عايز تشغل المنصة ببيانات حقيقية، الخطوة الجاية هي ربط واجهة الموقع بـ API وقاعدة بيانات، وإضافة تسجيل دخول آمن وتشفير للبيانات.": "To run the platform on real data, the next step is connecting the front end to an API and a database, and adding secure sign-in and data encryption.",
    "افتح صفحة الأطباء، ابحث بالتخصص أو الاسم، اضغط على الطبيب، واختار اليوم والميعاد من خانة الحجز. الحجز بيظهر فورًا في صفحة حجوزاتك.": "Open the doctors page, search by specialty or name, tap the doctor, then pick the day and time in the booking box. The booking appears in your bookings page straight away.",
    "على المتصفح اللي بتستخدمه، على جهازك. مفيش سيرفر بيستقبلها، ومفيش أي طرف تالت بيشوفها. لو مسحت بيانات المتصفح، البيانات دي بتتمسح.": "In the browser you use, on your device. No server receives it and no third party sees it. If you clear your browser data, it is gone.",
    "لو السياسة اتغيرت، هنحدّث التاريخ فوق الصفحة. الاستمرار في استخدام المنصة بعد التحديث معناه موافقتك على النسخة الجديدة.": "If the policy changes, we update the date at the top of the page. Continuing to use the platform after an update means you accept the new version.",
    "افتح الروشتة من لوحة المريض، اضغط \"اطلب من صيدلية\"، واختار الصيدلية. في النسخة التجريبية الطلب بيتسجل على جهازك بس.": "Open the prescription from the patient dashboard, tap \"Order from a pharmacy\" and pick the pharmacy. In this demo the order is recorded on your device only.",
    "المنصة مش مسؤولة عن أي ضرر ناتج عن الاعتماد على محتوى تجريبي، أو عن أي تعامل مباشر بين المريض والجهة الطبية.": "The platform is not liable for any harm from relying on demo content, or from any direct dealing between a patient and a provider.",
    "لو فعّلت خيار \"مشاركة الملف مع كل الأطباء الموثّقين\" من الإعدادات، بيظهر لكل الأطباء الموثّقين على المنصة.": "If you turn on \"Share my file with all verified doctors\" in settings, it shows to every verified doctor on the platform.",
    "بشكل افتراضي الطبيب اللي بتحجز عنده بس. تقدر تسمح لكل الأطباء الموثّقين من الإعدادات، وترجّعها في أي وقت.": "By default, only the doctor you book with. You can allow every verified doctor from settings, and undo it anytime.",
    "ممنوع استخدام الموقع في أي غرض غير قانوني، أو نشر محتوى مضلل، أو محاولة الوصول لبيانات مستخدمين تانيين.": "Using the site for any unlawful purpose, posting misleading content, or trying to reach other users' data is not allowed.",
    "منصة واحدة تربط المريض بالطبيب والمستشفى والصيدلية والمعمل ومركز الأشعة، وتحفظ الملف الطبي بشكل منظم.": "One platform connecting the patient with the doctor, hospital, pharmacy, lab and radiology center, keeping the medical file organized.",
    "سجّل حساب طبيب وارفع رقم القيد والترخيص. الإدارة بتراجع الطلب، وبعد الموافقة بيظهر حسابك للمرضى.": "Register a doctor account and upload your syndicate number and licence. Admin reviews the request, and once approved your account shows to patients.",
    "مش لازم عشان تشوف المواعيد والأسعار، لكن عشان تحفظ الحجز وتتابعه في لوحتك، سجّل دخول الأول.": "You don't need an account to see times and prices, but to save a booking and follow it in your dashboard, sign in first.",
    "لما المعمل أو مركز الأشعة يعتمد النتيجة، بتظهر في تبويب النتايج في لوحتك، وبتوصلك إشعار.": "When the lab or radiology center approves a result, it appears in the results tab of your dashboard and you get a notification.",
    "⚠ في حالة طارئة، اتصل بالإسعاف (١٢٣) فورًا. الموقع مش بديل عن الخدمات الطبية العاجلة.": "⚠ In an emergency, call an ambulance (123) immediately. This site is not a substitute for urgent medical care.",
    "البيانات بتتخزن على جهازك في النسخة التجريبية، والصفحة دي بتعمل حساب معمل تحاليل بس.": "Data is stored on your device in this demo, and this page creates laboratory accounts only.",
    "من لوحة المريض ← حجوزاتي، جنب أي حجز قادم فيه زرار إلغاء. الحجز بيتحوّل لحالة ملغي.": "From the patient dashboard, go to My bookings: every upcoming booking has a cancel button next to it. The booking becomes Cancelled.",
    "لأ. النسخة دي بدون سيرفر، وكل حاجة بتتخزن في متصفحك بس. التفاصيل في سياسة الخصوصية.": "No. This build has no server, and everything is stored in your browser only. Details are in the privacy policy.",
    "البيانات بتتخزن على جهازك في النسخة التجريبية، والصفحة دي بتعمل حساب مركز أشعة بس.": "Data is stored on your device in this demo, and this page creates radiology center accounts only.",
    "بيانات طبية: الروشتات، نتايج التحاليل والأشعة، والتاريخ المرضي اللي بتضيفه بنفسك.": "Medical data: prescriptions, lab and radiology results, and the medical history you add yourself.",
    "ادخل بحسابك تشوف حجوزاتك، وتتابع نتايج تحاليلك وأشعتك، وتحدد مين يقدر يشوف ملفك.": "Sign in to see your bookings, follow your lab and radiology results, and decide who can see your file.",
    "الحساب بيتحفظ على جهازك بس في النسخة التجريبية. الصفحة دي بتقبل حسابات مريض فقط.": "Accounts are stored on your device only in this demo. This page accepts patient accounts only.",
    "باستخدامك المنصة، أنت موافق على الشروط دي. لو مش موافق، من فضلك متستخدمش الموقع.": "By using the platform you agree to these terms. If you don't agree, please don't use the site.",
    "المنصة مش مخصصة للأطفال تحت ١٣ سنة. حساب القاصر لازم يتعمل تحت إشراف ولي الأمر.": "The platform is not intended for children under 13. A minor's account must be created under a guardian's supervision.",
    "البيانات بتتخزن على جهازك في النسخة التجريبية، والصفحة دي بتعمل حساب مستشفى بس.": "Data is stored on your device in this demo, and this page creates hospital accounts only.",
    "البيانات بتتخزن على جهازك في النسخة التجريبية، والصفحة دي بتعمل حساب صيدلية بس.": "Data is stored on your device in this demo, and this page creates pharmacy accounts only.",
    "البيانات بتتخزن على جهازك في النسخة التجريبية، والصفحة دي بتعمل حساب إدارة بس.": "Data is stored on your device in this demo, and this page creates admin accounts only.",
    "جهة طبية، ومش بتقدم تشخيص أو علاج. أي قرار طبي مسؤولية الطبيب المعالج والمريض.": "It is a medical provider and does not provide diagnosis or treatment. Any medical decision is the responsibility of the treating doctor and the patient.",
    "البيانات بتتخزن على جهازك في النسخة التجريبية، والصفحة دي بتعمل حساب طبيب بس.": "Data is stored on your device in this demo, and this page creates doctor accounts only.",
    "البيانات بتتخزن على جهازك في النسخة التجريبية، والصفحة دي بتعمل حساب مريض بس.": "Data is stored on your device in this demo, and this page creates patient accounts only.",
    "حساب الإدارة بيتعمل بكود خاص من فريق المنصة، وبيستخدم في التوثيق والمتابعة.": "An admin account is created with a private code from the platform team, and is used for verification and monitoring.",
    "بياناتك المهنية ورقم القيد ومستنداتك، وحسابك بيتوثّق قبل ما يظهر للمرضى.": "Your professional details, syndicate number and documents; your account is verified before it shows to patients.",
    "ملف واحد فيه تاريخك المرضي وتحاليلك وأشعتك، وتختار بنفسك مين يقدر يشوفه.": "One file with your medical history, lab tests and scans, and you decide who can see it.",
    "أنواع الأشعة اللي بتعملها ومواعيد العمل، والتقارير بتتحفظ في ملف المريض.": "The scan types you offer and your working hours; reports are saved to the patient's file.",
    "⚠ الموقع ده مش بديل عن استشارة طبية. في حالة طوارئ اتصل بالإسعاف فورًا.": "⚠ This site is not a substitute for medical advice. In an emergency call an ambulance immediately.",
    "بيانات المستشفى وأقسامها وأسرّتها وترخيصها، وكل حجوزاتها من لوحة واحدة.": "The hospital's details, departments, beds and licence, with every booking from one dashboard.",
    "المخزون والروشتات الواردة وساعات العمل، وكل طلبات المرضى من لوحة واحدة.": "Stock, incoming prescriptions and opening hours, with every patient order from one dashboard.",
    "ابحث عن طبيب بالتخصص أو المدينة، شوف المواعيد المتاحة، واحجز في دقيقة.": "Search for a doctor by specialty or city, see the open times, and book in a minute.",
    "أيوه، التصميم متجاوب بالكامل وبيشتغل على الموبايل والتابلت والكمبيوتر.": "Yes. The design is fully responsive and works on phones, tablets and desktop.",
    "رقم القيد بالنقابة، كارنيه النقابة، الترخيص، عنوان العيادة، سعر الكشف.": "Your syndicate number, syndicate card, licence, clinic address and consultation fee.",
    "كل نوع له صفحة تسجيل بخطواته هو ومستنداته. اختار نوعك وابدأ من مكانك.": "Every account type has its own registration page with its own steps and documents. Pick yours and start where you belong.",
    "مواعيدك النهاردة، طلبات الحجز، وملفات المرضى اللي سمحوا لك بالاطلاع.": "Today's appointments, booking requests, and the files of patients who allowed you access.",
    "المنصة بتسهّل الوصول لخدمات صحية وبتنظّم الحجوزات والبيانات. المنصة": "The platform makes healthcare easier to reach and keeps bookings and data organized. The platform",
    "التحاليل اللي بتعملها ومواعيد العمل، والنتايج بتوصل لملف المريض.": "The tests you run and your working hours; results reach the patient's file.",
    "طلبات التحاليل، العينات المنتظرة، والنتايج اللي جاهزة للاعتماد.": "Lab requests, waiting samples, and results ready for approval.",
    "السجل التجاري أو الترخيص، العنوان، الأقسام، ومسؤول عن الحساب.": "Commercial register or licence, address, departments, and the account contact.",
    "مواعيده، طلبات الحجز، وملفات المرضى اللي سمحوا له بالاطلاع.": "Their appointments, booking requests, and the files of patients who allowed access.",
    "لأ. كل الأسعار والأسماء والبيانات تجريبية لأغراض العرض فقط.": "No. All prices, names and data are demo content for presentation only.",
    "الكود بيتسلّم من فريق المنصة بس. لو مش معاك، متسجلش من هنا.": "The code is only issued by the platform team. If you don't have one, don't register here.",
    "الأقسام والأسرّة، طلبات الدخول، وأداء المستشفى خلال الشهر.": "Departments and beds, admission requests, and the hospital's performance this month.",
    "عندك سؤال، اقتراح، أو مشكلة في حسابك؟ ابعتلنا وهنرد عليك.": "Have a question, a suggestion, or a problem with your account? Send it and we'll reply.",
    "أقسامك وأسرّتك وطوارئ ٢٤ ساعة، وكل حجوزاتك من لوحة واحدة.": "Your departments, beds and 24-hour emergency, with every booking from one dashboard.",
    "أشعة سينية ومقطعية ورنين، والتقارير محفوظة في ملف المريض.": "X-ray, CT and MRI, with reports kept in the patient's file.",
    "بيانات الحساب: الاسم، البريد، رقم الموبايل، ونوع الحساب.": "Account data: name, email, mobile number and account type.",
    "ترخيص الصيدلية، العنوان، ساعات العمل، ومسؤول عن الحساب.": "Pharmacy licence, address, opening hours, and the account contact.",
    "إيه البيانات اللي بتتجمع، فين بتتخزن، ومين يقدر يشوفها.": "What data is collected, where it is stored, and who can see it.",
    "احجز، ابحث عن الأقرب إليك، واحفظ ملفك وتحاليلك وأشعتك.": "Book, find the nearest provider, and keep your file, lab tests and scans.",
    "تختار مين يشوف ملفك: أطباؤك بس أو كل الأطباء الموثّقين": "You choose who sees your file: only your doctors, or every verified doctor",
    "الترخيص، العنوان، التحاليل المتاحة، ومسؤول عن الحساب.": "Licence, address, available tests, and the account contact.",
    "الاسم والرقم القومي والموبايل، العنوان، وفصيلة الدم.": "Name, national ID, mobile, address and blood type.",
    "التحاليل اللي بتعملها، والنتايج بتوصل لملف المريض.": "The tests you run; results reach the patient's file.",
    "الترخيص، العنوان، أنواع الأشعة، ومسؤول عن الحساب.": "Licence, address, scan types, and the account contact.",
    "مواعيد الأجهزة، طلبات الأشعة، والتقارير المنتظرة.": "Machine slots, scan requests, and reports awaiting approval.",
    "النسخة دي تجريبية، فالرسالة بتتحفظ على جهازك بس.": "This is a demo build, so the message is saved on your device only.",
    "خبرتك، الحالات اللي بتعالجها، وأسلوبك مع المريض.": "Your experience, the cases you treat, and how you work with patients.",
    "صورة أو PDF — بنراجعه قبل ما الحساب يظهر للمرضى.": "Image or PDF; we review it before the account shows to patients.",
    "اعرض تخصصك ومواعيدك، وملف المريض بيظهرلك بإذنه.": "Show your specialty and hours; the patient's file opens to you with their permission.",
    "بحث وحجز وملف طبي وروشتات ونتايج في حساب واحد.": "Search, booking, a medical file, prescriptions and results in one account.",
    "الأقسام والأسرّة وطلبات الدخول وأداء الأقسام.": "Departments, beds, admission requests and department performance.",
    "الروشتات الواردة، المخزون، وطلبات التوصيل.": "Incoming prescriptions, stock and delivery orders.",
    "المخزون والروشتات الواردة والتوصيل للمنزل.": "Stock, incoming prescriptions and home delivery.",
    "الطبيب اللي بتحجز عنده، وبس، بشكل افتراضي.": "The doctor you book with, and only them, by default.",
    "حجوزاتك ونتايج تحاليلك وأشعتك في مكان واحد": "Your bookings, lab results and scans in one place",
    "أجوبة سريعة على أكتر الأسئلة اللي بتتكرر.": "Quick answers to the questions we get most.",
    "تظهر للمرضى بعد مراجعة رقم القيد والترخيص": "Shows to patients once the syndicate number and licence are reviewed",
    "الملف بيتبني خطوة خطوة وتقدر تكمله بعدين": "The file builds step by step and you can finish it later",
    "قواعد استخدام المنصة، ومسؤوليات كل طرف.": "The rules for using the platform, and each side's responsibilities.",
    "توثيق الحسابات الطبية ومراقبة المحتوى.": "Verifying medical accounts and monitoring content.",
    "حساب المنصة لمراجعة الحسابات وتوثيقها.": "The platform account for reviewing and verifying accounts.",
    "آخر تحديث: ديسمبر ٢٠٢٦ — نسخة تجريبية.": "Last updated: December 2026 — demo build.",
    "اختياري — بتسرّع التوثيق. صورة أو PDF.": "Optional — it speeds up verification. Image or PDF.",
    "تقدر تغيّر إعدادات الخصوصية في أي وقت": "You can change your privacy settings anytime",
    "بيانات الحجز: الجهة، اليوم، الميعاد.": "Booking data: provider, day, time.",
    "تسحب موافقتك على المشاركة في أي وقت.": "You can withdraw your sharing consent anytime.",
    "مراجعة وتوثيق حسابات الأطباء والجهات": "Review and verify doctor and provider accounts",
    "تستقبل طلبات الحجز وتقبلها أو تعدلها": "You receive booking requests and accept or adjust them",
    "تقدر ترجّع الخيار لأصله في أي وقت.": "You can put the setting back anytime.",
    "اسمك بالكامل (المسؤول عن الحساب) *": "Your full name (account owner) *",
    "مستشفى / صيدلية / معمل / مركز أشعة": "Hospital / pharmacy / lab / radiology center",
    "ملفك الطبي وإعدادات من يقدر يشوفه": "Your medical file and who can see it",
    "تحدد أيام وساعات الكشف وسعر الكشف": "You set the clinic days, hours and consultation fee",
    "٧ أنواع حسابات لكل دور لوحة خاصة": "7 account types, each with its own dashboard",
    "الشارع، رقم العمارة، علامة مميزة": "Street, building number, landmark",
    "الأسعار اللي على الموقع حقيقية؟": "Are the prices on the site real?",
    "تعرف إيه البيانات المحفوظة عنك.": "See what data is stored about you.",
    "تعدّلها أو تمسحها من الإعدادات.": "Edit or delete it from settings.",
    "حجوزات واردة من المرضى والأطباء": "Bookings coming from patients and doctors",
    "أشعة سينية ومقطعية ورنين وسونار": "X-ray, CT, MRI and ultrasound",
    "مواعيد العمل ومدة ظهور النتيجة": "Opening hours and how long results take",
    "لازم بيانات صحيحة عند التسجيل.": "The details you register with must be accurate.",
    "أنت مسؤول عن سرية كلمة المرور.": "You are responsible for keeping your password private.",
    "نتايج تحاليلك وأشعتك وروشتاتك": "Your lab results, scans and prescriptions",
    "أقسامك وأسرّتك وطوارئ ٢٤ ساعة": "Your departments, beds and 24-hour emergency",
    "الأشعة والتحاليل جوه المستشفى": "Radiology and labs inside the hospital",
    "المستندات والمسؤول عن الحساب": "Documents and the account contact",
    "الشوارع، رقم العمارة، المنطقة": "Street, building number, area",
    "الشريط، رقم العمارة، المنطقة": "Street, building number, area",
    "الطلبات والعينات والتقارير.": "Requests, samples and reports.",
    "أنا طبيب، إزاي أوثّق حسابي؟": "I'm a doctor; how do I verify my account?",
    "الموقع بيشتغل على الموبايل؟": "Does the site work on mobile?",
    "كود الإدارة من فريق المنصة.": "The admin code from the platform team.",
    "٣. مين يقدر يشوف ملفك الطبي": "3. Who can see your medical file",
    "اختياري — بتزيد ثقة المرضى.": "Optional — it builds patient trust.",
    "ملف المريض بيظهرلك بإذنه بس": "The patient's file opens to you only with their permission",
    "إزاي أطلب روشتة من صيدلية؟": "How do I order a prescription from a pharmacy?",
    "مشاركة الملف مع كل الأطباء": "Share the file with all doctors",
    "تحديث المخزون وتوفر الدواء": "Update stock and medicine availability",
    "توصيل للمنزل وطلبات مباشرة": "Home delivery and direct orders",
    "السبت – الخميس، ٩ ص – ٦ م": "Sat – Thu, 9 AM – 6 PM",
    "مين يقدر يشوف ملفي الطبي؟": "Who can see my medical file?",
    "تحاليل — نتيجة في ٢٤ ساعة": "Labs — results in 24 hours",
    "شهادة التخصص أو الماجستير": "Specialty certificate or master's degree",
    "مواعيد العمل ومدة التقرير": "Opening hours and report turnaround",
    "صفحة تسجيل مخصصة لكل نوع:": "A dedicated registration page for each type:",
    "إزاي أحجز موعد مع دكتور؟": "How do I book an appointment with a doctor?",
    "حجوزاتك ومواعيدك القادمة": "Your bookings and upcoming appointments",
    "عنوان العيادة بالتفصيل *": "Clinic address in detail *",
    "الأقسام والخدمات المتاحة": "Departments and available services",
    "أطباء المستشفى وتخصصاتهم": "The hospital's doctors and their specialties",
    "اكتب ١٠ حروف على الأقل.": "Write at least 10 characters.",
    "رقم ترخيص مزاولة المهنة": "Professional practice licence number",
    "مسؤول التواصل مع المنصة": "Contact person for the platform",
    "رفع النتايج لملف المريض": "Upload results to the patient's file",
    "إدارة الأدوية والمحتوى": "Medicine and content management",
    "مستشفى أو مركز تابع له": "A hospital or one of its centers",
    "عندك حساب معمل تحاليل؟": "Have a laboratory account?",
    "حساسية من أدوية أو أكل": "Allergies to medicine or food",
    "صورة البطاقة (وش وضهر)": "ID card image (front and back)",
    "اختياري — صورة أو PDF.": "Optional — image or PDF.",
    "روشتات واردة من المرضى": "Prescriptions coming from patients",
    "توثيق حساب طبيب / جهة": "Verify a doctor / provider account",
    "التحاليل اللي بتعملها": "The tests you run",
    "أدوية بتاخدها بانتظام": "Medicines you take regularly",
    "لو مفيش اكتب: لا يوجد": "If none, write: none",
    "الفحوصات اللي بتعملها": "The scans you offer",
    "المعمل ومركز الأشعة:": "Lab and radiology center:",
    "أشعة — طوارئ ٢٤ ساعة": "Radiology — 24-hour emergency",
    "الدواء متوفر — توصيل": "Medicine in stock — delivery",
    "التقارير والإحصائيات": "Reports and statistics",
    "رقم القيد بالنقابة *": "Syndicate number *",
    "صورة واضحة للكارنيه.": "A clear photo of the card.",
    "العيادات ومكان العمل": "Clinics and workplace",
    "الخدمات اللي بتقدمها": "The services you offer",
    "أمراض مزمنة (لو فيه)": "Chronic conditions (if any)",
    "ساعات العمل والخدمات": "Opening hours and services",
    "ساعات العمل و٢٤ ساعة": "Opening hours and 24-hour cover",
    "أنواع الأشعة المتاحة": "Available scan types",
    "عندك حساب مركز أشعة؟": "Have a radiology center account?",
    "حجوزات واردة ومواعيد": "Incoming bookings and appointments",
    "رقم القيد أو الترخيص": "Syndicate number or licence",
    "اكتب تفاصيل رسالتك…": "Write your message…",
    "النتايج بتوصل إزاي؟": "How do results reach me?",
    "بياناتي بتتبعت لحد؟": "Is my data sent to anyone?",
    "بيانات حساب الإدارة": "Admin account details",
    "ترخيص مزاولة المهنة": "Professional practice licence",
    "رفع التقارير والصور": "Upload reports and images",
    "الصلاحيات المطلوبة": "Required permissions",
    "قراءة تحاليل وأشعة": "Read lab results and scans",
    "الخصوصية والموافقة": "Privacy and consent",
    "اسم الدواء والجرعة": "Medicine name and dose",
    "طلبات دخول وأقسام": "Admission requests and departments",
    "الأقسام اللي عندك": "The departments you have",
    "المحافظة والمنطقة": "Governorate and area",
    "متابعة بعد الكشف": "Follow-up after the visit",
    "التحاليل المتاحة": "Available tests",
    "مدة ظهور النتيجة": "Result turnaround",
    "المستندات الطبية": "Medical documents",
    "مدة ظهور التقرير": "Report turnaround",
    "عمليات النهاردة": "Today's operations",
    "مستندات التوثيق": "Verification documents",
    "الخدمات والنبذة": "Services and bio",
    "استشارة أونلاين": "Online consultation",
    "دهون وكوليسترول": "Lipids and cholesterol",
    "مشكلة في حسابي": "A problem with my account",
    "الموقع والخدمات": "Location and services",
    "آخر أشعة": "Latest scan",
    "آخر تحاليل": "Latest lab tests",
    "أب، زوج، ابن…": "Father, husband, son…",
    "أشعة سينية": "X-ray",
    "أشعة مقطعية صدر": "Chest CT",
    "أصناف ناقصة": "Out-of-stock items",
    "أقسام لوحة المريض": "Patient dashboard sections",
    "أقل من ٣ سنوات": "Less than 3 years",
    "أكتر من ١٠ سنوات": "More than 10 years",
    "أموكسيسيلين 500": "Amoxicillin 500",
    "أنشئ ملفك الطبي": "Create your medical file",
    "أنشئ ملفك المهني": "Create your professional profile",
    "أنف وأذن وحنجرة": "ENT",
    "أيام الكشف": "Clinic days",
    "أيوه، ٢٤ ساعة": "Yes, 24 hours",
    "إدارة المستخدمين": "User management",
    "إزاي ألغي حجز؟": "How do I cancel a booking?",
    "إقامة وأسرّة": "Admission and beds",
    "إلى الساعة": "To",
    "إنسولين": "Insulin",
    "ابعتلنا من": "Send us from",
    "اختياري": "Optional",
    "اختياري — للتوثيق": "Optional — for verification",
    "استغلال الأجهزة": "Machine utilization",
    "استفسار عام": "General enquiry",
    "استقبال روشتات": "Prescription intake",
    "اسم الصيدلية *": "Pharmacy name *",
    "اسم المستشفى *": "Hospital name *",
    "اسم المعمل *": "Lab name *",
    "اسم مركز الأشعة *": "Radiology center name *",
    "اسمك": "Your name",
    "اقتراح": "Suggestion",
    "اكتب اسمك.": "Enter your name.",
    "اكتبها تاني": "Type it again",
    "الأحد": "Sunday",
    "الأربعاء": "Wednesday",
    "الإدارة:": "Admin:",
    "الاثنين": "Monday",
    "البيانات الأساسية": "Basic details",
    "البيانات الشخصية": "Personal details",
    "البيانات المهنية": "Professional details",
    "التأكيد": "Confirmation",
    "التقييم": "Rating",
    "الثلاثاء": "Tuesday",
    "الجمعة": "Friday",
    "الجيزة، مصر": "Giza, Egypt",
    "الحجز": "Booking",
    "الخميس": "Thursday",
    "الرقم القومي": "National ID",
    "السبت": "Saturday",
    "الشارع، رقم العمارة، الدور": "Street, building number, floor",
    "الشارع، رقم العمارة، المنطقة": "Street, building number, area",
    "الصلاحيات": "Permissions",
    "الصيدلية:": "Pharmacy:",
    "الطبيب:": "Doctor:",
    "العنوان بالتفصيل *": "Address in detail *",
    "العنوان والموقع": "Address and location",
    "المريض:": "Patient:",
    "المستشفى:": "Hospital:",
    "تحاليل": "Lab tests",
    "تحليل بول": "Urine test",
    "تعامل مع التأمين": "Accepts insurance",
    "تغییر نوع الحساب": "Change account type",
    "تغيير نوع الحساب": "Change account type",
    "تفتح الساعة": "Opens at",
    "تقرير للاعتماد": "Report to approve",
    "تقفل الساعة": "Closes at",
    "توثيق حسابات الأطباء والجهات": "Verify doctor and provider accounts",
    "توصيل للمنزل": "Home delivery",
    "حساب إدارة المنصة": "Platform admin account",
    "حساب تجريبي:": "Demo account:",
    "دخول المرضى": "Patient sign in",
    "دوبلر": "Doppler",
    "رعاية مركزة": "Intensive care",
    "رقم موبايله": "Their mobile number",
    "رنين مخ": "Brain MRI",
    "روشتات واردة": "Incoming prescriptions",
    "روشتة واردة": "Incoming prescription",
    "زيارة منزلية": "Home visit",
    "ستحتاج:": "You'll need:",
    "سجّل صيدليتك": "Register your pharmacy",
    "سجّل كـ…": "Sign up as…",
    "سجّل مركز الأشعة": "Register your radiology center",
    "سجّل مستشفاك": "Register your hospital",
    "سجّل معملك": "Register your lab",
    "سرير فاضي": "Bed available",
    "سرير مشغول": "Bed occupied",
    "سكر تراكمي": "HbA1c",
    "سكر صائم": "Fasting glucose",
    "سكر صائم وفاطر": "Fasting and random glucose",
    "سكر، ضغط، ربو…": "Diabetes, blood pressure, asthma…",
    "سونار بطن": "Abdominal ultrasound",
    "صنف متوفر": "Item in stock",
    "صورة أو PDF.": "Image or PDF.",
    "صورة الترخيص أو السجل التجاري": "Licence or commercial register image",
    "صورة دم كاملة": "Complete blood count",
    "صيدلية داخلية": "In-house pharmacy",
    "صيدلية —": "Pharmacy —",
    "طبيب —": "Doctor —",
    "طلب النهاردة": "Today's order",
    "طلب توصيل": "Delivery order",
    "طلبات الأشعة": "Scan requests",
    "طلبات التحاليل": "Lab requests",
    "طلبات تحاليل واردة": "Incoming lab requests",
    "طلبات دخول": "Admission requests",
    "طوارئ": "Emergency",
    "طوارئ بمواعيد": "Scheduled emergency",
    "طوارئ ٢٤ ساعة": "24-hour emergency",
    "عمليات": "Operations",
    "عندك حساب إدارة؟": "Have an admin account?",
    "عندك حساب بالفعل؟": "Already have an account?",
    "عندك حساب صيدلية؟": "Have a pharmacy account?",
    "عندك حساب طبيب؟": "Have a doctor account?",
    "عندك حساب مريض؟": "Have a patient account?",
    "عندك حساب مستشفى؟": "Have a hospital account?",
    "عندك حساب؟": "Have an account?",
    "عيادات خارجية": "Outpatient clinics",
    "عيادة د. …": "Dr. … clinic",
    "عينة منتظرة": "Sample waiting",
    "فحص النهاردة": "Today's scan",
    "في الانتظار": "Pending",
    "في النسخة التجريبية دي، كل البيانات بتتخزن في": "In this demo build, all data is stored in",
    "فيتامين د": "Vitamin D",
    "فيتامين د 50000": "Vitamin D 50000",
    "فيتامين د وب١٢": "Vitamin D and B12",
    "كارنيه النقابة": "Syndicate card",
    "كثافة العظام": "Bone density",
    "كشف في العيادة": "Clinic consultation",
    "كل الأطباء": "All doctors",
    "كل الصيدليات": "All pharmacies",
    "كل المستشفيات": "All hospitals",
    "كل المعامل": "All labs",
    "كل مراكز الأشعة": "All radiology centers",
    "كود الإدارة": "Admin code",
    "كود الإدارة *": "Admin code *",
    "كونكور 5 مجم": "Concor 5 mg",
    "لو مختلف عن الموبايل": "If different from the mobile",
    "ماموجرام": "Mammogram",
    "مثال: خلال ٢٤ ساعة": "e.g. within 24 hours",
    "مثال: نفس اليوم": "e.g. same day",
    "مزارع وحساسية": "Cultures and allergy",
    "مستحضرات تجميل": "Cosmetics",
    "مش عارف": "I don't know",
    "مش متطابقتين.": "They don't match.",
    "مشكلة في حجز": "A problem with a booking",
    "معندكش حساب مريض؟": "No patient account yet?",
    "مفيش طوارئ": "No emergency",
    "مقطعية": "CT",
    "من الساعة": "From",
    "مواعيد الكشف": "Clinic hours",
    "نبذة قصيرة عنك": "A short bio",
    "نتيجة للاعتماد": "Result to approve",
    "نسيت كلمة المرور؟": "Forgot your password?",
    "نوع حساب تاني": "A different account type",
    "هتسجّل كـإدارة.": "You're registering as an admin.",
    "هتسجّل كـصيدلية.": "You're registering as a pharmacy.",
    "هتسجّل كـطبيب.": "You're registering as a doctor.",
    "هتسجّل كـمركز أشعة.": "You're registering as a radiology center.",
    "هتسجّل كـمريض.": "You're registering as a patient.",
    "هتسجّل كـمستشفى.": "You're registering as a hospital.",
    "هتسجّل كـمعمل تحاليل.": "You're registering as a laboratory.",
    "هرمونات": "Hormones",
    "وسائل التواصل": "Contact details",
    "وظائف كبد": "Liver function",
    "وظائف كلى": "Kidney function",
    "وظيفته": "Their role",
    "وهنرد عليك.": "and we'll reply.",
    "١. إيه البيانات اللي بنجمعها": "1. What data we collect",
    "١. قبول الشروط": "1. Accepting the terms",
    "١٤ رقم": "14 digits",
    "٢. طبيعة الخدمة": "2. Nature of the service",
    "٢. فين بتتخزن": "2. Where it is stored",
    "٣ – ٥ سنوات": "3 – 5 years",
    "٣. الحساب": "3. Account",
    "٤. الحجوزات": "4. Bookings",
    "٤. حقوقك": "4. Your rights",
    "٥ – ١٠ سنوات": "5 – 10 years",
    "٥. الأطفال": "5. Children",
    "٥. المحتوى": "5. Content",
    "٦. النسخة التجريبية": "6. Demo build",
    "٦. تغييرات السياسة": "6. Policy changes",
    "٧. حدود المسؤولية": "7. Limitation of liability",
    "— كلمة المرور": "— password",
    "● لوحة الصيدلية": "● Pharmacy dashboard",
    "● لوحة المستشفى": "● Hospital dashboard",
    "● لوحة المعمل": "● Lab dashboard",
    "● لوحة مركز الأشعة": "● Radiology dashboard",
    "★ — سيء": "★ — Bad",
    "★★ — ضعيف": "★★ — Poor",
    "★★★ — مقبول": "★★★ — Fair",
    "★★★★ — كويس جدًا": "★★★★ — Very good",
    "★★★★★ — ممتاز": "★★★★★ — Excellent",
    "ادخل كـإدارة": "Sign in as admin",
    "ادخل كـصيدلية": "Sign in as pharmacy",
    "ادخل كـطبيب": "Sign in as doctor",
    "ادخل كـمركز أشعة": "Sign in as radiology center",
    "ادخل كـمريض": "Sign in as patient",
    "ادخل كـمستشفى": "Sign in as hospital",
    "ادخل كـمعمل تحاليل": "Sign in as laboratory",
    "ابدأ كـإدارة ←": "Start as admin →",
    "ابدأ كـصيدلية ←": "Start as pharmacy →",
    "ابدأ كـطبيب ←": "Start as doctor →",
    "ابدأ كـمركز أشعة ←": "Start as radiology center →",
    "ابدأ كـمريض ←": "Start as patient →",
    "ابدأ كـمستشفى ←": "Start as hospital →",
    "ابدأ كـمعمل تحاليل ←": "Start as laboratory →",
    "مركز أشعة —": "Radiology center —",
    "مريض —": "Patient —",
    "مستشفى —": "Hospital —",
    "معمل —": "Lab —",
    "CareviaEGT | رعاية صحية متكاملة": "CareviaEGT | Integrated healthcare",
    "عظام — مدينة نصر": "Orthopedics — Nasr City",
  });

  /* ---- تحويل الأرقام والتواريخ والأوقات والأسعار للإنجليزي ---- */
  var AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
  var MONTHS = { 'يناير': 'Jan', 'فبراير': 'Feb', 'مارس': 'Mar', 'أبريل': 'Apr', 'إبريل': 'Apr', 'مايو': 'May', 'يونيو': 'Jun', 'يوليو': 'Jul', 'أغسطس': 'Aug', 'سبتمبر': 'Sep', 'أكتوبر': 'Oct', 'نوفمبر': 'Nov', 'ديسمبر': 'Dec' };
  var DAYS = { 'السبت': 'Sat', 'الأحد': 'Sun', 'الاثنين': 'Mon', 'الثلاثاء': 'Tue', 'الأربعاء': 'Wed', 'الخميس': 'Thu', 'الجمعة': 'Fri' };
  var UNITS = { 'ساعة': 'h', 'ساعات': 'h', 'يوم': 'day', 'أيام': 'days', 'أسبوع': 'week', 'أسابيع': 'weeks', 'دقيقة': 'min', 'دقايق': 'min', 'شهر': 'month', 'شهور': 'months' };

  function latinDigits(s) {
    return s.replace(/[٠-٩]/g, function (d) { return String(AR_DIGITS.indexOf(d)); });
  }

  function transform(s) {
    var out = latinDigits(s);
    // عنوان الصفحة بالصيغة "X | CareviaEGT"
    if (/\|\s*CareviaEGT\s*$/.test(out)) {
      var head = out.replace(/\s*\|\s*CareviaEGT\s*$/, '');
      if (DICT[head]) return DICT[head] + ' | CareviaEGT';
    }
    out = out.replace(/(\d{1,2}):(\d{2})\s*ص/g, '$1:$2 AM')
             .replace(/(\d{1,2}):(\d{2})\s*م/g, '$1:$2 PM')
             .replace(/(\d{1,2})\s*ص(?![a-z\u0600-\u06FF])/g, '$1 AM')
             .replace(/(\d{1,2})\s*م(?![a-z\u0600-\u06FF])/g, '$1 PM')
             .replace(/(\d+)\s*جنيه/g, '$1 EGP');
    out = out.replace(/(\d+(?:\.\d+)?)\s*كم(?![a-z\u0600-\u06FF])/g, '$1 km')
             .replace(/(\d+)\s*متر(?![a-z\u0600-\u06FF])/g, '$1 m');
    out = out.replace(/(\d+)\s*(ساعة|ساعات|يوم|أيام|أسبوع|أسابيع|دقيقة|دقايق|شهر|شهور)/g, function (m, n, u) {
      return n + ' ' + (UNITS[u] || u);
    });
    out = out.split('النهاردة').join('Today').split('بكرة').join('Tomorrow').split('أمس').join('Yesterday');
    out = out.replace(/[،]/g, ',').replace(/[؛]/g, ';').replace(/[؟]/g, '?');
    Object.keys(DAYS).forEach(function (d) { out = out.split(d).join(DAYS[d]); });
    Object.keys(MONTHS).forEach(function (m) { out = out.split(m).join(MONTHS[m]); });
    if (out === s) return null;
    // نتجاهل التغييرات اللي بتسيب حروف عربي كتير (نصوص حرة)
    var arLeft = (out.match(/[\u0600-\u06FF]/g) || []).length;
    if (arLeft > 0) return null;
    return out;
  }

  Object.assign(DICT, {
    "☆ أضف للمفضلة": "☆ Add to favorites",
    "★ في المفضلة": "★ In favorites",
    "استشاري جراحة العظام والمفاصل": "Orthopedics and joint surgery consultant",
    "أخصائي باطنة": "Internal medicine specialist",
    "أخصائي قلب": "Cardiology specialist",
    "استشاري": "Consultant",
    "أخصائي": "Specialist",
    "أطفال": "Pediatrics",
    "جلدية": "Dermatology",
    "نساء وتوليد": "Obstetrics and gynecology",
    "مسالك بولية": "Urology",
    "عيون": "Ophthalmology",
    "أسنان": "Dentistry",
    "نفسية": "Psychiatry",
    "مخ وأعصاب": "Neurology",
    "صدر": "Chest",
    "باطنة": "Internal medicine",
    "عظام": "Orthopedics",
    "قلب": "Cardiology",
  });

  Object.assign(DICT, {
    "مفيش حاجة في المفضلة لسه. افتح أي دكتور أو مستشفى واضغط \"أضف للمفضلة\".": "Nothing in your favorites yet. Open any doctor or hospital and tap \"Add to favorites\".",
    "اختار التحليل واليوم، وسحب العينة في المعمل أو في البيت.": "Pick the test and the day; the sample is taken at the lab or at home.",
    "اختار نوع الأشعة واليوم المتاح.": "Pick the scan type and an available day.",
    "اختار القسم واليوم.": "Pick the department and the day.",
    "اكتب اسم الدواء أو ارفع صورة الروشتة.": "Type the medicine name or upload a photo of the prescription.",
    "اطلب دواء أو ارفع روشتة": "Order medicine or upload a prescription",
    "اطلب موعد أو زيارة": "Request an appointment or a visit",
    "اختار من القايمة.": "Pick from the list.",
    "هتسجّل كـمعمل، وهتدخل على لوحة معمل.": "You're registering as a lab and will enter the lab dashboard.",
    "24 ساعة — طوارئ طول اليوم": "24 hours — emergency all day",
    "(كل يوم)": "(every day)",
    "كل يوم": "every day",
    "استشاري النساء والتوليد والحقن المجهري": "Obstetrics, gynecology and IVF consultant",
    "أخصائي الباطنة العامة والجهاز الهضمي": "Internal medicine and gastroenterology specialist",
    "استشاري طب الأطفال وحديثي الولادة": "Pediatrics and neonatology consultant",
    "أخصائي أمراض الجهاز الهضمي والكبد": "Gastroenterology and hepatology specialist",
    "استشاري القلب والأوعية الدموية": "Cardiovascular consultant",
    "استشاري جراحة المسالك البولية": "Urology surgery consultant",
    "أخصائي الأنف والأذن والحنجرة": "ENT specialist",
    "استشاري طب وجراحة العيون": "Ophthalmology consultant",
    "أخصائي طب وتجميل الأسنان": "Dentistry and cosmetic dentistry specialist",
    "أخصائي الجلدية والتجميل": "Dermatology and aesthetics specialist",
    "استشاري المخ والأعصاب": "Neurology consultant",
    "صورة دم كاملة (CBC)": "Complete blood count (CBC)",
    "رنين مغناطيسي عمود فقري": "Spine MRI",
    "رنين مغناطيسي على الركبة": "Knee MRI",
    "رنين مغناطيسي": "MRI",
    "أشعة مقطعية": "CT scan",
    "سونار": "Ultrasound",
    "زيارة منزلية للمعمل": "Home lab visit",
  });

  Object.assign(DICT, {
    "كتابة روشتة": "Write a prescription",
    "اختار المريض واكتب الأدوية، والروشتة بتظهر في ملفه على طول.": "Pick the patient and add the medicines; the prescription appears in their file right away.",
    "رفع نتيجة تحليل": "Upload a lab result",
    "اختار الطلب واكتب النتيجة، وبتظهر في ملف المريض على طول.": "Pick the request and write the result; it appears in the patient's file right away.",
    "رفع تقرير أشعة": "Upload a radiology report",
    "اختار الطلب واكتب التقرير، وبيظهر في ملف المريض على طول.": "Pick the request and write the report; it appears in the patient's file right away.",
    "اختار المريض واكتب الأدوية. الروشتة بتظهر في ملف المريض على طول.": "Pick the patient and add the medicines. The prescription appears in the patient's file right away.",
    "اختار الطلب، اكتب اسم التحليل والملخص، والنتيجة بتظهر في ملف المريض على طول.": "Pick the request, write the test name and summary, and the result appears in the patient's file right away.",
    "المريض": "Patient",
    "الطلب": "Request",
    "التخصص": "Specialty",
    "مثال: عظام": "e.g. Orthopedics",
    "+ دواء": "+ Medicine",
    "حفظ الروشتة": "Save prescription",
    "الدواء": "Medicine",
    "الجرعة": "Dose",
    "المدة": "Duration",
    "اسم الدواء والجرعة": "Medicine name and dose",
    "قرص مرتين يوميًا": "One tablet twice a day",
    "٧ أيام": "7 days",
    "اختار المريض الأول": "Pick the patient first",
    "اكتب دوا واحد على الأقل": "Add at least one medicine",
    "الروشتة اتحفظت وظهرت في ملف المريض": "Prescription saved and added to the patient's file",
    "اسم التحليل أو الأشعة": "Test or scan name",
    "مثال: صورة دم كاملة": "e.g. Complete blood count",
    "ملخص النتيجة": "Result summary",
    "اكتب أهم النتايج في سطرين": "Write the key findings in two lines",
    "نشر النتيجة للمريض": "Publish the result to the patient",
    "اختار الطلب الأول": "Pick the request first",
    "اكتب اسم التحليل": "Enter the test name",
    "النتيجة اتنشرت في ملف المريض": "Result published to the patient's file",
    "اختار المريض": "Pick the patient",
    "بحث في المنصة": "Search the platform",
    "اكتب اسم أو تخصص أو مدينة، وشوف النتايج من كل الأقسام في مكان واحد.": "Type a name, specialty or city and see results from every section in one place.",
    "ابحث باسم أو تخصص أو مدينة": "Search by name, specialty or city",
    "نوع النتيجة": "Result type",
    "الكل": "All",
    "أطباء": "Doctors",
    "مستشفيات": "Hospitals",
    "صيدليات": "Pharmacies",
    "معامل": "Labs",
    "أشعة": "Radiology",
    "مفيش نتايج بالكلمة دي. جرّب اسم تخصص أو مدينة تانية.": "No results for that. Try another specialty or city.",
    "احجز": "Book",
    "بحث": "Search",
    "نتيجة": "results",
    "إعدادات الحساب": "Account settings",
    "بياناتك، نبذتك، وخدماتك، وكلمة المرور. التعديلات بتظهر للمرضى على طول.": "Your details, bio, services and password. Changes show to patients right away.",
    "العنوان": "Address",
    "نبذة قصيرة": "Short bio",
    "اكتب سطرين عن خبرتك وأسلوبك مع المرضى": "Two lines about your experience and how you work with patients",
    "الخدمات (كل خدمة في سطر)": "Services (one per line)",
    "كشف في العيادة": "Clinic consultation",
    "متابعة بعد الكشف": "Follow-up after the visit",
    "رجوع للوحة": "Back to dashboard",
    "تم حفظ البيانات ✓": "Details saved ✓",
    "تم تغيير كلمة المرور ✓": "Password changed ✓",
    "راجع البيانات": "Check the details",
    "كلمة المرور الحالية": "Current password",
    "كلمة المرور الجديدة": "New password",
    "تأكيد كلمة المرور": "Confirm password",
    "حفظ البيانات": "Save details",
  });


  /* ---- v7: الحالة الحرجة، الأدوية، والمخزون ---- */
  Object.assign(DICT, {
    "طوارئ": "Emergency",
    "الأدوية": "Medicines",
    "حالة حرجة": "Critical case",
    "أقرب مكان ليك، دلوقتي": "The nearest place, right now",
    "اختار المشكلة اللي عندك، والصفحة بتوريك أقرب طوارئ بتستقبلها وأقرب دكتور للتخصص ده، مرتبين بالمسافة من مكانك.":
      "Pick what happened and the page shows the nearest emergency department that takes it and the nearest doctor for that specialty, sorted by distance from you.",
    "لو الحالة خطر على الحياة، اتصل بالإسعاف الأول.": "If this is life-threatening, call the ambulance first.",
    "الصفحة دي بتوريك أقرب مكان على المنصة، ومش بديل عن الإسعاف ولا عن رأي الطبيب.":
      "This page shows the nearest place listed on the platform. It does not replace the ambulance or a doctor's advice.",
    "اتصل بالإسعاف ١٢٣": "Call the ambulance 123",
    "١. المشكلة إيه؟": "1. What happened?",
    "٢. بنحسب المسافة منين؟": "2. Where do we measure from?",
    "بنحسب المسافة منين؟": "Where do we measure from?",
    "اختار المشكلة من فوق، وهنوريك أقرب مكان ليك.": "Pick what happened above and we'll show the nearest place.",
    "خطر على الحياة؟ الإسعاف الأول:": "Life-threatening? The ambulance comes first:",
    "اتصل بالإسعاف قبل أي حاجة، وبعدها استخدم القايمة دي للوصول لأقرب مكان.":
      "Call the ambulance before anything else, then use this list to reach the nearest place.",
    "أقرب طوارئ": "Nearest emergency",
    "أقرب أطباء": "Nearest doctors",
    "الترتيب بالمسافة من النقطة اللي فوق. علامة المفتوح أو المقفول محسوبة من المواعيد المكتوبة على المنصة، ومش تأكيد لحظي، فاتصل قبل ما تروح.":
      "Sorted by distance from the point above. The open or closed mark comes from the hours the provider listed, not a live confirmation, so call before you go.",
    "الجهات والمسافات من بيانات المنصة التجريبية، والمسافة محسوبة من مركز المنطقة، فاعتبر الأرقام تقديرية.":
      "Places and distances come from the demo data on the platform, and distance is measured from the area centre, so treat the numbers as estimates.",
    "داخل المواعيد المكتوبة": "Within listed hours",
    "برّه المواعيد المكتوبة": "Outside listed hours",
    "الأقرب مسافة": "Closest",
    "اتصل": "Call",
    "الكشف": "Fee",
    "جنيه": "EGP",
    "المسافة من": "Distance from",
    "المسافة من موقعك": "Distance from your location",
    "مفيش مستشفى طوارئ مسجّل للحالة دي. اتصل بالإسعاف على ١٢٣.":
      "No emergency hospital is listed for this case. Call the ambulance on 123.",
    "مفيش طبيب مسجّل على المنصة للتخصص ده لسه.": "No doctor for this specialty is listed on the platform yet.",
    "بيانات الحالات مش محمّلة.": "Case data is not loaded.",

    /* ---- الحالات ---- */
    "كسر أو إصابة في العظام": "A fracture or bone injury",
    "ألم في الصدر أو ضيق نفس": "Chest pain or shortness of breath",
    "جرح أو نزيف": "A wound or bleeding",
    "حرارة عالية عند طفل": "High fever in a child",
    "إصابة في الرأس أو فقدان وعي": "A head injury or loss of consciousness",
    "ألم بطن شديد": "Severe abdominal pain",
    "حرق": "A burn",
    "ألم أو حرقان في البول": "Pain or burning when passing urine",
    "نزيف أو ألم في الحمل": "Bleeding or pain in pregnancy",
    "ألم أسنان أو ورم في الوش": "Toothache or facial swelling",
    "طفح أو حساسية شديدة": "A rash or a severe allergic reaction",
    "إصابة أو حاجة في العين": "An eye injury or eye problem",

    /* ---- التخصصات ---- */
    "عظام": "Orthopedics", "باطنة": "Internal medicine", "نساء وتوليد": "Obstetrics and gynecology",
    "قلب": "Cardiology", "عيون": "Ophthalmology", "أنف وأذن": "ENT", "أسنان": "Dentistry",
    "مخ وأعصاب": "Neurology", "مسالك": "Urology", "جهاز هضمي": "Gastroenterology",

    /* ---- الأدوية ---- */
    "دواؤك — مين عنده؟": "Your medicine: who has it?",
    "اكتب اسم الدواء، وشوف الصيدليات اللي مسجّلة إنها عندها منه، والكمية والسعر وآخر تحديث للمخزون.":
      "Type the medicine name to see which pharmacies list it, with the quantity, the price and when the stock was last updated.",
    "المخزون ده مسجّل من كل صيدلية على النسخة التجريبية، ومش مخزون لحظي.":
      "This stock is recorded by each pharmacy in the demo build; it is not live inventory.",
    "الحالة والكمية اللي بتشوفها هي اللي الصيدلية كتبتها، وبتتغير. اتصل بالصيدلية قبل ما تروح.":
      "The status and quantity you see are what the pharmacy recorded, and they change. Call the pharmacy before you go.",
    "مثال: باراسيتامول 500": "e.g. Paracetamol 500",
    "اسم الدواء": "Medicine name",
    "دور": "Search",
    "اقتراحات أدوية": "Medicine suggestions",
    "مش متوفر": "Out of stock",
    "كمية قليلة": "Low stock",
    "متوفر": "In stock",
    "الصيدلية": "Pharmacy",
    "صيدلية مسجّلة عندها منه": "pharmacies list it",
    "مفيش صيدلية عندها منه": "No pharmacy lists it",
    "مش متوفر في أي صيدلية على المنصة دلوقتي. دي أقرب صيدليات تقدر تتصل بيها تسأل.":
      "No pharmacy on the platform lists it right now. These are the nearest pharmacies you can call and ask.",
    "مفيش صيدلية مسجّلة عندها الدواء ده في مخزونها.": "No pharmacy lists this medicine in its stock.",
    "اكتب حرفين على الأقل من اسم الدواء.": "Type at least two letters of the medicine name.",
    "مفيش دواء بالاسم ده على المنصة. جرّب اسم تاني، أو اسأل أقرب صيدلية.":
      "No medicine with that name on the platform. Try another name, or ask the nearest pharmacy.",
    "شوف كل الصيدليات": "See all pharmacies",
    "نتيجة تانية، اكتب الاسم كامل أكتر.": "more results; type more of the name.",
    "المخزون بيتحدّث من لوحة كل صيدلية، وكل الأرقام في النسخة دي تجريبية.":
      "Stock is updated from each pharmacy's dashboard, and every number in this build is demo data.",
    "اكتب اسم الدواء فوق، أو اختار واحد من الاقتراحات.": "Type the medicine name above, or pick one of the suggestions.",
    "آخر تحديث": "Last updated",
    "نفس المنطقة": "Same area",
    "بعيد عنك": "Far from you",
    "مخزون مش مسجّل": "Stock not recorded",

    /* ---- شريط الموقع ---- */
    "استخدم موقعي": "Use my location",
    "بتحسب من": "Measured from",
    "اختار منطقتك": "Pick your area",
    "موقعك اتحدد، والمسافات محسوبة من مكانك الحالي.": "Location found; distances are measured from where you are now.",
    "المسافات محسوبة من مركز منطقة": "Distances are measured from the centre of",
    "المسافات محسوبة من منطقتك المسجّلة:": "Distances are measured from your saved area:",
    "غيّرها لو مش مكانك دلوقتي.": "change it if you are not there now.",
    "المسافات محسوبة من": "Distances are measured from",
    "كنقطة بداية، اختار منطقتك عشان تبقى دقيقة.": "as a starting point; pick your area for accurate numbers.",
    "بنحدد موقعك…": "Locating you…",
    "المتصفح ده مش بيدعم تحديد الموقع. اختار منطقتك من القايمة.": "This browser does not support location. Pick your area from the list.",
    "مش قادرين نحدد موقعك. اختار منطقتك من القايمة.": "We could not get your location. Pick your area from the list.",

    /* ---- لوحة الصيدلية: المخزون ---- */
    "المخزون": "Stock",
    "بحث في المخزون": "Search the stock",
    "دوّر على صنف في مخزونك": "Find an item in your stock",
    "صنف في المخزون": "items in stock",
    "الصنف": "Item",
    "الكمية": "Quantity",
    "السعر (جنيه)": "Price (EGP)",
    "صنف جديد": "New item",
    "اسم الدواء والجرعة": "Medicine name and dose",
    "السعر": "Price",
    "أضف للمخزون": "Add to stock",
    "المرضى بيشوفوا الكمية والحالة على طول. الكمية صفر معناها \"مش متوفر\".":
      "Patients see the quantity and status right away. A quantity of zero means out of stock.",
    "مفيش أصناف مطابقة.": "No matching items.",
    "اتحدّثت الكمية": "Quantity updated",
    "اتحدّث السعر": "Price updated",
    "اتشال من المخزون": "Removed from stock",
    "اتضاف للمخزون": "Added to stock",
    "اكتب اسم الصنف": "Enter the item name",
    "الصنف ده موجود بالفعل، عدّل كميته من الجدول": "That item already exists; change its quantity in the table",
    "حجز النهاردة": "Today's bookings",
    "طلبات مستنية": "Waiting requests",
    "صنف متوفر": "items in stock",
    "أصناف ناقصة": "items out of stock",
    "المخزون المسجّل": "Recorded stock",
    "الحالة دي مسجّلة من الصيدلية على النسخة التجريبية، ومش مخزون لحظي. اتصل قبل ما تروح.":
      "This status is recorded by the pharmacy in the demo build, not live inventory. Call before you go.",
    "دوّر على دوا تاني في كل الصيدليات": "Search for another medicine across all pharmacies",

    /* ---- روابط ومصطلحات جديدة ---- */
    "طوارئ — أقرب مكان": "Emergency: nearest place",
    "دواؤك فين؟": "Where is your medicine?",
    "حالة حرجة؟ أقرب مكان": "Critical case? Nearest place",
    "دور على دوا": "Find a medicine",
    "مين عنده؟": "Who has it?",
    "اختار المشكلة، وشوف أقرب طوارئ وأقرب دكتور للتخصص مرتبين بالمسافة من مكانك، مع رقم الإسعاف ١٢٣.":
      "Pick what happened to see the nearest emergency department and the nearest doctor for that specialty, sorted by distance, with the ambulance number 123.",
    "اكتب اسم الدواء وشوف أي صيدلية مسجّلة إنها عندها منه، بالكمية والسعر والمسافة، واتصل قبل ما تروح.":
      "Type the medicine name to see which pharmacy lists it, with the quantity, price and distance. Call before you go.",

    /* ---- المناطق والمحافظات ---- */
    "مدينة نصر": "Nasr City", "مصر الجديدة": "Heliopolis", "المعادي": "Maadi", "شبرا": "Shubra",
    "الزمالك": "Zamalek", "المهندسين": "Mohandessin", "الدقي": "Dokki", "الهرم": "Haram",
    "6 أكتوبر": "6th of October", "سموحة": "Smouha", "المنصورة": "Mansoura", "طنطا": "Tanta",
    "الإسماعيلية": "Ismailia", "القاهرة": "Cairo", "الإسكندرية": "Alexandria",
    "الدقهلية": "Dakahlia", "الغربية": "Gharbia"
  });

  window.HPI18N = { apply: apply, dict: DICT, current: current };
})();
