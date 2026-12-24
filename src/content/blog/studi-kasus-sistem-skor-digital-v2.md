---
title: "Membangun Sistem Skor Digital Pencak Silat V2: Multi-Gelanggang hingga Overlay OBS"
seoTitle: "Studi Kasus Sistem Skor Digital Pencak Silat V2 (Astro & Cloudflare D1) | Zaycomcell"
description: "Cerita pengembangan Sistem Skor Digital Keris Pusaka V2 menggunakan Astro dan Cloudflare D1: dukungan Peraturan MUNAS IPSI 2025, Gelanggang A–J, bagan tanding, panel juri J1–J5, layar proyektor, hingga overlay OBS."
pubDate: 2026-12-24
updatedDate: 2026-12-24
category: "Web Development"
tags: ["skor digital", "pencak silat", "astro", "cloudflare d1"]
image: "/assets/skor-digital-v2.webp"
imageAlt: "Tampilan dashboard Sistem Skor Digital Keris Pusaka V2 untuk kategori Tanding dan TGR dengan pilihan Gelanggang A hingga J"
draft: false
---

Di lapangan, tantangan kejuaraan pencak silat bukan cuma menghitung poin masuk dan keluar di satu layar. Panitia juga harus mengurus registrasi atlet, pengundian bagan, jadwal partai yang padat di banyak gelanggang, perangkat juri yang berbeda-beda, layar penonton di GOR, sampai kebutuhan *live streaming* untuk wali murid yang tidak bisa hadir langsung.

Berangkat dari kebutuhan nyata itu, saya mengembangkan **Sistem Skor Digital Keris Pusaka V2** di subdomain **`skor.kerispusakainstitute.com`**—melengkapi ekosistem [portal resmi Keris Pusaka Institute](/projects/keris-pusaka-institute/) sekaligus meneruskan pengembangan dari [aplikasi skor pencak silat versi sebelumnya](/projects/skor-pencak-silat/).

![Dashboard utama Sistem Skor Digital Keris Pusaka V2](/assets/skor-digital-v2.webp)

*Tampilan dashboard utama Sistem Skor Digital Keris Pusaka V2 dengan pilihan Gelanggang A–J, tombol overlay OBS, modul bagan & jadwal, hingga pintu masuk khusus 5 juri.*

## Apa yang Berbeda di Versi 2?

Jika sebelumnya fokus utama aplikasi ada pada tampilan dan pencatatan skor dasar, pada versi 2 alurnya diperluas menjadi satu ekosistem turnamen yang saling terhubung:

- **Mengacu Peraturan MUNAS IPSI 2025 (Kategori Tanding):** alur penilaian kategori tanding disesuaikan untuk kebutuhan pertandingan masa kini, berdampingan dengan modul **Papan Skor TGR** untuk kategori seni.
- **Skala Multi-Gelanggang (A sampai J):** dari bilah navigasi atas, operator cukup memilih gelanggang aktif mulai dari **A, B, C hingga J** tanpa perlu membuka aplikasi terpisah.
- **Siap Dipakai Multi-Tenant (Panel Pelanggan):** dirancang tidak hanya untuk satu event internal, tetapi bisa memisahkan data kejuaraan antar penyelenggara lewat database **Cloudflare D1**.

## Alur Operasional dari Meja Registrasi sampai Siaran Langsung

Supaya panitia dan juri tidak bingung saat hari pertandingan, seluruh fitur di dashboard dibagi mengikuti alur kerja nyata di GOR:

### 1. Persiapan Data: Registrasi, Undian & Bagan

Sebelum partai pertama dimulai, panitia memakai modul **Registrasi & Undian Atlet** lalu melanjutkannya ke **Bagan & Jadwal Tanding**. Untuk setiap partai, operator cukup membuka **Setup Pertandingan** untuk mengatur nama atlet, kelas, penugasan juri, dan gelanggang yang dipakai.

### 2. Pemisahan Peran Saat Pertandingan Berlangsung

Kesalahan paling sering di turnamen adalah operator, juri, dan layar penonton memakai tampilan yang sama. Di versi 2, tampilannya dipecah menjadi tiga jalur terpisah:

- **Buka Papan Skor (Admin & Wasit):** layar kontrol penuh untuk operator meja lengkap dengan panel wasit dan *timer*.
- **Layar Proyektor:** tampilan skor bersih yang langsung nyaman dilihat penonton dari tribun GOR tanpa gangguan menu administrasi.
- **Masuk Juri (J1–J5):** lima tombol akses cepat yang memungkinkan masing-masing juri membuka antarmuka penilaiannya sendiri langsung dari browser ponsel atau tablet.

### 3. Tombol Salin Link Overlay / OBS

Banyak perguruan dan panitia sekarang menayangkan pertandingan secara langsung di YouTube atau TikTok. Dengan tombol **Salin Link Overlay / OBS** langsung di bilah atas dashboard, operator tidak perlu mengetik ulang alamat URL—cukup salin lalu tempel sebagai *Browser Source* di OBS Studio agar papan skor tampil rapi di atas video siaran.

## Pilihan Teknologi: Astro + Cloudflare D1

Untuk aplikasi pertandingan yang harus tetap ringan di ponsel juri dengan koneksi internet GOR yang kadang naik-turun, arsitektur berbasis **Astro** dan **Cloudflare** menjadi fondasi utama:

- **Antarmuka ringan & kontras tinggi:** tema gelap dengan aksen warna tegas membantu tombol navigasi tetap mudah terbaca oleh operator maupun juri di pencahayaan GOR yang bervariasi.
- **Database terstruktur Cloudflare D1:** menangani penyimpanan data pertandingan, gelanggang, dan isolasi antar penyelenggara (*multi-tenant*) dengan rapi.
- **Berjalan langsung di browser:** juri dan operator tidak wajib memasang aplikasi tambahan—cukup buka alamat aplikasi dari perangkat yang sudah tersedia.

## Evaluasi & Catatan Pengembangan

Membangun aplikasi skor untuk event nyata mengajarkan bahwa fitur teknis baru terasa bernilai kalau **alur kerjanya sederhana saat panitia sedang sibuk**. Memecah pintu masuk menjadi kartu-kartu besar (*Setup Pertandingan*, *Buka Papan Skor*, *Layar Proyektor*, dan *J1–J5*) membuat siapa pun di meja pertandingan bisa langsung paham tombol mana yang harus dibuka tanpa perlu buku panduan panjang.

Proyek ini melengkapi ekosistem digital yang saya bangun untuk organisasi bela diri—mulai dari [studi kasus website Keris Pusaka Institute](/blog/studi-kasus-website-keris-pusaka-astro/) hingga halaman detail [Sistem Skor Digital Keris Pusaka V2](/projects/skor-digital-keris-pusaka-v2/).

## Tertarik Melihat atau Berdiskusi?

- **Halaman detail proyek:** [Sistem Skor Digital Keris Pusaka V2](/projects/skor-digital-keris-pusaka-v2/)
- **Aplikasi live:** [skor.kerispusakainstitute.com](https://skor.kerispusakainstitute.com/)
- **Diskusi & pengembangan web:** kunjungi [halaman Kontak Zaycomcell](/contact/) atau jelajahi tulisan teknis lainnya di [Blog Zaycomcell](/blog/).