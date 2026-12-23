---
title: "Membangun Website Pencak Silat Keris Pusaka Institute dengan Astro"
seoTitle: "Studi Kasus Website Pencak Silat Keris Pusaka Institute Berbasis Astro | Zaycomcell"
description: "Cerita pengembangan portal resmi Pencak Silat Keris Pusaka Institute (kerispusakainstitute.com) menggunakan Astro, GitHub, dan Cloudflare: profil atlet, rekap medali otomatis, galeri lightbox, hingga optimasi SEO."
pubDate: 2026-12-23
updatedDate: 2026-12-23
category: "Web Development"
tags: ["astro", "studi kasus web", "keris pusaka", "cloudflare"]
image: "/assets/keris-pusaka.webp"
imageAlt: "Screenshot halaman website resmi Pencak Silat Keris Pusaka Institute berbasis Astro"
draft: false
---

Mengelola organisasi bela diri di era sekarang bukan cuma soal jadwal latihan dan persiapan kejuaraan di lapangan. Calon anggota, orang tua, hingga panitia pertandingan juga butuh satu tempat resmi yang bisa dipercaya untuk melihat profil perguruan, daftar unit latihan, dokumentasi kegiatan, dan rekam jejak prestasi atlet.

Dari kebutuhan itu, saya membangun portal resmi **[Pencak Silat Keris Pusaka Institute](https://kerispusakainstitute.com/)** menggunakan **Astro** sebagai kerangka utama, **GitHub** untuk pengelolaan kode dan konten, serta **Cloudflare** untuk kecepatan dan keamanan pengiriman halaman.

![Tampilan antarmuka website resmi Pencak Silat Keris Pusaka Institute](/assets/keris-pusaka.webp)

*Tampilan halaman website resmi Pencak Silat Keris Pusaka Institute yang dirancang ringan dan responsif di berbagai ukuran layar.*

## Masalah yang Ingin Diselesaikan

Sebelumnya, informasi perguruan, foto kejuaraan, dan catatan prestasi atlet mudah tersebar di chat atau unggahan media sosial yang cepat tenggelam. Ada tiga tantangan utama yang ingin diselesaikan lewat website resmi ini:

- **Satu sumber informasi yang rapi:** calon peserta maupun wali murid bisa langsung mengecek lokasi latihan dan mengenal perguruan tanpa harus menggali postingan lama.
- **Data prestasi yang mudah diperbarui:** setiap kali ada hasil kejuaraan baru, profil atlet dan total medali tidak perlu dihitung ulang secara manual di banyak halaman.
- **Ringan dibuka di HP dan ramah mesin pencari:** sebagian besar pengunjung mengakses situs lewat ponsel, jadi waktu muat cepat dan struktur SEO yang rapi menjadi prioritas utama.

## Kenapa Memilih Astro dan Cloudflare?

Untuk situs organisasi yang mayoritas berisi halaman profil, direktori unit, galeri, dan artikel edukasi, arsitektur berbasis **Astro** jauh lebih efisien dibanding sistem dinamis yang berat.

- **Performa statis bawaan:** Astro mengirimkan HTML ringan dengan *JavaScript* seminimal mungkin sehingga halaman cepat tampil di koneksi seluler.
- **Pengelolaan data berbasis Markdown:** profil atlet, rekor kejuaraan, dan artikel disimpan terstruktur sebagai file Markdown. Riwayat perubahan tersimpan rapi di GitHub dan bisa diperbarui tanpa repot mengelola database rumit untuk halaman statis.
- **Distribusi lewat Cloudflare:** domain `kerispusakainstitute.com` (yang terdaftar di DomaiNesia) dihubungkan ke Cloudflare untuk proteksi dasar, pengelolaan DNS, dan pengiriman aset yang cepat, serta dipantau indeksasinya lewat **Google Search Console** dan **Google Business Profile**.

## Fitur Utama yang Ada di Portal

### 1. Profil Atlet dengan Rekap Medali Otomatis

Setiap atlet memiliki catatan terstruktur yang memuat riwayat pertandingan dan capaian medalinya. Melalui komponen Astro dan skrip sisi klien yang ringan, **jumlah total medali dihitung otomatis** dari data catatan tersebut, lengkap dengan fitur **filter dinamis** agar pengunjung mudah menelusuri atlet sesuai kebutuhan.

### 2. Galeri Album Kategori & Lightbox

Foto latihan dan dokumentasi turnamen tidak ditumpuk dalam satu halaman panjang yang berat. Galeri dipecah per album kategori dalam susunan grid responsif, dan setiap foto bisa dibuka penuh lewat tampilan **lightbox** agar nyaman dilihat di layar kecil maupun besar.

### 3. Direktori Unit Latihan & Program Ekstrakurikuler

Website juga merangkum titik latihan agar calon anggota di sekitar Medan dan Deli Serdang lebih mudah menemukan unit terdekat—mulai dari **Padepokan Pusat Medan**, cabang **Bantan**, **Sidorejo Hilir**, **Training Center GOR Dispora Pancing**, hingga unit ekstrakurikuler sekolah seperti **SMP Negeri 5 Percut Sei Tuan**, **SMP Negeri 6 Medan**, **SMP Negeri 23 Medan**, dan **SMP Negeri 28 Medan**.

### 4. Artikel Edukasi SEO & Kolom Komentar

Untuk menjawab pertanyaan umum orang tua dan pemula seputar pencak silat, situs dilengkapi bagian artikel yang menerapkan **schema markup**, struktur heading yang jelas, dan tautan internal antarhalaman. Diskusi pembaca di bagian artikel didukung lewat integrasi **`commentbox.io`** tanpa membebani performa halaman utama.

## Pelajaran Penting dari Pengembangan

Proyek ini kembali menegaskan satu hal: website organisasi yang bagus tidak harus memakai teknologi paling rumit. Memisahkan konten terstruktur di Markdown, merapikan desain mobile sejak awal, dan memantau performa indeks lewat Search Console jauh lebih terasa dampaknya bagi pengunjung nyata.

Di sisi ekosistem perguruan, portal utama ini juga saling melengkapi dengan proyek pengembangan [Aplikasi Skor Digital Pencak Silat](/projects/skor-pencak-silat/) serta pendekatan arsitektur statis serupa pada [website Masjid Jamik Al Muharram](/projects/masjid-jamik-al-muharram/).

## Lihat Proyeknya

- **Website live:** [kerispusakainstitute.com](https://kerispusakainstitute.com/)
- **Halaman detail proyek:** [Website Pencak Silat Keris Pusaka Institute di Zaycomcell](/projects/keris-pusaka-institute/)
- **Artikel & proyek lain:** kunjungi [Blog Zaycomcell](/blog/) atau hubungi lewat [halaman Kontak](/contact/) jika ingin berdiskusi seputar pembuatan website organisasi atau sekolah berbasis Astro.