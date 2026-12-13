# TUNTAS (prototipe)

Tata Kelola Sisa Pangan Terukur dan Sirkular, aplikasi web statis untuk dapur SPPG. Mode demo, tanpa backend.

## Dua jenis build
- `npm run build` menghasilkan `dist/` (multi-berkas, untuk GitHub Pages; dipakai workflow).
- `npm run build:single` menghasilkan `dist-single/index.html`, satu file yang bisa diklik dua kali.

## Menjalankan
```
npm install
npm run dev      # pengembangan
npm test         # tes Vitest
npm run build    # build produksi ke dist/
```

## Deploy ke GitHub Pages
1. Push ke repo GitHub, cabang `main`.
2. Settings > Pages > Source: **GitHub Actions**.
3. Workflow `.github/workflows/deploy.yml` otomatis build dengan base `/<nama-repo>/`.
Build berupa satu file `dist/index.html` (JS, CSS, font tertanam, base relatif) sehingga juga bisa dibuka langsung dari penyimpanan lokal dengan klik dua kali.

## Status tahap
- [x] 1. Kerangka, token desain, layout, pemilih peran, deploy
- [x] 2. Skema DB + seed + kalkulasi + tes
- [x] 3. Input harian (offline + foto)
- [x] 4. Beranda dan Rapor Menu
- [x] 5. Laporan PDF/CSV
- [x] 6. Jemput dan rekonsiliasi
- [x] 7. Dashboard Daerah
- [x] 8. Dampak, simulator, mitra, pengaturan, poles

## Asumsi tahap 1
Nama repo bebas (base relatif), belum ada logo (logo sementara), peta Leaflet ditunda ke P1, PWA dan font offline-first ditambah di tahap 3. Kategori sisa mengikuti daftar default dan bisa diubah di Pengaturan.

## Catatan model data
Catatan sisa per kategori disimpan di dalam record `harian` (bukan tabel `sisa` terpisah) agar lebih sederhana. Flag `sumber` (demo/riil) memisahkan data simulasi dari data lapangan.

## Fitur profesional tambahan
- Skor kepatuhan komposit 0-100 (kelengkapan 40%, pengendalian sisa 30%, kepuasan 15%, rekonsiliasi 15%; komponen tanpa data dinormalisasi ulang). Rumus ada di `src/lib/calc/skor.ts` dan sudah dites.
- Pencarian global (Ctrl/Cmd+K) untuk halaman, menu, dan aksi.
- Target maksimal persen sisa (asumsi, bisa diubah) dan grafik tren di Rapor menu.
- Notifikasi toast, konfirmasi inline, kop dan nomor halaman pada PDF.

## Batasan prototipe saat ini
- Peta Leaflet memakai tile OpenStreetMap sehingga butuh internet; titik SPPG simulasi.
- Notifikasi pengingat hanya muncul saat aplikasi terbuka (belum ada server push).
- PWA (pasang ke layar utama, offline) aktif saat dibuka lewat http(s) seperti GitHub Pages. Saat `index.html` dibuka langsung dari file lokal, service worker tidak berlaku, tetapi aplikasi tetap jalan karena semuanya sudah tertanam.
- Koreksi entri final tersimpan di tabel `koreksi` (nilai lama, nilai baru, alasan, waktu); tampil di menu Riwayat dan koreksi.
- Lighthouse mobile (halaman masuk, build `dist/`): Performance 100, Accessibility 100, Best Practices 100, SEO 100. Audit axe WCAG A/AA dijalankan pada semua halaman. Uji manual di ponsel nyata tetap perlu dilakukan.
