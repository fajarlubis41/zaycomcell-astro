---
title: "Cara Membuat Bootable Windows 10 dengan Rufus, Lengkap untuk Pemula"
seoTitle: "Cara Membuat Bootable Windows 10 dengan Rufus (GPT/UEFI & MBR) | Zaycomcell"
description: "Panduan praktis membuat flashdisk bootable Windows 10 menggunakan Rufus, lengkap dengan cara cek mode UEFI/BIOS (GPT atau MBR), daftar tombol Boot Menu, dan solusi kendala umum."
pubDate: 2026-11-07
updatedDate: 2026-12-21
category: "Komputer"
tags: ["bootable windows 10", "rufus", "install ulang", "usb flashdisk"]
image: "/assets/bootable-windows-10-rufus.webp"
imageAlt: "Panduan membuat flashdisk bootable Windows 10 menggunakan aplikasi Rufus"
draft: false
---

Mau instal ulang Windows 10 sendiri lewat flashdisk? Langkah pertamanya bukan langsung masuk ke BIOS, melainkan menyiapkan flashdisk tersebut menjadi media instalasi (**USB bootable**) terlebih dahulu. Di artikel ini kita bahas alurnya pakai **Rufus**—mulai dari menyiapkan file ISO, memilih skema partisi yang tepat agar bisa *booting*, sampai mengatasi kendala yang paling sering muncul di meja servis.

## Persiapan Sebelum Membuat Bootable

Pastikan empat hal ini sudah siap di meja kerja:

