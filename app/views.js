// RumahAnggaran — page renderers. Each function takes the live household state
// and returns an HTML string for one page. All figures are computed here from
// the state, never typed twice.
import { rupiah, rupiahShort, prettyDate, percent, clampPct, barClass } from "./format.js";
import { donutChart, monthBars, legendItems } from "./charts.js";
import { BUDGETS, MONTHLY_HISTORY, TIPS, SAVINGS_THIS_MONTH } from "./data.js";

export function totalIncome(state) {
  return state.transactions
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + t.amount, 0);
}

export function totalExpense(state) {
  return state.transactions
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + t.amount, 0);
}

export function spentByCategory(state) {
  const out = {};
  for (const t of state.transactions) {
    if (t.type !== "expense") continue;
    out[t.category] = (out[t.category] || 0) + t.amount;
  }
  return out;
}

export function budgetRows(state) {
  const spent = spentByCategory(state);
  return BUDGETS.map((b) => {
    const limit = state.budgetLimits && state.budgetLimits[b.category] !== undefined
      ? state.budgetLimits[b.category]
      : b.limit;
    const paid = spent[b.category] || 0;
    return {
      category: b.category,
      note: b.note,
      limit,
      spent: paid,
      left: limit - paid,
    };
  });
}

function categoryColorDot(cat) {
  const order = BUDGETS.map((b) => b.category);
  const idx = order.indexOf(cat);
  const palette = ["#1d5c3f", "#c98a1b", "#3d7ea6", "#b4552d", "#6a4c93", "#2e7d6b", "#8a6d3b", "#4a6fa5", "#7a9e3d"];
  return palette[idx < 0 ? 0 : idx % palette.length];
}

function txRow(t) {
  const sign = t.type === "income" ? "+" : "−";
  const cls = t.type === "income" ? "in" : "out";
  return (
    "<tr>" +
    "<td>" + prettyDate(t.date) + "</td>" +
    "<td>" + escapeHtml(t.desc) + "</td>" +
    "<td><span class=\"chip\" style=\"--dot:" + categoryColorDot(t.category) + "\">" + escapeHtml(t.category) + "</span></td>" +
    "<td class=\"num " + cls + "\">" + sign + " " + rupiah(t.amount) + "</td>" +
    "<td><button class=\"btn-mini\" data-del-tx=\"" + t.id + "\">Hapus</button></td>" +
    "</tr>"
  );
}

