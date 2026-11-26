// RumahAnggaran — pure-SVG charts: a spending donut and grouped month bars.
// Both return SVG strings; nothing here touches the DOM or the network.
export const PALETTE = [
  "#1d5c3f", "#c98a1b", "#3d7ea6", "#b4552d",
  "#6a4c93", "#2e7d6b", "#8a6d3b", "#4a6fa5", "#7a9e3d",
];

export function donutChart(slices, size) {
  const w = size || 220;
  const cx = w / 2;
  const cy = w / 2;
  const r = w / 2 - 14;
  const hole = r - 34;
  const total = slices.reduce((s, x) => s + x.value, 0) || 1;
  let angle = -Math.PI / 2;
  const parts = [];
  slices.forEach((slice, i) => {
    const frac = slice.value / total;
    if (frac <= 0) return;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const xi1 = cx + hole * Math.cos(a1);
    const yi1 = cy + hole * Math.sin(a1);
    const xi0 = cx + hole * Math.cos(a0);
    const yi0 = cy + hole * Math.sin(a0);
    const color = PALETTE[i % PALETTE.length];
    parts.push(
      "<path d=\"M " + x0.toFixed(1) + " " + y0.toFixed(1) +
      " A " + r + " " + r + " 0 " + large + " 1 " + x1.toFixed(1) + " " + y1.toFixed(1) +
      " L " + xi1.toFixed(1) + " " + yi1.toFixed(1) +
      " A " + hole + " " + hole + " 0 " + large + " 0 " + xi0.toFixed(1) + " " + yi0.toFixed(1) +
      " Z\" fill=\"" + color + "\"></path>"
    );
  });
  const pct = Math.round(((slices[0] ? slices[0].value : 0) / total) * 100);
  return (
    "<svg viewBox=\"0 0 " + w + " " + w + "\" role=\"img\" aria-label=\"Diagram lingkaran pengeluaran per kategori\">" +
    parts.join("") +
    "<text x=\"" + cx + "\" y=\"" + (cy - 6) + "\" text-anchor=\"middle\" class=\"donut-big\">" + pct + "%</text>" +
    "<text x=\"" + cx + "\" y=\"" + (cy + 16) + "\" text-anchor=\"middle\" class=\"donut-small\">kategori terbesar</text>" +
    "</svg>"
  );
}

export function monthBars(rows, width, height) {
  const w = width || 560;
  const h = height || 220;
  const padL = 8;
  const padB = 26;
  const padT = 12;
  const max = Math.max.apply(null, rows.map((r) => Math.max(r.income, r.expense))) || 1;
  const slot = (w - padL * 2) / rows.length;
  const barW = Math.min(26, slot / 3);
  const parts = [];
  rows.forEach((row, i) => {
    const x0 = padL + i * slot + slot / 2;
    const ih = ((h - padB - padT) * row.income) / max;
    const eh = ((h - padB - padT) * row.expense) / max;
    const yBase = h - padB;
    parts.push(
      "<rect x=\"" + (x0 - barW - 3).toFixed(1) + "\" y=\"" + (yBase - ih).toFixed(1) +
      "\" width=\"" + barW + "\" height=\"" + ih.toFixed(1) +
      "\" rx=\"3\" fill=\"#1d5c3f\"><title>Pemasukan " + row.month + ": " + row.income + "</title></rect>"
    );
    parts.push(
      "<rect x=\"" + (x0 + 3).toFixed(1) + "\" y=\"" + (yBase - eh).toFixed(1) +
      "\" width=\"" + barW + "\" height=\"" + eh.toFixed(1) +
      "\" rx=\"3\" fill=\"#c98a1b\"><title>Pengeluaran " + row.month + ": " + row.expense + "</title></rect>"
    );
    parts.push(
      "<text x=\"" + x0.toFixed(1) + "\" y=\"" + (h - 8) + "\" text-anchor=\"middle\" class=\"bar-label\">" +
      row.month + "</text>"
    );
  });
  parts.push(
    "<line x1=\"" + padL + "\" y1=\"" + (h - padB) + "\" x2=\"" + (w - padL) + "\" y2=\"" + (h - padB) +
    "\" stroke=\"#d8d2c4\" stroke-width=\"1\"></line>"
  );
  return (
    "<svg viewBox=\"0 0 " + w + " " + h + "\" role=\"img\" aria-label=\"Grafik pemasukan dan pengeluaran enam bulan terakhir\">" +
    parts.join("") + "</svg>"
  );
}

export function legendItems(slices) {
  return slices.map((s, i) => ({
    color: PALETTE[i % PALETTE.length],
    label: s.label,
    value: s.value,
  }));
}
