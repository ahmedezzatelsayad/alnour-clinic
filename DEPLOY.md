# خطوات النشر — عيادة النور

## ١. Supabase
1. مشروع جديد: الاسم `alnour-clinic`، المنطقة أقرب لجمهورك، خطة Free.
2. SQL Editor → الصق كل `db/schema.sql` → Run.
3. Settings → API: انسخ **Project URL** و**service_role key**.

## ٢. GitHub
ريبو جديد عام اسمه `alnour-clinic`، وارفع محتوى المجلد ده.

## ٣. Vercel
Import من GitHub → Framework: Other → Deploy.
Environment Variables:
- `SUPABASE_URL`
- `SUPABASE_SERVICE_KEY`
- `ADMIN_TOKEN` (توكن طويل عشوائي)

## ٤. التحقق بعد النشر
```bash
curl https://<domain>/api/catalog
curl -X POST https://<domain>/api/book -H 'content-type: application/json' \
  -d '{"name":"اختبار","phone":"01000000000","date":"2026-12-25","time":"17:00","service_id":1,"doctor_id":1}'
curl -H "x-admin-token: $ADMIN_TOKEN" https://<domain>/api/appointments
```
