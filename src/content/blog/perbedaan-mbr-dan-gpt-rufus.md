---
title: "Perbedaan MBR dan GPT Saat Install Ulang Windows: Kenapa Bootable Rufus Tidak Terbaca?"
seoTitle: "Perbedaan MBR dan GPT di Rufus & Cara Cek di Windows | Zaycomcell"
description: "Panduan memahami perbedaan skema partisi MBR dan GPT sebelum membuat bootable USB dengan Rufus. Lengkap dengan cara cek mode BIOS/UEFI, tabel perbandingan, dan solusi error instalasi Windows."
pubDate: 2026-12-30
updatedDate: 2026-12-30
category: "Komputer"
tags: ["mbr vs gpt", "rufus", "install ulang", "windows"]
image: "/assets/perbedaan-mbr-dan-gpt-rufus.webp"
imageAlt: "Perbandingan pengaturan Partition scheme MBR dan GPT di Rufus beserta cara cek BIOS Mode di Windows"
draft: false
---

Sudah susah-susah download ISO dan membuat flashdisk *bootable* pakai Rufus, tapi pas laptop di-restart dan masuk ke *Boot Menu*, flashdisk-nya malah tidak terbaca? Atau lebih sering lagi, instalasi sudah berjalan sampai pemilihan partisi, lalu tiba-tiba muncul peringatan *"Windows cannot be installed to this disk"* sehingga tombol **Next** tidak bisa diklik?

Dalam banyak kasus di meja servis, masalah ini bukan karena file ISO rusak atau flashdisk bermasalah—melainkan gara-gara pilihan **MBR** dan **GPT** di Rufus tidak cocok dengan pengaturan BIOS atau format penyimpanan laptop yang mau di-install ulang.

Artikel ini merupakan lanjutan teknis dari panduan [cara membuat bootable Windows 10 dengan Rufus](/blog/cara-membuat-bootable-windows-10-dengan-rufus/).

## Apa Itu MBR dan GPT?

Secara sederhana, **MBR** dan **GPT** adalah dua jenis "peta" yang digunakan sistem operasi untuk membaca bagaimana ruang pada harddisk atau SSD dibagi menjadi partisi (seperti drive `C:` dan `D:`).

- **MBR (*Master Boot Record*):** standar lama yang sudah dipakai sejak era PC jadul. Format ini berpasangan dengan sistem firmware **Legacy BIOS** (atau mode *CSM / Compatibility Support Module* pada motherboard modern).
- **GPT (*GUID Partition Table*):** standar modern yang jauh lebih fleksibel, memiliki cadangan tabel partisi di akhir disk sehingga lebih tahan korup, dan berpasangan dengan sistem firmware **UEFI**.

### Perbandingan Singkat MBR vs GPT

| Aspek | MBR (Standar Lama) | GPT (Standar Modern) |
| :--- | :--- | :--- |
| **Pasangan firmware** | Legacy BIOS / UEFI-CSM | UEFI (non CSM) |
| **Batas kapasitas disk** | Maksimal sekitar 2 TB | Jauh di atas 2 TB |
| **Jumlah partisi utama** | Maksimal 4 partisi *primary* (lebih dari itu perlu *extended*) | Hingga 128 partisi *primary* di Windows tanpa perlu *extended* |
| **Keamanan struktur** | Data partisi tersimpan di satu titik awal disk | Menyimpan salinan cadangan data partisi di akhir disk |
| **Kompatibilitas OS** | Windows lawas hingga Windows 10 (mode Legacy) | Windows 10 & wajib untuk Windows 11 resmi |
| **Cocok untuk** | Laptop/PC generasi lama yang belum mendukung UEFI penuh | Hampir semua laptop & PC keluaran baru (dengan SSD/NVMe) |

> **Catatan Windows 11 & dukungan Windows 10:** Windows 11 secara resmi mensyaratkan **UEFI + GPT** (beserta dukungan *Secure Boot* dan TPM 2.0). Sementara dukungan umum Windows 10 Home dan Pro sudah berakhir pada **14 Oktober 2025**, jadi pastikan memilih versi sistem yang paling sesuai dengan kemampuan perangkatmu.

## Cara Cek Laptop Kamu Pakai MBR atau GPT (Sebelum Buka Rufus)

Kalau laptop masih bisa masuk ke Windows, jangan menebak-nebak pilihan di Rufus. Cek dulu keduanya—hanya butuh kurang dari satu menit.

### Cara 1: Cek Mode Firmware (`msinfo32`)

1. Tekan **`Win + R`** di keyboard untuk membuka kotak *Run*.
2. Ketik **`msinfo32`**, lalu tekan **Enter**.
3. Pada jendela **System Information**, cari baris **BIOS Mode**.
   - Jika tertulis **`UEFI`**, artinya laptop berjalan di mode modern (pasangannya **GPT**).
   - Jika tertulis **`Legacy`**, artinya laptop berjalan di mode lama (pasangannya **MBR**).

### Cara 2: Cek Gaya Partisi Disk (`Disk Management`)

