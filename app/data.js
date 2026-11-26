// RumahAnggaran — data rumah tangga Keluarga Hartono, November 2026.
// Every figure on the site is computed from these arrays, so the dashboard,
// budgets, transactions, bills, goals and reports can never disagree.
export const HOUSEHOLD = {
  name: "Keluarga Hartono",
  members: "Andi, Maya, Dimas (12) & Sinta (8)",
  city: "Bandung, Jawa Barat",
  monthLabel: "November 2026",
  currency: "IDR",
};

export const INCOME = [
  { source: "Gaji Andi Hartono — staf gudang", amount: 12000000, day: 1 },
  { source: "Freelance desain — Maya Hartono", amount: 4500000, day: 10 },
  { source: "Toko online — usaha sampingan", amount: 2000000, day: 20 },
];

export const SAVINGS_THIS_MONTH = 2500000;

export const BUDGETS = [
  { category: "Belanja Harian", limit: 4000000, note: "Pasar, supermarket & kebutuhan dapur" },
  { category: "Makanan & Minuman", limit: 1200000, note: "Makan di luar, kopi & camilan" },
  { category: "Transportasi", limit: 1200000, note: "Bensin, ojek & servis motor" },
  { category: "Tagihan & Utilitas", limit: 1600000, note: "Listrik, air, internet & BPJS" },
  { category: "Pendidikan", limit: 2200000, note: "SPP, buku & kursus anak" },
  { category: "Kesehatan", limit: 800000, note: "Obat, dokter & dokter gigi" },
  { category: "Hiburan", limit: 600000, note: "Bioskop, streaming & jalan-jalan" },
  { category: "Rumah Tangga", limit: 1000000, note: "Kebersihan & peralatan rumah" },
  { category: "Pakaian", limit: 700000, note: "Baju & seragam anak" },
];

export const TRANSACTIONS = [
  { id: "t01", date: "2026-11-01", desc: "Belanja mingguan — Super Indo", category: "Belanja Harian", amount: 685000, type: "expense" },
  { id: "t02", date: "2026-11-01", desc: "Token listrik PLN", category: "Tagihan & Utilitas", amount: 350000, type: "expense" },
  { id: "t03", date: "2026-11-02", desc: "Bensin Pertamina", category: "Transportasi", amount: 200000, type: "expense" },
  { id: "t04", date: "2026-11-03", desc: "Makan siang keluarga", category: "Makanan & Minuman", amount: 185000, type: "expense" },
  { id: "t05", date: "2026-11-04", desc: "SPP sekolah Dimas", category: "Pendidikan", amount: 1250000, type: "expense" },
  { id: "t06", date: "2026-11-05", desc: "Internet IndiHome", category: "Tagihan & Utilitas", amount: 450000, type: "expense" },
  { id: "t07", date: "2026-11-06", desc: "Belanja pasar tradisional", category: "Belanja Harian", amount: 420000, type: "expense" },
  { id: "t08", date: "2026-11-07", desc: "Nonton bioskop — Dimas & Sinta", category: "Hiburan", amount: 240000, type: "expense" },
  { id: "t09", date: "2026-11-08", desc: "Ojek online ke kantor", category: "Transportasi", amount: 85000, type: "expense" },
  { id: "t10", date: "2026-11-09", desc: "Apotek — obat flu Sinta", category: "Kesehatan", amount: 175000, type: "expense" },
  { id: "t11", date: "2026-11-10", desc: "Belanja mingguan — Super Indo", category: "Belanja Harian", amount: 720000, type: "expense" },
  { id: "t12", date: "2026-11-11", desc: "Langganan streaming film", category: "Hiburan", amount: 149000, type: "expense" },
  { id: "t13", date: "2026-11-12", desc: "Makan malam di luar", category: "Makanan & Minuman", amount: 320000, type: "expense" },
  { id: "t14", date: "2026-11-13", desc: "Air PDAM", category: "Tagihan & Utilitas", amount: 185000, type: "expense" },
  { id: "t15", date: "2026-11-14", desc: "Buku & alat tulis anak", category: "Pendidikan", amount: 260000, type: "expense" },
  { id: "t16", date: "2026-11-15", desc: "Bensin Pertamina", category: "Transportasi", amount: 220000, type: "expense" },
  { id: "t17", date: "2026-11-16", desc: "Belanja mingguan — Super Indo", category: "Belanja Harian", amount: 655000, type: "expense" },
  { id: "t18", date: "2026-11-17", desc: "Kopi & camilan sore", category: "Makanan & Minuman", amount: 145000, type: "expense" },
  { id: "t19", date: "2026-11-18", desc: "Servis motor bulanan", category: "Transportasi", amount: 310000, type: "expense" },
  { id: "t20", date: "2026-11-19", desc: "Dokter gigi — Maya", category: "Kesehatan", amount: 350000, type: "expense" },
  { id: "t21", date: "2026-11-20", desc: "Deterjen, sabun & pembersih", category: "Rumah Tangga", amount: 185000, type: "expense" },
  { id: "t22", date: "2026-11-21", desc: "Belanja mingguan — Super Indo", category: "Belanja Harian", amount: 745000, type: "expense" },
  { id: "t23", date: "2026-11-22", desc: "Seragam sekolah Sinta", category: "Pakaian", amount: 420000, type: "expense" },
  { id: "t24", date: "2026-11-23", desc: "Makan siang — warung langganan", category: "Makanan & Minuman", amount: 165000, type: "expense" },
  { id: "t25", date: "2026-11-24", desc: "BPJS Kesehatan keluarga", category: "Tagihan & Utilitas", amount: 420000, type: "expense" },
  { id: "t26", date: "2026-11-25", desc: "Kursus piano Dimas", category: "Pendidikan", amount: 550000, type: "expense" },
  { id: "t27", date: "2026-11-25", desc: "Belanja bulanan — stok dapur", category: "Belanja Harian", amount: 625000, type: "expense" },
  { id: "t28", date: "2026-11-26", desc: "Peralatan dapur — wajan & panci", category: "Rumah Tangga", amount: 735000, type: "expense" },
  { id: "t29", date: "2026-11-26", desc: "Kaos & celana anak", category: "Pakaian", amount: 220000, type: "expense" },
  { id: "t30", date: "2026-11-26", desc: "Ojek online pulang kerja", category: "Transportasi", amount: 65000, type: "expense" },
  { id: "t31", date: "2026-11-01", desc: "Gaji Andi Hartono", category: "Pemasukan", amount: 12000000, type: "income" },
  { id: "t32", date: "2026-11-10", desc: "Freelance desain — Maya", category: "Pemasukan", amount: 4500000, type: "income" },
  { id: "t33", date: "2026-11-20", desc: "Toko online — usaha sampingan", category: "Pemasukan", amount: 2000000, type: "income" },
];

