---
title: "Sistem Skor Digital Keris Pusaka V2"
code: "02"
order: 2
description: "Aplikasi penilaian pertandingan pencak silat berbasis web dengan dukungan Gelanggang A–J, kategori Tanding (Peraturan MUNAS IPSI 2025), TGR, bagan otomatis, dan overlay OBS."
summary: "Pengembangan versi kedua sistem skor digital pencak silat dengan arsitektur multi-tenant berbasis Astro dan Cloudflare D1. Mencakup registrasi & undian atlet, bagan jadwal tanding, papan skor admin/wasit, layar proyektor GOR, panel juri J1–J5, serta tautan overlay OBS untuk siaran langsung."
category: "Aplikasi Web & Turnamen"
tech:
  - "Astro"
  - "Cloudflare"
  - "Cloudflare D1"
  - "GitHub"
  - "OBS Overlay"
appType: "Aplikasi Skor Real-time & Multi-Tenant"
purpose: "Digitalisasi manajemen kejuaraan pencak silat multi-gelanggang, efisiensi kerja panitia dan juri, serta dukungan tampilan proyektor dan live streaming."
accent: "amber"
previewImage: "/assets/skor-digital-v2.webp"
imageAlt: "Dashboard utama Sistem Skor Digital Keris Pusaka V2 dengan pilihan Gelanggang A hingga J, modul bagan tanding, panel juri J1–J5, dan tombol overlay OBS"
availability:
  badge: "Live Production"
  desc: "Berjalan aktif di subdomain skor.kerispusakainstitute.com dengan dukungan banyak gelanggang dan panel pelanggan."
demoUrl: "https://skor.kerispusakainstitute.com/"
demoLabel: "Buka Aplikasi"
contactUrl: "/contact/"
contactLabel: "Konsultasi Sistem Skor"
---

## Gambaran Proyek

**Sistem Skor Digital Keris Pusaka V2** adalah lompatan besar dari versi skor sebelumnya menuju platform manajemen pertandingan pencak silat yang lebih lengkap untuk kebutuhan kejuaraan di lapangan. Aplikasi ini dirancang mendukung **kategori Tanding mengacu Peraturan MUNAS IPSI 2025** sekaligus menyediakan modul **Papan Skor TGR** (Tunggal, Ganda, Regu).

Dengan dukungan **multi-tenant** dan penyimpanan data SQL di **Cloudflare D1**, sistem dapat dipakai lintas penyelenggara melalui **Panel Pelanggan** serta mampu mengelola hingga **10 gelanggang sekaligus (Gelanggang A sampai J)** dari satu antarmuka terpusat.

## Modul & Fitur Utama

- **Pemilih Gelanggang A–J & Panel Pelanggan:** panitia bisa berpindah gelanggang aktif dengan cepat, mengelola akses penyelenggara, dan memisahkan data antar kejuaraan.
- **Registrasi & Undian Atlet:** memudahkan pencatatan peserta hingga pengundian sebelum pertandingan dimulai.
- **Bagan & Jadwal Tanding:** menyusun alur bagan serta urutan partai agar operator meja dan kontingen mudah memantau jadwal.
- **Setup Pertandingan:** pengaturan nama atlet, kelas, perangkat juri, dan penempatan gelanggang sebelum partai dibuka.
- **Buka Papan Skor (Admin & Wasit):** kontrol utama pertandingan lengkap dengan panel wasit dan *timer*.
- **Layar Proyektor:** tampilan papan skor bersih tanpa tombol kontrol, khusus ditampilkan ke penonton di area GOR.
- **Masuk Juri (J1–J5):** tautan masuk terpisah untuk lima juri agar bisa bertugas menggunakan perangkat masing-masing (ponsel/tablet).
- **Salin Link Overlay / OBS:** menyediakan URL khusus untuk diintegrasikan ke OBS Studio saat *live streaming* pertandingan ke platform seperti YouTube atau TikTok.
- **Papan Skor TGR:** antarmuka khusus untuk mendukung penilaian kategori seni selain kategori Tanding.

## Pendekatan Teknis

- **Astro & Cloudflare:** menghasilkan antarmuka web yang ringan, responsif di ponsel juri maupun layar desktop operator, serta mudah diakses dari jaringan internet lokasi kejuaraan.
- **Cloudflare D1:** database SQL terstruktur untuk menyimpan data turnamen, gelanggang, dan kebutuhan multi-tenant dengan rapi.
- **Pemisahan Peran Tampilan:** halaman kontrol admin, layar proyektor penonton, overlay siaran, dan input juri dipisahkan agar minim risiko salah klik saat pertandingan berlangsung.

Baca cerita pengembangan lengkapnya di artikel [studi kasus membangun Sistem Skor Digital Pencak Silat V2](/blog/studi-kasus-sistem-skor-digital-v2/). Lihat juga [Website Pencak Silat Keris Pusaka Institute](/projects/keris-pusaka-institute/) dan fondasi sebelumnya di [Aplikasi Skor Digital Pencak Silat](/projects/skor-pencak-silat/).