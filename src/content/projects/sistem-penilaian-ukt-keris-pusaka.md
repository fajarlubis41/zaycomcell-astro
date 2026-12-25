---
title: "Sistem Penilaian UKT Keris Pusaka Institute"
code: "01"
order: 1
description: "Aplikasi web penilaian Ujian Kenaikan Tingkat (UKT) pencak silat dengan 6 pos uji, 14 aspek penilaian, scan QR peserta, cetak kartu ujian, impor/ekspor Excel, dan sertifikat resmi 1 halaman."
summary: "Platform digital penilaian Ujian Kenaikan Tingkat (UKT) di subdomain ukt.kerispusakainstitute.com untuk mempermudah kerja panitia dan penguji—mulai dari pendataan peserta per unit & tingkat, pembagian 6 pos penilaian, progres item per pos, rekap peringkat otomatis, hingga dukungan impor/ekspor Excel dan pencetakan kartu ujian."
category: "Aplikasi Web & Penilaian"
tech:
  - "Cloudflare"
  - "QR Code Scanner"
  - "Impor & Ekspor Excel"
  - "Cetak Kartu & Sertifikat"
  - "Autentikasi Panitia"
appType: "Aplikasi Penilaian UKT Berbasis Web"
purpose: "Digitalisasi proses penilaian Ujian Kenaikan Tingkat (UKT) agar rekap nilai penguji lebih cepat, akurat, minim kertas, dan siap dicetak menjadi kartu ujian serta sertifikat."
accent: "cyan"
previewImage: "/assets/ukt-keris-pusaka.webp"
imageAlt: "Dashboard Sistem Penilaian UKT Keris Pusaka dengan tab 6 pos ujian, filter tingkat dan unit latihan, tombol scan QR peserta, cetak kartu ujian, serta impor/ekspor Excel"
availability:
  badge: "Live Production"
  desc: "Aktif di subdomain ukt.kerispusakainstitute.com dengan akses login khusus panitia dan penguji."
demoUrl: "https://ukt.kerispusakainstitute.com/"
demoLabel: "Buka Sistem UKT"
contactUrl: "/contact/"
contactLabel: "Konsultasi Sistem"
---

## Gambaran Proyek

**Sistem Penilaian UKT Keris Pusaka Institute** dibangun untuk menggantikan pencatatan nilai ujian berbasis kertas yang rawan tercecer dan lambat direkap saat pelaksanaan Ujian Kenaikan Tingkat (UKT) pencak silat. Seluruh alur kerja—mencakup **14 aspek penilaian** yang dikelompokkan ke dalam **6 pos ujian**, hingga keluaran **sertifikat resmi 1 halaman**—dikelola langsung dari browser melalui subdomain **`ukt.kerispusakainstitute.com`**.

Antarmuka dibuat dengan kontras tinggi (tema gelap dengan aksen kuning dan tombol berwarna tegas) supaya tetap nyaman digunakan penguji di area latihan atau lapangan dengan berbagai kondisi pencahayaan.

## Struktur 6 Pos Penilaian

Penilaian dibagi ke dalam enam tab pos terpisah agar masing-masing penguji bisa fokus pada bidang ujinya:

1. **POS 1: Absensi & Fisik** — mencakup aspek Kedisiplinan dan Kemampuan Fisik (terlihat indikator progres hingga 29 item penilaian pada pos ini).
2. **POS 2: Teknik & Tanding** — mencakup aspek Teknik Dasar, Teknik Kekinian, serta materi teknik lanjutan.
3. **POS 3: Seni, TGR & Tangkas** — mencakup aspek Seni Budaya dan kategori Tunggal, Ganda, Regu (TGR).
4. **POS 4: Bela Diri Praktis** — slot penilaian tambahan untuk pengujian bela diri praktis.
5. **POS 5: Prasetya & AD/ART** — mencakup pengujian Prasetya & Persembahan serta pemahaman organisasi.
6. **POS 6: Budi, Mental & Leader** — mencakup penilaian Budi Pekerti, Mental, dan kepemimpinan pesilat.

## Fitur Utama Panitia & Penguji

- **Mode Input Nilai Penguji & Rekap Peringkat:** pemisahan jelas antara halaman input nilai di setiap pos dengan tab **Rekap & Peringkat** untuk hasil akhir.
- **Filter Cepat & Pencarian Pesilat:** daftar peserta bisa disaring menurut **Tingkat UKT** (seperti *I Dasar-1* dan *II Dasar-2*), **Unit Latihan** (seperti unit sekolah SMP hingga kategori *Umum*), maupun pencarian nama pesilat.
- **Scan QR Peserta & Cetak Kartu Ujian:** memudahkan penguji menemukan data pesilat di meja pos dengan memindai kode QR pada kartu ujian yang dicetak langsung dari sistem.
- **Manajemen Peserta & Excel:** tersedia penambahan peserta satuan (**Tambah Peserta**), **Impor Excel** untuk pendaftaran massal dari data unit, serta **Ekspor Excel** untuk arsip hasil ujian.
- **Pelacakan Progres & Rata-Rata Per Pos:** tabel peserta menampilkan kolom progres item yang sudah dinilai, rata-rata nilai pos, dan tombol aksi **Nilai** agar panitia langsung melihat peserta mana yang belum selesai diuji.
- **Akses Panitia & Terhubung ke Web Utama:** dilengkapi login sesi panitia/penguji serta tautan pintas kembali ke portal utama perguruan.

## Ekosistem Digital Terkait

Sistem UKT ini melengkapi ekosistem digital perguruan bersama [Website Pencak Silat Keris Pusaka Institute](/projects/keris-pusaka-institute/) dan [Sistem Skor Digital Keris Pusaka V2](/projects/skor-digital-keris-pusaka-v2/). Cerita pengembangannya bisa dibaca di artikel [studi kasus membangun Sistem Penilaian UKT Keris Pusaka](/blog/studi-kasus-sistem-penilaian-ukt-keris-pusaka/).