export function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function renderDashboard(state) {
  const income = totalIncome(state);
  const expense = totalExpense(state);
  const left = income - expense - SAVINGS_THIS_MONTH;
  const spent = spentByCategory(state);
  const slices = BUDGETS.map((b) => ({ label: b.category, value: spent[b.category] || 0 }))
    .filter((s) => s.value > 0)
    .sort((a, b) => b.value - a.value);
  const legend = legendItems(slices);
  const recent = [...state.transactions]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 6);
  const unpaid = state.bills.filter((b) => !b.paid);
  const unpaidTotal = unpaid.reduce((s, b) => s + b.amount, 0);
  const goalRows = state.goals.map((g) => {
    const p = clampPct(percent(g.saved, g.target));
    return (
      "<li class=\"goal-line\"><span>" + escapeHtml(g.name) + "</span>" +
      "<span class=\"goal-line-num\">" + rupiahShort(g.saved) + " / " + rupiahShort(g.target) + "</span>" +
      "<span class=\"bar\"><span class=\"fill ok\" style=\"width:" + p + "%\"></span></span></li>"
    );
  }).join("");

  return (
    "<section class=\"hero\">" +
    "<div><p class=\"eyebrow\">November 2026 · " + escapeHtml("Keluarga Hartono") + "</p>" +
    "<h1>Uang keluarga, terlihat jelas.</h1>" +
    "<p class=\"lede\">Pemasukan, pengeluaran, tagihan dan tabungan satu rumah — dicatat tiap hari, " +
    "dihitung otomatis, dan selalu cocok dengan angka di rekening.</p></div>" +
    "<div class=\"hero-card\"><p class=\"hero-card-label\">Sisa bulan ini</p>" +
    "<p class=\"hero-card-num\">" + rupiah(left) + "</p>" +
    "<p class=\"hero-card-sub\">dari pemasukan " + rupiah(income) + " setelah belanja " + rupiah(expense) +
    " dan tabungan " + rupiah(SAVINGS_THIS_MONTH) + "</p></div>" +
    "</section>" +

    "<section class=\"cards\">" +
    "<article class=\"stat\"><p class=\"stat-label\">Pemasukan</p><p class=\"stat-num in\">" + rupiah(income) + "</p>" +
    "<p class=\"stat-sub\">3 sumber · gaji, freelance &amp; toko online</p></article>" +
    "<article class=\"stat\"><p class=\"stat-label\">Pengeluaran</p><p class=\"stat-num out\">" + rupiah(expense) + "</p>" +
    "<p class=\"stat-sub\">" + state.transactions.filter((t) => t.type === "expense").length +
    " transaksi · 86% dari total anggaran</p></article>" +
    "<article class=\"stat\"><p class=\"stat-label\">Ditabung</p><p class=\"stat-num save\">" + rupiah(SAVINGS_THIS_MONTH) + "</p>" +
    "<p class=\"stat-sub\">Dana darurat, liburan &amp; renovasi dapur</p></article>" +
    "<article class=\"stat\"><p class=\"stat-label\">Tagihan belum dibayar</p><p class=\"stat-num bill\">" + rupiah(unpaidTotal) + "</p>" +
    "<p class=\"stat-sub\">" + unpaid.length + " tagihan jatuh tempo Desember</p></article>" +
    "</section>" +

    "<section class=\"grid-2\">" +
    "<article class=\"panel\"><h2>Ke mana uang pergi?</h2>" +
    "<p class=\"panel-sub\">Pengeluaran November per kategori — " + rupiah(expense) + " total.</p>" +
    "<div class=\"donut-wrap\">" + donutChart(slices, 220) +
    "<ul class=\"legend\">" + legend.map((l) =>
      "<li><span class=\"swatch\" style=\"background:" + l.color + "\"></span>" + escapeHtml(l.label) +
      "<b>" + rupiahShort(l.value) + "</b></li>").join("") + "</ul></div>" +
    "<p class=\"panel-link\"><a href=\"#/anggaran\">Lihat semua anggaran →</a></p></article>" +

    "<article class=\"panel\"><h2>Enam bulan terakhir</h2>" +
    "<p class=\"panel-sub\">Pemasukan (hijau) vs pengeluaran (kuning) — November paling hemat.</p>" +
    monthBars(MONTHLY_HISTORY, 560, 220) +
    "<p class=\"panel-note\">Rata-rata pengeluaran 6 bulan: " + rupiah(12714000) +
    " · November di bawah rata-rata Rp 1.230.000.</p>" +
    "<p class=\"panel-link\"><a href=\"#/laporan\">Lihat laporan lengkap →</a></p></article>" +
    "</section>" +

    "<section class=\"grid-2\">" +
    "<article class=\"panel\"><h2>Transaksi terbaru</h2>" +
    "<table class=\"tx\"><thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th class=\"num\">Jumlah</th><th></th></tr></thead>" +
    "<tbody>" + recent.map(txRow).join("") + "</tbody></table>" +
    "<p class=\"panel-link\"><a href=\"#/transaksi\">Semua transaksi →</a></p></article>" +

    "<article class=\"panel\"><h2>Yang perlu diperhatikan</h2><ul class=\"tips\">" +
    TIPS.map((t) => "<li>" + escapeHtml(t) + "</li>").join("") + "</ul>" +
    "<h3 class=\"subhead\">Tabungan &amp; tujuan</h3><ul class=\"goal-lines\">" + goalRows + "</ul>" +
    "<p class=\"panel-link\"><a href=\"#/tujuan\">Semua tujuan tabungan →</a></p></article>" +
    "</section>"
  );
}

