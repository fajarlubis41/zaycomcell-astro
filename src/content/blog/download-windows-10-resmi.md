---
title: "Cara Download ISO Windows 10 Resmi dari Microsoft"
seoTitle: "Cara Download ISO Windows 10 Resmi dari Microsoft di Chrome | Zaycomcell"
description: "Panduan aman mengunduh file ISO Windows 10 langsung dari server resmi Microsoft memakai fitur User-Agent di Chrome DevTools, lengkap dengan tips verifikasi SHA-256 dan langkah selanjutnya."
pubDate: 2026-11-14
updatedDate: 2026-12-21
category: "Komputer"
tags: ["download iso", "windows 10", "media creation tool", "install ulang"]
image: "/blog/download-windows-10-resmi/Panduan%20Download%20ISO%20Windows%2010%20Resmi.webp"
imageAlt: "Panduan mengunduh file ISO Windows 10 langsung dari situs resmi Microsoft"
draft: false
---

Butuh file **ISO Windows 10** murni untuk membuat flashdisk bootable di Rufus atau dipasang di mesin virtual? Saat dibuka dari browser Windows, halaman resmi Microsoft biasanya hanya menampilkan tombol *Media Creation Tool*. Padahal, dengan sedikit trik pengaturan **User-Agent** bawaan Google Chrome, kamu bisa langsung memunculkan opsi unduhan ISO langsung dari server Microsoft—tanpa perlu repot cari link di situs pihak ketiga yang rawan disisipi modifikasi.

> **Catatan sebelum mulai:** Microsoft bisa mengubah tampilan atau cara deteksi browser di situsnya sewaktu-waktu. Jika metode ini suatu saat tidak memunculkan tautan ISO, tetap gunakan *Media Creation Tool* resmi Microsoft daripada mengunduh ISO dari sumber yang tidak jelas.

## 1. Buka Halaman Unduhan Resmi Microsoft

Buka alamat resmi Microsoft berikut menggunakan Google Chrome:

[Buka halaman ISO Windows 10 Microsoft ↗](https://www.microsoft.com/software-download/windows10ISO)

Jika pilihan **Select edition** sudah langsung tampil, kamu bisa lompat ke langkah 6. Namun, kalau yang muncul hanya tombol *Media Creation Tool*, ikuti trik berikut.

![Halaman ISO Resmi Microsoft](/blog/download-windows-10-resmi/Halaman%20ISO%20Resmi%20Microsoft.webp)

## 2. Buka Developer Tools di Chrome

Tidak perlu khawatir, kita tidak akan mengubah kode apa pun. Tekan tombol **`F12`** di keyboard untuk membuka panel *Developer Tools* di sisi kanan atau bawah layar. Jika tombol `F12` di laptopmu terkunci tombol fungsi, klik ikon titik tiga di pojok kanan atas Chrome → **More tools** → **Developer tools**.

## 3. Masuk ke Menu Network Conditions

Di dalam panel Developer Tools, klik **ikon titik tiga** milik panel kecil tersebut (bukan titik tiga utama Chrome), arahkan ke **More tools**, lalu pilih **Network conditions**. Panel pengaturan baru biasanya muncul di bagian bawah DevTools—cari bagian **User agent**.

## 4. Ubah User-Agent ke Firefox — Mac

Hilangkan centang pada opsi **Use browser default**, lalu pada menu dropdown di bawahnya pilih **Firefox — Mac** seperti contoh gambar di bawah.

Trik ini hanya membuat Chrome memperkenalkan diri sebagai browser non-Windows saat meminta halaman ke server Microsoft, sehingga server menampilkan tautan unduhan ISO langsung. Sistem operasi di komputermu tetap Windows seperti biasa.

![Pengaturan User-Agent Firefox Mac di Chrome](/blog/download-windows-10-resmi/Pengaturan%20User-Agent%20Firefox%20Mac%20di%20Chrome.webp)

> **Tips:** Biarkan panel Developer Tools tetap terbuka sampai proses memilih edisi dan klik unduhan selesai agar identitas *User-Agent* tidak kembali ke default.

## 5. Muat Ulang Halaman

Kembali ke tab halaman unduhan Microsoft (dengan panel DevTools masih terbuka), lalu tekan **`Ctrl + R`** untuk memuat ulang halaman. Kalau berhasil, sekarang akan tampil pilihan **Select edition**.

## 6. Pilih Edisi, Bahasa, dan Arsitektur

1. Pada bagian **Select edition**, pilih **Windows 10 (multi-edition ISO)**, lalu klik **Confirm**.
2. Pilih bahasa Windows yang kamu butuhkan (umumnya *English* atau *English International* agar mudah mengikuti panduan error), lalu klik **Confirm**.
3. Pilih versi **64-bit Download** untuk kebanyakan laptop/PC modern. Untuk memastikan tipe sistem perangkatmu, cek lewat **Settings → System → About** pada baris **System type**.

## 7. Unduh dan Pastikan File ISO Tidak Korup

Simpan file ISO di drive yang ruang kosongnya masih lega (ukurannya beberapa gigabyte). Gunakan koneksi internet yang stabil dan jangan mematikan komputer sampai unduhan selesai penuh.

Kalau kamu ingin memastikan file ISO tidak terpotong atau rusak selama unduhan, cek nilai hash **SHA-256** lewat PowerShell lalu cocokkan dengan informasi resmi bila tersedia:

```powershell
Get-FileHash "C:\Lokasi\File\Win10.iso" -Algorithm SHA256