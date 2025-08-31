# Islamic Life Dashboard

لوحة تحكم إسلامية حديثة (Next.js + Tailwind) بواجهة عربية RTL، وضع داكن افتراضي بتدرجات خضراء، ونظام نقاط XP لتتبع العبادات.

## نظرة عامة
- **واجهة عربية بالكامل** (RTL) وخط **Noto Naskh Arabic / Scheherazade**.
- **Dark Mode افتراضي** بخلفية `#0b0f0b` وألوان خضراء (`#1F7A3A`، `#15582B`) مع زر تبديل Light/Dark.
- **نظام XP**: يجمع المستخدم نقاطًا عند إتمام الصلوات والعبادات.
- أقسام: الصلوات، النوافل، الحفظ، رف الكتب (PDF/روابط)، الأذكار (Modal)، 100 Reminder، الأربعين النووية، استيراد/تصدير JSON.
- **تخزين محلي** عبر `localStorage` افتراضيًا. ملفات إعداد للربط المقترح مع Supabase/Firebase.
- **حركات Framer Motion** وكروت مستديرة مع ظلال ناعمة.

---

## التشغيل محليًا
1. **تحميل المشروع** (ملف ZIP) ثم فك الضغط.
2. افتح المجلد في الطرفية وشغّل:
   ```bash
   npm install
   npm run dev
   ```
3. افتح المتصفح على: http://localhost:3000

> إن ظهرت مشاكل بالاعتمادات، تأكد من وجود Node.js 18+.

---

## أين أعدّل الألوان وقواعد XP؟
- الألوان في: `tailwind.config.js` ودرجات الخلفية في `app/globals.css`.
- قواعد XP في: `lib/xpRules.js` — يمكنك تغيير النقاط لكل مهمة أو إضافة مهام جديدة.
- مخطط البيانات الافتراضي: `data/defaultData.json`.
- أي كارت/قسم يمكن تعديله في مجلد `components/`.

---

## ربط Supabase/Firebase (اختياري لاحقًا)
1. انسخ `.env.example` إلى `.env.local` وأضف المفاتيح.
2. في `lib/storageAdapters/`, ستجد ملفات مبدئية:
   - `supabaseAdapter.js`
   - `firebaseAdapter.js`
3. بدّل **المحول** في `lib/storage.js` من `localAdapter` إلى `supabaseAdapter` أو `firebaseAdapter` حسب رغبتك.

> المشروع يعمل بالكامل على `localStorage` بدون أي إعدادات خارجية.

---

## استيراد/تصدير البيانات (JSON)
- من الكارت الخاص بالإعدادات: يمكنك **تصدير** نسخة من بياناتك كـ JSON أو **استيراد** ملف JSON سابق.
- البنية المقترحة:
```json
{
  "xp": 120,
  "prayers": { "fajr": true, "dhuhr": false, "asr": true, "maghrib": false, "isha": true },
  "nawafil": ["ضحى", "قيام"],
  "hifz": { "surah": "البقرة", "progress": "20%" },
  "books": [{ "title": "رياض الصالحين", "link": "link.pdf" }],
  "adhkar": [{ "id": 1, "text": "سبحان الله وبحمده" }],
  "reminders": ["ذكر الله يطمئن القلوب", "ابتسم صدقة"],
  "hadith40": [{ "id": 1, "text": "إنما الأعمال بالنيات..." }]
}
```

---

## النشر على Vercel (خطوة بخطوة)
### A) رفع المشروع على GitHub (من المتصفح فقط)
1. ادخل GitHub > زر **New** Repo.
2. اختر اسمًا مثل `islamic-life-dashboard` واجعله **Private** أو **Public**.
3. من صفحة المستودع، اختر **Upload files** واسحب كل محتويات المجلد (وليس المجلد نفسه).
4. اضغط **Commit changes**.

### B) ربطه مع Vercel
1. ادخل Vercel > **Add New Project** > Import Git Repository واختر المستودع.
2. إعدادات البناء الافتراضية تعمل تلقائيًا.
3. **حل مشكلة**: `No Next.js version detected`
   - تأكد أن:
     - ملف **`package.json` موجود في الجذر** (Root Directory).
     - مكتبة **`next` في dependencies** (موجودة هنا).
   - على Vercel، لو كان `root` مختلفًا، اختر **Root Directory** الصحيح قبل النشر.
4. انشر وستحصل على رابط مباشر يعمل.

---

## خيار بديل
يمكنني نشر نسخة على حسابي الخاص وتسليمك رابطًا مباشرًا يعمل (سيكون مربوطًا بحسابي). إن رغبت لاحقًا، يمكنك نقل الملكية إلى حسابك.

> ملاحظة: هذا الخيار قد يعرّض حدود الحساب/الكوتا الخاصة بي؛ يفضل النشر على حسابك لمزيد من الاستقلالية.

---

## ملاحظات عن المصادر
- الأذكار اليومية والأوراد مستندة إلى كتاب **حصن المسلم** (سعيد بن علي بن وهف القحطاني) – النصوص الشرعية **ملك عام**، ومع ذلك يُستحسن مراجعتها والتوثق.
- نصوص **الأربعين النووية** للإمام **النووي**، وهي في **الملك العام**.
- الآيات القرآنية من **المصحف**؛ يُنصح بإضافة **مرجع السورة والآية** عند الاقتباس.

> المشروع يتضمن مجموعة بيانات مبدئية **مختصرة** للأذكار والأحاديث والتذكيرات لتوضيح البنية. يمكنك إضافة النص الكامل من المصادر الموثوقة بملفّات `data/adhkar.json` و`data/hadith40.json`. تم تجهيز الواجهة لعرض النص الكامل بدون تعديل الشفرة.

---

## بنية المجلدات
```
app/
  layout.jsx
  page.jsx
  globals.css
components/
  Card.jsx
  ThemeToggle.jsx
  XPBar.jsx
  PrayerCard.jsx
  NawafilCard.jsx
  HifzCard.jsx
  BookshelfCard.jsx
  AdhkarModal.jsx
  RemindersCard.jsx
  Hadith40Card.jsx
  SettingsCard.jsx
data/
  defaultData.json
  adhkar.json
  hadith40.json
  reminders.json
  books.json
lib/
  storage.js
  xpRules.js
  storageAdapters/
    localAdapter.js
    supabaseAdapter.js
    firebaseAdapter.js
public/
  icons/
  favicons/ (اختياري)
.env.example
tailwind.config.js
package.json
```

## رخصة
المشروع نفسه تحت رخصة MIT. النصوص الشرعية من الملك العام.