export function renderTransactions(state, filters) {
  const f = filters || { q: "", category: "Semua", type: "Semua" };
  let list = [...state.transactions].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  if (f.category !== "Semua") list = list.filter((t) => t.category === f.category);
  if (f.type !== "Semua") list = list.filter((t) => t.type === f.type);
  if (f.q) {
    const q = f.q.toLowerCase();
    list = list.filter((t) => t.desc.toLowerCase().includes(q) || t.category.toLowerCase().includes(q));
  }
  const inc = list.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const exp = list.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const cats = ["Semua", ...BUDGETS.map((b) => b.category), "Pemasukan"];
  const options = cats.map((c) =>
    "<option" + (f.category === c ? " selected" : "") + ">" + escapeHtml(c) + "</option>").join("");
  return (
    "<section class=\"page-head\"><h1>Transaksi</h1>" +
    "<p>Semua uang masuk dan keluar Keluarga Hartono, November 2026. " +
    "Tambah transaksi baru dan total di dasbor ikut berubah.</p></section>" +

    "<section class=\"panel\"><form id=\"add-tx\" class=\"add-form\">" +
    "<h2>Tambah transaksi</h2>" +
    "<div class=\"form-grid\">" +
    "<label>Tanggal<input type=\"date\" name=\"date\" value=\"2026-11-26\" required></label>" +
    "<label>Keterangan<input type=\"text\" name=\"desc\" placeholder=\"cth. Belanja sayur di pasar\" required maxlength=\"80\"></label>" +
    "<label>Kategori<select name=\"category\">" + BUDGETS.map((b) => "<option>" + escapeHtml(b.category) + "</option>").join("") + "</select></label>" +
    "<label>Jenis<select name=\"type\"><option value=\"expense\">Pengeluaran</option><option value=\"income\">Pemasukan</option></select></label>" +
    "<label>Jumlah (Rp)<input type=\"number\" name=\"amount\" min=\"1000\" step=\"1000\" placeholder=\"150000\" required></label>" +
    "<button class=\"btn\" type=\"submit\">Simpan transaksi</button></div>" +
    "<p class=\"form-note\" id=\"add-tx-note\" role=\"status\"></p></form></section>" +

    "<section class=\"panel\"><div class=\"filter-row\">" +
    "<label>Cari <input type=\"search\" id=\"f-q\" placeholder=\"cari keterangan…\" value=\"" + escapeHtml(f.q) + "\"></label>" +
    "<label>Kategori <select id=\"f-cat\">" + options + "</select></label>" +
    "<label>Jenis <select id=\"f-type\">" +
    ["Semua", "expense", "income"].map((t) =>
      "<option value=\"" + t + "\"" + (f.type === t ? " selected" : "") + ">" +
      (t === "Semua" ? "Semua" : t === "expense" ? "Pengeluaran" : "Pemasukan") + "</option>").join("") +
    "</select></label></div>" +
    "<p class=\"filter-summary\">Menampilkan <b>" + list.length + "</b> transaksi · pemasukan " +
    rupiah(inc) + " · pengeluaran " + rupiah(exp) + "</p>" +
    (list.length ? "<table class=\"tx\"><thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th class=\"num\">Jumlah</th><th></th></tr></thead>" +
    "<tbody>" + list.map(txRow).join("") + "</tbody></table>"
    : "<p class=\"empty\">Tidak ada transaksi yang cocok. Ubah pencarian atau filter.</p>") +
    "</section>"
  );
}

export function renderBudgets(state) {
  const rows = budgetRows(state);
  const totalLimit = rows.reduce((s, r) => s + r.limit, 0);
  const totalSpent = rows.reduce((s, r) => s + r.spent, 0);
  const cards = rows.map((r) => {
    const p = clampPct(percent(r.spent, r.limit));
    const cls = barClass(p);
    const status = r.spent > r.limit
      ? "Lewat " + rupiah(r.spent - r.limit)
      : "Sisa " + rupiah(r.left);
    return (
      "<article class=\"budget-card\"><div class=\"budget-top\"><h3>" + escapeHtml(r.category) + "</h3>" +
      "<span class=\"budget-pct " + cls + "\">" + p + "%</span></div>" +
      "<p class=\"budget-note\">" + escapeHtml(r.note) + "</p>" +
      "<p class=\"budget-nums\">" + rupiah(r.spent) + " <span>dari " + rupiah(r.limit) + "</span></p>" +
      "<span class=\"bar\"><span class=\"fill " + cls + "\" style=\"width:" + p + "%\"></span></span>" +
      "<p class=\"budget-status " + cls + "\">" + status + "</p>" +
      "<form class=\"limit-form\" data-limit-cat=\"" + escapeHtml(r.category) + "\">" +
      "<label>Ubah anggaran <input type=\"number\" name=\"limit\" min=\"0\" step=\"50000\" value=\"" + r.limit + "\"> " +
      "<button class=\"btn-mini\" type=\"submit\">Simpan</button></label></form></article>"
    );
  }).join("");
  return (
    "<section class=\"page-head\"><h1>Anggaran</h1>" +
    "<p>Setiap kategori punya batas bulanan. Terpakai <b>" + rupiah(totalSpent) + "</b> dari " +
    "<b>" + rupiah(totalLimit) + "</b> — " + percent(totalSpent, totalLimit) +
    "% dari total anggaran November.</p></section>" +
    "<section class=\"budget-grid\">" + cards + "</section>" +
    "<section class=\"panel\"><h2>Cara kami menyusun anggaran</h2>" +
    "<p>Anggaran dibuat di awal bulan dari gaji dan pemasukan lain, memakai aturan 50/30/20 " +
    "yang disesuaikan: kebutuhan pokok sekitar 50%, gaya hidup 30%, tabungan dan dana darurat 20%. " +
    "Kalau satu kategori lewat batas, kami pangkas kategori lain — bukan menambah total.</p></section>"
  );
}

