// GET /api/appointments — محمي بتوكن الأدمن
import { json, requireAdmin } from "../../lib/http.js";
import { listAppointments, stats } from "../../lib/store.js";

export default async function handler(req, res) {
  if (!requireAdmin(req, res)) return;
  if (req.method !== "GET") return json(res, 405, { error: "method_not_allowed" });

  const url = new URL(req.url, "http://localhost");
  try {
    const rows = await listAppointments({
      date: url.searchParams.get("date") || undefined,
      status: url.searchParams.get("status") || undefined
    });
    return json(res, 200, { appointments: rows, stats: await stats() });
  } catch (e) {
    return json(res, 502, { error: "store_error", detail: String(e.message || e) });
  }
}
