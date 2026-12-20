---
title: "Cara Download ISO Windows 10 Resmi dari Microsoft"
description: "Panduan mengunduh ISO Windows 10 dari Microsoft, memakai pilihan ISO langsung atau metode User-Agent di Chrome, plus tips sebelum membuat USB installer."
pubDate: 2026-11-14
category: "Komputer"
tags:
  - "download iso"
  - "windows 10"
  - "resmi microsoft"
  - "media creation tool"
  - "chrome devtools"
  - "user agent"
  - "firefox mac"
  - "install ulang"
  - "rufus"
image: "/blog/download-windows-10-resmi/Panduan%20Download%20ISO%20Windows%2010%20Resmi.webp"
draft: false
---

Mau instal ulang laptop dan butuh file ISO Windows 10? Kadang halaman Microsoft di Windows lebih menonjolkan Media Creation Tool. Kalau kebutuhanmu hanya menyimpan ISO untuk membuat flashdisk bootable dengan Rufus, ada cara alternatif lewat browser.

File ISO tetap berguna untuk instalasi ulang, membuat media bootable, atau kebutuhan mesin virtual. Pastikan sumber file selalu Microsoft—jangan mengunduh ISO dari situs yang tidak jelas.

> **Sebelum mulai:** tampilan situs Microsoft bisa berubah sewaktu-waktu, jadi trik ini belum tentu berhasil di setiap kondisi. Pastikan kamu tetap mengunduh file dari Microsoft, bukan dari situs yang tidak jelas.

## 1. Meluncur ke TKP (Situs Resmi Microsoft)

Pertama-tama, buka dulu halaman unduhan resmi mereka di Chrome:

