function formatCNY(value) {
  return "¥" + Math.round(value).toLocaleString("zh-CN");
}

function recalculate() {
  const days = Math.max(0, Number(document.getElementById("days").value) || 0);
  const rate = Math.max(0, Number(document.getElementById("rate").value) || 0);
  const buffer = Math.max(0, Number(document.getElementById("buffer").value) || 0);
  const base = days * rate;
  const extra = base * (buffer / 100);
  const total = base + extra;
  document.getElementById("baseCost").textContent = formatCNY(base);
  document.getElementById("bufferCost").textContent = formatCNY(extra);
  document.getElementById("totalCost").textContent = formatCNY(total);
}

["days", "rate", "buffer"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.addEventListener("input", recalculate);
});

recalculate();