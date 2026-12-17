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
  if (f) f.innerHTML = `<div>${C.name || ""} · ${C.address || ""}</div><div style="white-space:nowrap;font-size:14px">تليفون: ${C.phone || ""}</div>`;
});