- **Flashdisk minimal 8 GB** (16 GB lebih lega). Pilih flashdisk yang kondisinya sehat dan tidak sering putus-nyambung di port USB.
- **File ISO Windows 10** yang sudah selesai diunduh utuh. Kalau belum punya, ikuti dulu panduan [download ISO Windows 10 resmi dari Microsoft](/blog/download-windows-10-resmi/).
- **Aplikasi Rufus** dari situs resmi: [Unduh Rufus di rufus.ie ↗](https://rufus.ie/id/). Pilih versi Windows x64 untuk kebanyakan PC/laptop Intel maupun AMD modern. Rufus bersifat *portable*, jadi bisa langsung dijalankan tanpa perlu instalasi.
- **Laptop atau PC Windows** untuk menjalankan Rufus.

> **Penting:** Membuat bootable akan **memformat dan menghapus seluruh isi flashdisk**. Pindahkan dulu semua file penting sebelum lanjut.

## Cara Cek Target Komputer: GPT (UEFI) atau MBR (Legacy)?

Kesalahan paling sering pemula adalah asal pilih **GPT** atau **MBR**, akhirnya flashdisk tidak terbaca saat komputer dinyalakan. Sebelum membuat bootable di Rufus, cek dulu mode boot komputer tujuan:

1. Jika komputer masih bisa masuk Windows, tekan **`Win + R`**, ketik **`msinfo32`**, lalu tekan **Enter**.
2. Cari baris **BIOS Mode** pada halaman *System Summary*:
   - Jika tertulis **UEFI**, pilih **GPT** di Rufus.
   - Jika tertulis **Legacy**, pilih **MBR** di Rufus.
3. Jika komputer tujuan sudah tidak bisa masuk Windows, periksa langsung di halaman pengaturan BIOS/UEFI untuk melihat apakah mode boot-nya aktif di UEFI atau Legacy/CSM.

## Langkah Membuat Bootable Windows 10 di Rufus

1. **Colokkan flashdisk, lalu buka Rufus.** Pastikan nama dan kapasitas pada kolom **Device** benar-benar flashdisk yang ingin diformat—hati-hati bila ada flashdisk atau harddisk eksternal lain yang sedang terhubung.
2. **Pilih file ISO Windows 10.** Pada bagian **Boot selection**, biarkan di **Disk or ISO image**, lalu klik **SELECT** dan arahkan ke file `.iso` Windows 10 yang sudah diunduh (bukan file ZIP atau installer aplikasi).
3. **Atur `Partition scheme` dan `Target system`.** Sesuaikan dengan hasil pengecekan sebelumnya:
   - **GPT** → *Target system* otomatis **UEFI (non CSM)** untuk laptop/PC modern.
   - **MBR** → *Target system* otomatis **BIOS or UEFI** untuk perangkat lawas bermode Legacy BIOS.
4. **Cek label dan mulai proses.** Biarkan pengaturan file system sesuai rekomendasi otomatis Rufus (umumnya Rufus otomatis menyesuaikan bila ukuran file instalasi melebihi batas FAT32), lalu klik **START**.
5. **Periksa dialog tambahan Rufus.** Pada versi Rufus terbaru, kadang muncul jendela *Windows User Experience* yang menawarkan opsi tambahan (seperti membuat akun lokal atau melewati pemeriksaan tertentu). Jika kamu hanya butuh media instalasi standar, biarkan pengaturan default lalu lanjutkan.
6. **Konfirmasi penghapusan data dan tunggu selesai.** Pastikan lagi drive yang dipilih sudah benar saat muncul peringatan format. Tunggu hingga progress bar penuh dan muncul status **READY** berwarna hijau.
7. **Tutup Rufus dan *Eject* flashdisk** melalui Windows agar penulisan data tidak rusak.

## Cara Boot dari Flashdisk dan Tombol Boot Menu Umum

Colokkan flashdisk ke komputer tujuan dalam kondisi mati, nyalakan kembali, lalu tekan tombol **Boot Menu** berulang kali begitu logo merek muncul:

| Merek Laptop / Motherboard | Tombol Boot Menu yang Umum Dipakai |
| :--- | :--- |
| **ASUS** | `Esc` atau `F8` |
| **Acer** | `F12` *(aktifkan F12 Boot Menu di BIOS jika belum muncul)* |
| **Lenovo** | `F12` / `Fn + F12` atau tombol kecil *Novo* |
| **HP** | `F9` atau `Esc` lalu pilih menu Boot Device |
| **Dell** | `F12` |

*(Tombol bisa sedikit berbeda tergantung seri dan tahun perangkat.)*

Setelah daftar boot muncul, pilih nama flashdisk yang sesuai—jika memakai mode UEFI, biasanya ada awalan **`UEFI:`** sebelum nama flashdisk. Sebelum menghapus atau memformat partisi disk saat instalasi Windows, pastikan lagi data penting sudah dicadangkan.

## Masalah yang Sering Terjadi di Lapangan

### Flashdisk tidak terbaca di Rufus
Coba pindah ke port USB lain (untuk PC rakitan, utamakan port USB di belakang langsung ke motherboard), atau cek di **Disk Management** apakah flashdisk terdeteksi normal di Windows.

### Flashdisk sudah `READY`, tapi tidak mau boot
Tiga penyebab paling umum: skema partisi tidak cocok (UEFI tapi dibuat MBR, atau sebaliknya), pengaturan **Secure Boot** pada perangkat tertentu menolak media tertentu, atau file ISO yang diunduh ternyata korup/tidak lengkap.

### Proses penulisan gagal di tengah jalan
Biasanya disebabkan flashdisk mulai bermasalah (*bad block*) atau koneksi port USB longgar. Coba ulangi dengan flashdisk lain yang lebih stabil atau cek ulang file ISO-nya.

## Catatan Tentang Dukungan Windows 10

Dukungan umum Windows 10 Home dan Pro telah berakhir pada **14 Oktober 2025**. Perangkat memang masih bisa menjalankan Windows 10, tetapi tidak lagi menerima pembaruan keamanan gratis reguler. Bila perangkatmu mendukung Windows 11, pertimbangkan menggunakan sistem operasi yang masih mendapat pembaruan penuh, atau pelajari opsi *Extended Security Updates* (ESU) di [panduan resmi Microsoft ↗](https://support.microsoft.com/id-ID/windows/deployment/install-upgrade/create-installation-media-for-windows).

## Langkah Berikutnya Setelah Install Ulang

Kalau flashdisk bootable sudah siap, kamu tinggal melanjutkan proses instalasi dengan aman. Setelah Windows selesai terpasang dan masuk desktop, lanjutkan ke panduan [cara mencari dan install driver laptop setelah install ulang](/blog/cara-download-driver-laptop/) supaya Wi-Fi, audio, dan resolusi layar kembali normal.

- **Belum punya file ISO?** Baca dulu: [Cara Download ISO Windows 10 Resmi dari Microsoft](/blog/download-windows-10-resmi/)
- **Tutorial lainnya:** Jelajahi [Blog Zaycomcell](/blog/)