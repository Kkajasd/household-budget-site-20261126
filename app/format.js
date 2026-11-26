// RumahAnggaran — formatting helpers: rupiah, dates and percents, one job each.
export function rupiah(n) {
  const v = Math.round(Number(n) || 0);
  return "Rp " + v.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export function rupiahShort(n) {
  const v = Number(n) || 0;
  if (Math.abs(v) >= 1000000) {
    const jt = v / 1000000;
    return "Rp " + (Number.isInteger(jt) ? jt : jt.toFixed(1).replace(".", ",")) + " jt";
  }
  if (Math.abs(v) >= 1000) return "Rp " + Math.round(v / 1000) + " rb";
  return rupiah(v);
}

export function signedRupiah(n, type) {
  return (type === "income" ? "+ " : "− ") + rupiah(n);
}

const MONTHS_ID = [
  "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
  "Jul", "Agu", "Sep", "Okt", "Nov", "Des",
];

export function prettyDate(iso) {
  const parts = String(iso).split("-");
  if (parts.length !== 3) return String(iso);
  const day = Number(parts[2]);
  const month = MONTHS_ID[Number(parts[1]) - 1] || "";
  return day + " " + month + " " + parts[0];
}

export function percent(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}

export function clampPct(p) {
  return Math.max(0, Math.min(100, Math.round(p)));
}

export function barClass(p) {
  if (p >= 100) return "over";
  if (p >= 85) return "warn";
  return "ok";
}