[Buka halaman ISO Windows 10 ↗](https://www.microsoft.com/software-download/windows10ISO)

Kalau opsi pilihan edisinya udah langsung muncul, kamu boleh langsung loncat ke langkah pemilihan. Tapi kalau yang keluar malah tombol Media Creation Tool doang, lanjut ke langkah berikutnya, ya!

![Halaman ISO Resmi Microsoft](/blog/download-windows-10-resmi/Halaman%20ISO%20Resmi%20Microsoft.webp)

## 2. Panggil Panel Sakti: Developer Tools

Gak usah panik, kita gak bakal ngoding kok. Cukup tekan tombol `F12` di keyboard kamu.

Nanti bakal muncul panel baru (Developer Tools) di sisi kanan atau bawah layar browser. Kalau tombol F12 di laptopmu gak fungsi, tinggal klik ikon titik tiga di pojok kanan atas Chrome, terus pilih **More tools → Developer tools**. Kalau udah terbuka, klik tab **Network**.

## 3. Cari Menu "Network Conditions"

Di dalam panel DevTools tadi, cari lagi ikon titik tiga (posisinya ada di pojok kanan atas panel kecil itu, ya—bukan di browser utamanya).

Arahkan kursor ke **More tools**, lalu pilih **Network conditions**.

Panel pengaturannya biasanya muncul di bagian paling bawah panel DevTools. Scroll dikit kalau gak kelihatan, terus cari bagian **User agent**.

## 4. Ubah Identitas Browser Jadi Mac

Di bagian **User agent**, hilangkan centang pada tulisan **Use browser default**.

Setelah centangnya hilang, buka daftar pilihan di bawahnya dan pilih **Firefox — Mac**, sama seperti yang terlihat di screenshot.

Sip! Inti triknya ada di sini. Si Chrome bakal pura-pura jadi browser Firefox yang jalan di macOS pas nembak server Microsoft, padahal aslinya kamu tetap pakai Windows biasa.

![Pengaturan User-Agent Firefox Mac di Chrome](/blog/download-windows-10-resmi/Pengaturan%20User-Agent%20Firefox%20Mac%20di%20Chrome.webp)

> **Tips kecil:** Biarkan panel DevTools-nya tetap terbuka selama halaman webnya dimuat ulang supaya pengaturan User-Agent tidak berubah kembali.

## 5. Refresh Halaman dan Lihat Keajaibannya

Sekarang, balik lagi ke tab halaman download Microsoft tadi, lalu tekan `Ctrl + R` (atau klik tombol *reload* di browser). Kalau triknya pas, bagian **Select edition** bakal langsung nongol dengan pilihan seperti **Windows 10 (multi-edition ISO)**.

## 6. Pilih Edisi Windows yang Tersedia

Jika tersedia, pilih **Windows 10 (multi-edition ISO)**, lalu klik **Confirm**. Ikuti instruksi halaman sampai pilihan bahasa dan tautan unduhan ditampilkan.

Kalau pilihan ISO tetap tidak muncul, jangan asal mengambil file dari situs lain. Coba muat ulang atau pastikan pengaturannya sudah benar.

## 7. Tentukan Bahasa dan Arsitektur (32-bit atau 64-bit)

Kalau diminta, pilih bahasa Windows yang kamu inginkan. Berikutnya, Microsoft akan menampilkan tautan unduhan untuk perangkat 64-bit atau 32-bit.

Untuk memeriksa tipe sistem laptopmu, buka **Settings → System → About**, lalu lihat bagian **System type**.

## 8. Unduh dan Simpan File ISO

Klik tautan yang sesuai, lalu simpan file ISO di drive yang ruang kosongnya masih lega. Karena ukurannya mencapai beberapa gigabyte, pastikan koneksi internetmu stabil dan jangan matikan komputer sebelum unduhan selesai, ya!

File ISO ini nantinya bisa dipakai untuk membuat USB installer. Jangan lupa cadangkan isi flashdisk terlebih dahulu karena proses pembuatannya bakal menghapus semua file di dalamnya.

## Kalau Misal Triknya Gak Mempan?

- Pastikan alamat yang dibuka benar-benar domain resmi Microsoft.
- Pastikan opsi *User-Agent* tidak kembali ke pengaturan default.
- Coba muat ulang halaman setelah mengatur ulang User-Agent.
- Jika cara ini sudah tidak berfungsi akibat pembaruan dari Microsoft, terpaksa gunakan Media Creation Tool resmi mereka.

> **Info keamanan:** Dukungan umum Windows 10 Home dan Pro sudah berakhir pada 14 Oktober 2025. Perangkat yang tidak menerima pembaruan keamanan reguler tentu berisiko lebih besar. Pertimbangkan untuk beralih ke Windows 11 jika perangkat mendukungnya, atau periksa opsi Extended Security Updates (ESU) jika memenuhi syarat.
>
> [Halaman resmi Windows 10 ↗](https://www.microsoft.com/software-download/windows10) · [Dukungan Microsoft ↗](https://support.microsoft.com/en-us/windows)

## Pertanyaan yang Sering Ditanyakan

### Apakah cara ini mengubah Windows menjadi macOS?

Tidak sama sekali. Yang diubah cuma identitas browser (User-Agent); sistem operasi di komputermu tetap Windows seperti biasa.

### Apakah file ISO Windows 10 ini gratis?

File instalasinya bisa diunduh langsung secara gratis dari situs Microsoft, tetapi untuk aktivasi tetap mengikuti ketentuan lisensi resmi masing-masing.

### Apakah trik ini bakal selalu berhasil?

Tidak selalu. Microsoft dapat mengubah halaman atau cara mendeteksi browser. Gunakan Media Creation Tool resmi jika opsi ISO tidak tersedia melalui metode ini.

### Apakah bisa langsung install setelah selesai download?

Belum bisa. File ISO ini harus dimasukkan dulu ke media instalasi (seperti flashdisk menggunakan Rufus) sebelum dipakai untuk instal ulang.

Jadi, kalau kamu hanya membutuhkan file ISO, halaman Microsoft dan metode browser ini bisa dicoba. Tetap utamakan sumber resmi, cek kecocokan edisi dan arsitektur, serta ingat bahwa Windows 10 Home/Pro sudah melewati masa dukungan regulernya.

## Langkah Selanjutnya: Membuat Flashdisk Bootable

Sudah berhasil mengunduh file ISO Windows 10? Berikutnya, kamu tinggal menyiapkan flashdisk untuk media instalasi. Yuk, ikuti panduan lengkapnya di sini:

[Cara Membuat Bootable Windows 10 dengan Rufus, Lengkap untuk Pemula →](/blog/cara-membuat-bootable-windows-10-dengan-rufus/)