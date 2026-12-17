// GET /api/catalog — الخدمات والأطباء للواجهة
import { json } from "../lib/http.js";
import { listServices, listDoctors } from "../lib/store.js";

export default async function handler(req, res) {
  if (req.method !== "GET") return json(res, 405, { error: "method_not_allowed" });
  try {
    const [services, doctors] = await Promise.all([listServices(), listDoctors()]);
    return json(res, 200, { services, doctors });
  } catch (e) {
    return json(res, 502, { error: "store_error", detail: String(e.message || e) });
  }
}
