// PATCH /api/appointments/:id — تأكيد أو إلغاء (محمي)
import { json, requireAdmin, readBody } from "../../lib/http.js";
import { setStatus } from "../../lib/store.js";

const ALLOWED = new Set(["pending", "confirmed", "cancelled"]);

export default async function handler(req, res) {
  if (!requireAdmin(req, res)) return;
  if (req.method !== "PATCH") return json(res, 405, { error: "method_not_allowed" });

  const id = Number(req.query?.id);
  if (!Number.isInteger(id) || id <= 0) return json(res, 400, { error: "bad_id" });

  const body = await readBody(req);
  const status = String(body?.status || "");
  if (!ALLOWED.has(status)) return json(res, 400, { error: "bad_status" });

  try {
    const row = await setStatus(id, status);
    if (row?.error) return json(res, 502, { error: "store_error", detail: row.error });
    if (!row) return json(res, 404, { error: "not_found" });
    return json(res, 200, { ok: true, appointment: row });
  } catch (e) {
    return json(res, 502, { error: "store_error", detail: String(e.message || e) });
  }
}