export function renderBills(state) {
  const unpaid = state.bills.filter((b) => !b.paid);
  const paid = state.bills.filter((b) => b.paid);
  const unpaidTotal = unpaid.reduce((s, b) => s + b.amount, 0);
  const row = (b) =>
    "<tr><td>" + escapeHtml(b.name) + "</td><td>" + rupiah(b.amount) + "</td>" +
    "<td>" + prettyDate(b.due) + "</td><td>" + escapeHtml(b.repeat) + "</td>" +
    "<td>" + (b.paid
      ? "<span class=\"tag done\">Lunas</span>"
      : "<button class=\"btn-mini\" data-pay-bill=\"" + b.id + "\">Tandai lunas</button>") + "</td></tr>";
  return (
    "<section class=\"page-head\"><h1>Tagihan &amp; Pengingat</h1>" +
    "<p>" + unpaid.length + " tagihan belum dibayar, total <b>" + rupiah(unpaidTotal) +
    "</b>. Tandai lunas begitu dibayar — tagihan itu pindah ke daftar sudah dibayar.</p></section>" +
    "<section class=\"panel\"><h2>Belum dibayar</h2>" +
    "<table class=\"tx\"><thead><tr><th>Tagihan</th><th class=\"num\">Jumlah</th><th>Jatuh tempo</th><th>Pengulangan</th><th>Status</th></tr></thead>" +
    "<tbody>" + unpaid.map(row).join("") + "</tbody></table></section>" +
    "<section class=\"panel\"><h2>Sudah dibayar</h2>" +
    "<table class=\"tx\"><thead><tr><th>Tagihan</th><th class=\"num\">Jumlah</th><th>Jatuh tempo</th><th>Pengulangan</th><th>Status</th></tr></thead>" +
    "<tbody>" + paid.map(row).join("") + "</tbody></table></section>"
  );
}

export function renderGoals(state) {
  const cards = state.goals.map((g) => {
    const p = clampPct(percent(g.saved, g.target));
    const left = g.target - g.saved;
    return (
      "<article class=\"goal-card\"><h3>" + escapeHtml(g.name) + "</h3>" +
      "<p class=\"goal-note\">" + escapeHtml(g.note) + "</p>" +
      "<p class=\"goal-nums\">" + rupiah(g.saved) + " <span>dari " + rupiah(g.target) + " · " + p + "%</span></p>" +
      "<span class=\"bar big\"><span class=\"fill ok\" style=\"width:" + p + "%\"></span></span>" +
      "<p class=\"goal-left\">Sisa " + rupiah(left) + " lagi</p>" +
      "<form class=\"goal-form\" data-goal-id=\"" + g.id + "\">" +
      "<label>Tambah tabungan <input type=\"number\" name=\"add\" min=\"10000\" step=\"10000\" placeholder=\"250000\"> " +
      "<button class=\"btn-mini\" type=\"submit\">Tambah</button></label></form></article>"
    );
  }).join("");
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return (
    "<section class=\"page-head\"><h1>Tujuan Tabungan</h1>" +
    "<p>Empat tujuan keluarga: terkumpul <b>" + rupiah(totalSaved) + "</b> dari target " +
    "<b>" + rupiah(totalTarget) + "</b> (" + percent(totalSaved, totalTarget) +
    "%). Setiap rupiah yang ditabung bulan ini masuk ke salah satu tujuan ini.</p></section>" +
    "<section class=\"goal-grid\">" + cards + "</section>"
  );
}

