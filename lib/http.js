// أدوات مشتركة لكل الدوال
export function json(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

export function clean(v, max = 200) {
  if (typeof v !== "string") return "";
  return v.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max);
}

export function validPhone(p) {
  return /^[0-9+\s-]{8,20}$/.test(p);
}

// مقارنة بزمن ثابت — التوكن مايتسربش بالقياس
export function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export function requireAdmin(req, res) {
  const token = req.headers["x-admin-token"] || "";
  const expected = process.env.ADMIN_TOKEN || "";
  if (!expected) { json(res, 503, { error: "admin_token_not_configured" }); return false; }
  if (!safeEqual(String(token), expected)) { json(res, 401, { error: "unauthorized" }); return false; }
  return true;
}

export async function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const raw = Buffer.concat(chunks).toString("utf8");
  try { return raw ? JSON.parse(raw) : {}; } catch { return null; }
}
