# RumahAnggaran — Anggaran Rumah Tangga Keluarga Hartono

[![make.fun bounty](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![make.fun rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Kkajasd/household-budget-site-20261126/rank.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![make.fun reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Kkajasd/household-budget-site-20261126/reward.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)

RumahAnggaran adalah situs anggaran rumah tangga yang benar-benar bekerja, untuk Keluarga Hartono di Bandung — November 2026. Buka `app/index.html` di peramban apa pun, di desktop maupun di ponsel, tanpa jaringan: semua angka dihitung dari transaksi yang tercatat.

## Yang ada di dalam

- **Dasbor** — pemasukan Rp 18.500.000, pengeluaran Rp 11.484.000, tabungan Rp 2.500.000 dan sisa bulan ini; diagram lingkaran pengeluaran per kategori, grafik enam bulan, transaksi terbaru, dan tujuan tabungan.
- **Transaksi** — 33 transaksi November 2026 dengan cari, filter kategori dan jenis; tambah transaksi baru (total di dasbor ikut berubah) dan hapus transaksi.
- **Anggaran** — 9 kategori dengan batas bulanan, bilah kemajuan, dan status sisa/lewat; batas tiap kategori bisa diubah dan tersimpan.
- **Tagihan & Pengingat** — 8 tagihan rutin dengan jatuh tempo; tandai lunas dan tagihan pindah ke daftar sudah dibayar.
- **Tujuan Tabungan** — Dana Darurat, Liburan Keluarga, DP Motor Baru, dan Renovasi Dapur, masing-masing dengan progres dan tombol tambah tabungan.
- **Laporan** — tingkat tabungan, perbandingan pemasukan vs pengeluaran enam bulan, tabel per kategori, dan pelajaran bulan ini.

Semua data tersimpan di peramban (localStorage) dan bisa dikembalikan ke data awal November 2026 dari tautan di kaki halaman. Tidak ada permintaan jaringan sama sekali.

## Menjalankan

Tidak ada langkah build. Sajikan `app/` dengan server statis apa pun, misal:

```sh
cd app && python3 -m http.server 8080
```

lalu buka http://localhost:8080. `main.ts` (Node 22) menyalin `app/` dan `screenshots/` ke direktori keluaran dan menulis `dossier.json` dengan `buildDossier` dari `vendor/makefun-frontend.ts`:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Lisensi

MIT — lihat `LICENSE`.
