// POST /api/book — عام: المريض بيحجز
import { json, clean, validPhone, readBody } from "../lib/http.js";
import { createAppointment } from "../lib/store.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return json(res, 405, { error: "method_not_allowed" });

  const body = await readBody(req);
  if (!body) return json(res, 400, { error: "bad_json" });

  // فخ السبام: حقل مخفي لازم يفضل فاضي
  if (clean(body.website, 100)) return json(res, 202, { ok: true });

  const name = clean(body.name, 80);
  const phone = clean(body.phone, 20);
  const date = clean(body.date, 10);
  const time = clean(body.time, 5);

  if (name.length < 3) return json(res, 400, { error: "bad_name" });
  if (!validPhone(phone)) return json(res, 400, { error: "bad_phone" });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return json(res, 400, { error: "bad_date" });
  if (!/^\d{2}:\d{2}$/.test(time)) return json(res, 400, { error: "bad_time" });

  const out = await createAppointment({
    name, phone, date, time,
    service_id: body.service_id ? Number(body.service_id) : null,
    doctor_id: body.doctor_id ? Number(body.doctor_id) : null,
    notes: clean(body.notes, 500)
  });

  if (out.conflict) return json(res, 409, { error: "slot_taken" });
  if (out.error) return json(res, 502, { error: "store_error", detail: out.error });
  return json(res, 201, { ok: true, appointment: out.row });
}