export const BILLS = [
  { id: "b1", name: "Listrik PLN (token)", amount: 350000, due: "2026-12-05", repeat: "Bulanan", paid: false },
  { id: "b2", name: "Internet IndiHome", amount: 450000, due: "2026-12-10", repeat: "Bulanan", paid: false },
  { id: "b3", name: "Air PDAM", amount: 185000, due: "2026-12-15", repeat: "Bulanan", paid: false },
  { id: "b4", name: "BPJS Kesehatan keluarga", amount: 420000, due: "2026-12-20", repeat: "Bulanan", paid: false },
  { id: "b5", name: "SPP sekolah Dimas", amount: 1250000, due: "2026-12-05", repeat: "Bulanan", paid: false },
  { id: "b6", name: "Iuran RT 04", amount: 50000, due: "2026-12-01", repeat: "Bulanan", paid: false },
  { id: "b7", name: "Langganan streaming film", amount: 149000, due: "2026-12-12", repeat: "Bulanan", paid: false },
  { id: "b8", name: "Cicilan motor — angsuran ke-14", amount: 1150000, due: "2026-11-28", repeat: "Bulanan", paid: true },
];

export const GOALS = [
  { id: "g1", name: "Dana Darurat", target: 15000000, saved: 9750000, note: "Enam bulan biaya hidup — jaring pengaman keluarga" },
  { id: "g2", name: "Liburan Keluarga ke Yogyakarta", target: 8000000, saved: 4200000, note: "Tiket, hotel & jajan selama 4 hari" },
  { id: "g3", name: "DP Motor Baru", target: 6000000, saved: 2400000, note: "Ganti motor lama yang sering mogok" },
  { id: "g4", name: "Renovasi Dapur", target: 12000000, saved: 3100000, note: "Ganti wastafel, keramik & rak baru" },
];

export const MONTHLY_HISTORY = [
  { month: "Jun 26", income: 17800000, expense: 12900000 },
  { month: "Jul 26", income: 18200000, expense: 13400000 },
  { month: "Agu 26", income: 18500000, expense: 12100000 },
  { month: "Sep 26", income: 18500000, expense: 13800000 },
  { month: "Okt 26", income: 18500000, expense: 12600000 },
  { month: "Nov 26", income: 18500000, expense: 11484000 },
];

export const TIPS = [
  "Belanja Harian sudah 96% dari anggaran — sisakan Rp 150.000 sampai akhir bulan.",
  "Pengeluaran November turun Rp 1.116.000 dibanding Oktober. Pertahankan!",
  "Tagihan bulan Desember yang belum dibayar total Rp 2.854.000 — siapkan dari sisa bulan ini.",
  "Dana Darurat tinggal Rp 5.250.000 lagi menuju target. Tambah Rp 750.000 tiap bulan dan tercapai Juni 2027.",
];