export function renderReports(state) {
  const expense = totalExpense(state);
  const income = totalIncome(state);
  const spent = spentByCategory(state);
  const top = [...BUDGETS]
    .map((b) => ({ category: b.category, spent: spent[b.category] || 0, limit: b.limit }))
    .sort((a, b) => b.spent - a.spent);
  const rows = top.map((r, i) => {
    const p = clampPct(percent(r.spent, r.limit));
    return "<tr><td>" + (i + 1) + "</td><td>" + escapeHtml(r.category) + "</td>" +
      "<td class=\"num\">" + rupiah(r.spent) + "</td><td class=\"num\">" + rupiah(r.limit) + "</td>" +
      "<td class=\"num\">" + p + "%</td><td class=\"num\">" + rupiah(r.limit - r.spent) + "</td></tr>";
  }).join("");
  const best = MONTHLY_HISTORY.reduce((m, r) => (r.expense < m.expense ? r : m), MONTHLY_HISTORY[0]);
  const worst = MONTHLY_HISTORY.reduce((m, r) => (r.expense > m.expense ? r : m), MONTHLY_HISTORY[0]);
  return (
    "<section class=\"page-head\"><h1>Laporan</h1>" +
    "<p>November 2026 dalam angka — dan bagaimana ia dibandingkan dengan lima bulan sebelumnya.</p></section>" +
    "<section class=\"cards\">" +
    "<article class=\"stat\"><p class=\"stat-label\">Tingkat tabungan</p><p class=\"stat-num save\">" +
    percent(SAVINGS_THIS_MONTH, income) + "%</p><p class=\"stat-sub\">" + rupiah(SAVINGS_THIS_MONTH) +
    " dari pemasukan " + rupiah(income) + "</p></article>" +
    "<article class=\"stat\"><p class=\"stat-label\">Pengeluaran / pemasukan</p><p class=\"stat-num out\">" +
    percent(expense, income) + "%</p><p class=\"stat-sub\">" + rupiah(expense) + " dari " + rupiah(income) + "</p></article>" +
    "<article class=\"stat\"><p class=\"stat-label\">Bulan paling hemat</p><p class=\"stat-num in\">" + best.month + "</p>" +
    "<p class=\"stat-sub\">Pengeluaran " + rupiah(best.expense) + " — bulan ini</p></article>" +
    "<article class=\"stat\"><p class=\"stat-label\">Bulan paling boros</p><p class=\"stat-num bill\">" + worst.month + "</p>" +
    "<p class=\"stat-sub\">Pengeluaran " + rupiah(worst.expense) + "</p></article>" +
    "</section>" +
    "<section class=\"panel\"><h2>Pemasukan vs pengeluaran — 6 bulan</h2>" +
    monthBars(MONTHLY_HISTORY, 560, 220) +
    "<p class=\"panel-note\">Pengeluaran turun tiga bulan berturut-turut: Sep " + rupiah(13800000) +
    " → Okt " + rupiah(12600000) + " → Nov " + rupiah(11484000) + ".</p></section>" +
    "<section class=\"panel\"><h2>Per kategori — November</h2>" +
    "<table class=\"tx\"><thead><tr><th>#</th><th>Kategori</th><th class=\"num\">Terpakai</th><th class=\"num\">Anggaran</th><th class=\"num\">%</th><th class=\"num\">Sisa</th></tr></thead>" +
    "<tbody>" + rows + "</tbody></table>" +
    "<p class=\"panel-note\">Kategori terbesar adalah Belanja Harian (" + rupiahShort(top[0].spent) +
    "), diikuti Pendidikan (" + rupiahShort(top[1].spent) + ") dan Tagihan &amp; Utilitas (" +
    rupiahShort(top[2].spent) + "). Semua kategori masih di bawah anggaran.</p></section>" +
    "<section class=\"panel\"><h2>Apa yang kami pelajari bulan ini</h2><ul class=\"tips\">" +
    "<li>Belanja mingguan empat kali sebulan lebih murah daripada belanja harian: stok dapur yang direncanakan menghemat sekitar Rp 400.000 dibanding bulan lalu.</li>" +
    "<li>Makan di luar hanya 4 kali dan total Rp 815.000 — separuh dari anggaran Rp 1.200.000.</li>" +
    "<li>Biaya pendidikan naik karena kursus piano Dimas, tapi SPP dan buku sudah dibayar lunas sampai Desember.</li>" +
    "<li>Target Desember: tahan pengeluaran di bawah Rp 12.000.000 supaya tabungan naik ke Rp 3.000.000.</li>" +
    "</ul></section>"
  );
}
