// بيربط نصوص العيادة بملف الإعداد الواحد
document.addEventListener("DOMContentLoaded", () => {
  const C = window.CLINIC_CONFIG || {};
  document.querySelectorAll(".logo").forEach((el) => {
    const badge = el.querySelector(".badge");
    el.textContent = "";
    if (badge) el.appendChild(badge);
    el.appendChild(document.createTextNode(" " + (C.name || "")));
  });
  const f = document.querySelector("footer");
  if (f) {
    const line = document.createElement("div");
    line.textContent = `${C.name || ""} · ${C.address || ""}`;
    f.textContent = "";
    f.appendChild(line);
    if (C.phone) {
      const ph = document.createElement("div");
      ph.style.cssText = "white-space:nowrap;font-size:14px";
      ph.textContent = `تليفون: ${C.phone}`;
      f.appendChild(ph);
    }
  }
});
