// سيرفر تطوير محلي — بيشغّل نفس دوال الـAPI بدون فيرسل
// الاستخدام: ADMIN_TOKEN=devtoken node dev-server.mjs
import http from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const PORT = Number(process.env.PORT || 4173);
const ROOT = new URL(".", import.meta.url).pathname;
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".png": "image/png", ".svg": "image/svg+xml",
  ".json": "application/json; charset=utf-8", ".ico": "image/x-icon" };

const routes = [
  { method: "POST",  re: /^\/api\/book$/,                    mod: "./api/book.js" },
  { method: "GET",   re: /^\/api\/catalog$/,                 mod: "./api/catalog.js" },
  { method: "GET",   re: /^\/api\/appointments$/,            mod: "./api/appointments/index.js" },
  { method: "PATCH", re: /^\/api\/appointments\/(\d+)$/,     mod: "./api/appointments/[id].js", id: 1 }
];

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const path = url.pathname;

  for (const r of routes) {
    const m = path.match(r.re);
    if (m && req.method === r.method) {
      req.query = { id: r.id ? m[r.id] : undefined };
      const mod = await import(r.mod);
      return mod.default(req, res);
    }
  }
  if (path.startsWith("/api/")) {
    res.statusCode = 404;
    return res.end(JSON.stringify({ error: "not_found" }));
  }

  const file = join(ROOT, normalize(path === "/" ? "/index.html" : path));
  if (!file.startsWith(ROOT)) { res.statusCode = 403; return res.end("forbidden"); }
  try {
    const buf = await readFile(file);
    res.setHeader("Content-Type", TYPES[extname(file)] || "application/octet-stream");
    res.end(buf);
  } catch {
    res.statusCode = 404;
    res.end("not found");
  }
});

server.listen(PORT, () => console.log(`clinic dev server on http://127.0.0.1:${PORT}  (store: ${process.env.SUPABASE_URL ? "supabase" : "sqlite"})`));
