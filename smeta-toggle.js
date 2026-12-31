document.addEventListener("DOMContentLoaded", () => {
  const wrap = document.querySelector(".table-scroll");
  if (!wrap) return;
  wrap.style.display = "none";
  const btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = "▼ Показать подробный список работ и расчёт";
  btn.style.cssText = "width:100%;padding:13px 18px;margin-bottom:20px;background:#f5f3ef;color:#202326;border:1px solid #d5d2cc;border-radius:6px;font-size:15px;font-weight:bold;cursor:pointer;text-align:left;";
  btn.onclick = () => {
    const hidden = wrap.style.display === "none";
    wrap.style.display = hidden ? "block" : "none";
    btn.textContent = hidden ? "▲ Скрыть список работ" : "▼ Показать подробный список работ и расчёт";
  };
  wrap.parentNode.insertBefore(btn, wrap);
});