1. Tekan **`Win + X`**, lalu pilih **Disk Management**.
2. Di bagian bawah, cari kotak **`Disk 0`** di sisi kiri tempat sistem Windows berada (pastikan mengklik kotak bertuliskan `Disk 0`, bukan kotak partisi `C:` atau `D:`).
3. Klik kanan pada `Disk 0` → pilih **Properties**.
4. Pindah ke tab **Volumes**, lalu lihat baris **Partition style**:
   - **`GUID Partition Table (GPT)`**
   - **`Master Boot Record (MBR)`**

Idealnya, keduanya sejalan (**UEFI + GPT** atau **Legacy + MBR**). Jika sudah tahu pasangannya, barulah buat *bootable* di Rufus.

## Pilih Pengaturan yang Tepat di Rufus

Saat mengisi pengaturan di Rufus setelah memilih file ISO Windows:

- **Untuk laptop mode `UEFI` (disk `GPT`):**
  - *Partition scheme:* **`GPT`**
  - *Target system:* **`UEFI (non CSM)`**
- **Untuk laptop mode `Legacy` (disk `MBR`):**
  - *Partition scheme:* **`MBR`**
  - *Target system:* **`BIOS (or UEFI-CSM)`**

Pastikan kamu juga mencadangkan isi flashdisk terlebih dahulu karena Rufus akan memformat seluruh isi flashdisk saat menekan tombol **START**.

## Kenapa Bootable Rufus Tetap Tidak Terbaca atau Muncul Error?

Berikut tiga kasus paling sering ditemui saat proses install ulang beserta solusi paling amannya:

### 1. Flashdisk Tidak Muncul di Boot Menu
- Biasanya terjadi karena flashdisk dibuat dengan format **GPT (UEFI)** sementara BIOS laptop diatur ke **Legacy**, atau sebaliknya.
- Cek juga pengaturan **`Boot Priority`** / **`USB Boot`** di BIOS agar flashdisk diizinkan menjadi perangkat *booting* pertama. *(Tombol masuk BIOS/Boot Menu berbeda-beda tiap merek laptop—umumnya `F2`, `F10`, `F12`, `Esc`, atau `Del`.)*

### 2. Muncul Error *"Windows cannot be installed to this disk"*
- Pesan *"The selected disk has an MBR partition table. On EFI systems, Windows can only be installed to GPT disks"* berarti kamu *booting* lewat mode **UEFI**, padahal harddisk/SSD masih berformat **MBR**.
- Pesan sebaliknya (*"The selected disk is of the GPT partition style"*) berarti kamu *booting* lewat mode **Legacy BIOS**, padahal harddisk/SSD sudah berformat **GPT**.

### 3. Cara Mengatasi yang Paling Aman Tanpa Hapus Data
- **Paling direkomendasikan:** jangan buru-buru menghapus semua partisi harddisk. Cukup **buat ulang flashdisk *bootable* di Rufus** menggunakan skema partisi yang sama dengan format disk laptop (atau ganti mode *boot* di BIOS bila mendukung), lalu ulangi proses instalasi. Dengan cara ini, data penting di drive **`D:`** tetap aman.
- **Hati-hati dengan perintah `diskpart clean` dan `convert gpt/mbr`:** banyak tutorial singkat menyarankan membuka Command Prompt lalu menjalankan `clean` diikuti `convert gpt`. Perlu diingat, perintah tersebut akan **menghapus seluruh data di seluruh disk**, bukan hanya drive `C:`. Lakukan hanya pada SSD/harddisk baru yang benar-benar kosong, atau pastikan semua data penting sudah dicadangkan ke penyimpanan eksternal.
- Untuk pengguna mahir yang memang ingin pindah dari MBR ke GPT pada Windows 10 tanpa memformat disk, Microsoft menyediakan utilitas resmi `mbr2gpt`, tetapi tetap wajib membuat *backup* data terlebih dahulu sebelum menjalankannya.

## Rangkaian Panduan Install Ulang Windows

Supaya proses dari download sampai laptop siap dipakai tidak ada yang terlewat, ikuti urutan lengkapnya di blog Zaycomcell:

1. [Cara Download ISO Windows 10 Resmi dari Microsoft](/blog/download-windows-10-resmi/)
2. [Cara Membuat Bootable Windows 10 dengan Rufus, Lengkap untuk Pemula](/blog/cara-membuat-bootable-windows-10-dengan-rufus/)
3. [Setelah Install Ulang Laptop, Download Driver dari Mana? (3DP Chip & Alternatif Resmi)](/blog/cara-download-driver-laptop/)
4. [Selesai Install Driver Laptop? Ini Pengaturan & Aplikasi Dasar yang Sebaiknya Dipasang](/blog/setelah-install-driver-windows/)
5. [Cara Tes Keyboard, Speaker, Mikrofon, dan Webcam Laptop Tanpa Install Aplikasi](/blog/cara-tes-keyboard-speaker-mic-webcam-laptop/)

Kalau laptopmu masih gagal membaca flashdisk *bootable* atau SSD tidak terdeteksi sama sekali saat instalasi Windows, kamu bisa berkonsultasi langsung lewat [halaman Kontak Zaycomcell](/contact/). Jelajahi juga tips komputer dan dokumentasi servis lainnya di [Blog Zaycomcell](/blog/).