---
title: "Membangun Sistem Penilaian UKT Keris Pusaka: Dari 6 Pos Uji hingga Cetak Kartu & Sertifikat"
seoTitle: "Studi Kasus Sistem Penilaian UKT Pencak Silat Berbasis Web | Zaycomcell"
description: "Cerita pengembangan aplikasi penilaian Ujian Kenaikan Tingkat (UKT) di ukt.kerispusakainstitute.com: 6 pos ujian, 14 aspek penilaian, scan QR peserta, impor/ekspor Excel, hingga rekap peringkat."
pubDate: 2026-12-25
updatedDate: 2026-12-25
category: "Web Development"
tags: ["sistem ukt", "pencak silat", "qr code", "aplikasi web"]
image: "/assets/ukt-keris-pusaka.webp"
imageAlt: "Tampilan dashboard Sistem Penilaian UKT Keris Pusaka dengan tab 6 pos ujian, tombol Scan QR Peserta, dan Cetak Kartu Ujian"
draft: false
---

Setiap kali Ujian Kenaikan Tingkat (UKT) pencak silat digelar, masalah klasik panitia hampir selalu sama: tumpukan lembar penilaian kertas dari banyak pos, tulisan angka yang kadang sulit dibaca saat rekap, serta antrean panjang waktu menjumlah nilai akhir untuk pembagian sabuk dan sertifikat.

Untuk memotong pekerjaan berulang itu, saya mengembangkan **Sistem Penilaian UKT Keris Pusaka Institute** di subdomain **`ukt.kerispusakainstitute.com`**—melengkapi ekosistem digital perguruan bersama [portal utama Keris Pusaka Institute](/projects/keris-pusaka-institute/) dan [Sistem Skor Digital Keris Pusaka V2](/projects/skor-digital-keris-pusaka-v2/).

![Dashboard Sistem Penilaian UKT Keris Pusaka](/assets/ukt-keris-pusaka.webp)

*Antarmuka Sistem Penilaian UKT Keris Pusaka yang merangkum 14 aspek penilaian ke dalam 6 pos uji, lengkap dengan scan QR peserta, cetak kartu ujian, dan dukungan impor/ekspor Excel.*

## Masalah yang Ingin Diselesaikan di Hari Ujian

Saat peserta datang dari berbagai unit latihan—mulai dari tingkat sekolah SMP hingga kelas umum—dengan tingkatan sabuk yang berbeda-beda, panitia butuh alur kerja yang cepat tanpa mengorbankan ketelitian:

- **Input nilai tersebar di banyak pos:** setiap penguji harus bisa memasukkan nilai di posnya sendiri secara rapi tanpa mengganggu tab atau nilai pos lain.
- **Pencarian peserta yang cepat:** saat pesilat bergantian masuk ke pos fisik atau teknik, mencari nama secara manual dari daftar panjang menyita waktu.
- **Rekap & arsip tanpa salin ulang:** nilai akhir, peringkat, dan data peserta idealnya langsung terkumpul dalam satu tempat dan siap diekspor ke Excel maupun dicetak menjadi sertifikat resmi 1 halaman.

## Membagi 14 Aspek Penilaian ke 6 Pos Uji

Daripada menaruh seluruh kolom nilai dalam satu tabel raksasa yang membingungkan di layar, seluruh **14 aspek penilaian** dikelompokkan mengikuti alur rotasi pos di lapangan:

1. **POS 1: Absensi & Fisik** — fokus pada kedisiplinan dan kemampuan fisik (memantau progres hingga 29 item penilaian pada pos ini).
2. **POS 2: Teknik & Tanding** — menilai teknik dasar, teknik kekinian, dan materi terkait.
3. **POS 3: Seni, TGR & Tangkas** — ruang penilaian seni budaya serta kategori Tunggal, Ganda, Regu (TGR).
4. **POS 4: Bela Diri Praktis** — penilaian tambahan pada penerapan bela diri praktis.
5. **POS 5: Prasetya & AD/ART** — menguji pemahaman prasetya, persembahan, dan materi organisasi.
6. **POS 6: Budi, Mental & Leader** — mengevaluasi budi pekerti, ketangguhan mental, dan jiwa kepemimpinan.

Dengan pembagian tab di bagian atas layar, penguji cukup mengklik pos masing-masing dan langsung melihat kolom **Progres Pos** serta **Rata-Rata Pos** untuk setiap peserta.

## Fitur yang Paling Terasa Membantu Panitia

### 1. Impor & Ekspor Excel + Tambah Peserta Manual

Di bilah atas dashboard tersedia tiga tombol operasional inti: **Tambah Peserta** untuk input satuan atau peserta susulan, **Impor Excel** agar panitia tidak perlu mengetik ulang daftar peserta dari pelatih unit, dan **Ekspor Excel** untuk menyimpan cadangan rekap penilaian setelah ujian selesai.

### 2. Cetak Kartu Ujian & Scan QR Peserta

Salah satu alur yang paling menghemat waktu adalah tombol **Cetak Kartu Ujian** dan **Scan QR Peserta**. Panitia mencetak kartu ujian peserta sebelum kegiatan, lalu di meja pos penguji cukup memindai kode QR pada kartu pesilat untuk langsung membuka form nilai peserta yang bersangkutan—tanpa salah klik nama pesilat yang mirip.

### 3. Filter Tingkat, Filter Unit, dan Rekap Otomatis

Karena satu gelombang UKT bisa menggabungkan beberapa tingkatan (seperti **I Dasar-1** dan **II Dasar-2**) dan beberapa unit latihan sekaligus (seperti unit sekolah **SMP** dan peserta **Umum**), dashboard dilengkapi dropdown filter tingkat, filter unit, serta kolom pencarian cepat. Setelah seluruh pos selesai menilai, panitia tinggal berpindah dari tab **Input Nilai Penguji** ke tab **Rekap & Peringkat** untuk melihat hasil keseluruhan.

### 4. Hak Akses Panitia & Sertifikat 1 Halaman

Sistem diamankan dengan akses masuk khusus panitia/penguji (ditandai menu **Panitia** dan tombol **Keluar**), dilengkapi tombol pintas **Web Utama** untuk kembali ke portal perguruan, serta dirancang mendukung pembuatan **sertifikat resmi 1 halaman** agar proses administrasi pasca-ujian jauh lebih ringkas.

## Pelajaran Penting dari Pengembangan

Berbeda dengan aplikasi pertandingan cepat seperti skor digital, tantangan utama aplikasi **UKT** ada pada **kelengkapan item penilaian dan kelancaran administrasi massal**. Menampilkan indikator sederhana seperti progres `0/29 item` per peserta langsung di tabel utama membuat penguji tidak ada yang terlewat menilai salah satu sub-item—dan membuat panitia langsung tahu mana peserta yang sudah beres semua posnya.

## Lihat Proyek & Ekosistem Terkait

- **Halaman detail proyek:** [Sistem Penilaian UKT Keris Pusaka Institute](/projects/sistem-penilaian-ukt-keris-pusaka/)
- **Aplikasi live:** [ukt.kerispusakainstitute.com](https://ukt.kerispusakainstitute.com/) *(akses dashboard khusus panitia & penguji)*
- **Proyek terkait:** [Website Keris Pusaka Institute](/projects/keris-pusaka-institute/) dan [Sistem Skor Digital Keris Pusaka V2](/projects/skor-digital-keris-pusaka-v2/)
- **Diskusi pembuatan sistem web:** hubungi lewat [halaman Kontak Zaycomcell](/contact/) atau baca studi kasus lainnya di [Blog Zaycomcell](/blog/).