# عيادة النور — موقع فول ستاك

موقع عيادة كامل: ست صفحات عربية RTL، حجوزات بتتحفظ في قاعدة بيانات، ولوحة أدمن بتقرا منها فعلًا.

**المكدس:** HTML/CSS/JS + دوال سيرفرلس على Vercel + Supabase Postgres. التكلفة صفر.

## التشغيل محليًا

```bash
npm run dev          # http://127.0.0.1:4173
```

محليًا بيستخدم SQLite (`/tmp/clinic.db`) بنفس الجداول. على فيرسل بيستخدم Supabase.

## النشر

1. اعمل مشروع على Supabase وشغّل `db/schema.sql` في SQL Editor.
2. ارفع المشروع على GitHub.
3. Import في Vercel، وحدّد المتغيرات: `SUPABASE_URL` و`SUPABASE_SERVICE_KEY` و`ADMIN_TOKEN`.

## الـAPI

| المسار | الطريقة | الحماية |
|---|---|---|
| `/api/catalog` | GET | عام |
| `/api/book` | POST | عام (فخ سبام + تحقق) |
| `/api/appointments` | GET | `x-admin-token` |
| `/api/appointments/:id` | PATCH | `x-admin-token` |

## التخصيص

كل حاجة العيادة (الاسم، التليفون، العنوان، المواعيد، الألوان) في ملف واحد: `config.js`.

---

© 2026 Ahmed Elsayad — AI+ Academy · MIT License

> النشر التلقائي: أي push على فرع main بيتبني وينشر على فيرسل تلقائيًا.
