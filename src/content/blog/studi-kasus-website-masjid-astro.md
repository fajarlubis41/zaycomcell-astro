---
title: "Studi Kasus: Membangun Website Masjid Modern dengan Astro & Google Sheets"
seoTitle: "Cara Membangun Website Masjid dengan Astro & Google Sheets | Zaycomcell"
description: "Cerita di balik pembuatan website resmi Masjid Jamik Al Muharram berbasis Astro: jadwal shalat otomatis Kemenag RI, tanggal Hijriah, kotak kas dari Google Sheets, dan artikel kajian dengan Content Collections."
pubDate: 2026-12-21
category: "Web Development"
tags: ["Astro", "Google Sheets", "TypeScript", "Cloudflare", "Content Collections", "Studi Kasus"]
image: "/assets/masjid-jamik-al-muharram.webp"
imageAlt: "Tampilan halaman utama website resmi Masjid Jamik Al Muharram berbasis Astro"
draft: false
---

Membangun website untuk rumah ibadah punya kebutuhan yang sedikit berbeda dari company profile biasa. Tampilannya harus ringan dibuka lewat jaringan HP, informasinya benar-benar dipakai jamaah setiap hari, dan pengurus harus tetap mudah memperbarui data tanpa perlu mengutak-atik kode setiap minggu.

Berangkat dari kebutuhan tersebut, proyek website resmi **[Masjid Jamik Al Muharram](https://masjidjamikalmuharram.com/)** di Deli Serdang, Sumatera Utara, dibangun menggunakan arsitektur statis berbasis **Astro** yang dipadukan dengan **Google Sheets** sebagai sumber data dinamis ringan.

## Kenapa Memilih Astro dan Google Sheets?

Sebagian besar website organisasi atau masjid sebenarnya tidak membutuhkan server besar atau database rumit yang mahal biaya perawatannya. Dengan menggabungkan **Astro** dan **Cloudflare**, website bisa disajikan sebagai halaman statis yang sangat cepat, hemat sumber daya, dan rapi untuk kebutuhan SEO.

Sementara itu, untuk data yang rutin berubah—seperti laporan kas masjid—**Google Sheets** dipilih karena pengurus sudah akrab dengan tampilan tabel spreadsheet. Cukup ubah angka di HP atau laptop, ringkasan kas di website langsung ikut menyesuaikan tanpa perlu deploy ulang.

## Fitur Utama yang Dibangun

Fokus utamanya adalah menghadirkan halaman yang benar-benar relevan bagi jamaah dan pengurus masjid:

- **Beranda Dinamis (Jam, Masehi & Hijriah):** menampilkan waktu *real-time* lengkap dengan penanggalan Masehi serta Hijriah, ditambah tombol cepat menuju jadwal shalat, agenda masjid, profil, program, galeri, dan informasi infaq.
- **Jadwal Shalat Otomatis:** menyajikan waktu Imsak, Subuh, Dzuhur, Ashar, Magrib, dan Isya yang diperbarui otomatis mengacu pada metode **Kementerian Agama RI**, dengan penanda visual pada waktu shalat terdekat agar mudah dibaca sekilas.
- **Transparansi Kotak Kas Masjid:** menampilkan ringkasan saldo kas saat ini, total pemasukan, dan total pengeluaran yang ditarik dari Google Sheets. Pengurus dapat memperbarui catatan keuangan secara transparan tanpa risiko merusak tampilan website.
- **Artikel & Kajian (Astro Content Collections):** materi kajian dan pengingat ibadah dikelola dalam format Markdown terstruktur memakai fitur *Content Collections* Astro. Halaman artikel beserta metadata SEO-nya dibuat otomatis saat proses build.

## Cara Kerja Kotak Kas Tanpa Backend & Dua Bug yang Ditemukan

Salah satu trik agar website tetap statis namun data keuangannya selalu mutakhir adalah memanfaatkan fitur **Publikasikan ke web (CSV)** di Google Sheets. Komponen `KotakKas.astro` tidak membutuhkan server atau API key khusus—cukup membaca URL CSV publik lalu menghitung total pemasukan, pengeluaran, dan saldo langsung di browser.

Saat membangun dan merapikan komponen tersebut, ada dua pelajaran teknis kecil yang langsung ditemui:

1. **Urutan tanggal `DD/MM/YYYY` vs `MM/DD/YYYY` tertukar:** data CSV dari Google Sheets lokal menggunakan format Indonesia (`31/08/2026`), tetapi parsing awal membacanya sebagai `MM/DD/YYYY` sehingga tanggal tampil sebagai `2026-31-08` dan merusak perbandingan tanggal terbaru.
2. **Error TypeScript *strict* di `<script>` Astro:** tanpa anotasi tipe pada fungsi dan objek baris CSV, Astro otomatis memunculkan error `ts(7006)` (*implicit any*) dan `ts(7053)`. Solusinya bukan membungkam pengecekan dengan `is:inline`, melainkan menambahkan `interface FinanceRow` dan tipe parameter yang jelas.

Berikut potongan inti logika yang dipakai setelah diperbaiki (ID publikasi dan GID tab disamarkan):

```ts
interface FinanceRow {
  Tanggal?: string;
  Nominal?: string;
  Jenis?: string;
  [key: string]: string | undefined;
}

const publishedId = "PUBLISHED_ID_SHEET";
const financeGid = "GID_TAB_KEUANGAN";

function publishedCsvUrl(): string {
  return `https://docs.google.com/spreadsheets/d/e/${publishedId}/pub?gid=${financeGid}&single=true&output=csv`; }  function toIsoDate(year: number, month: number, day: number): string { if (month < 1 \vert{}\vert{} month > 12 \vert{}\vert{} day < 1 \vert{}\vert{} day > 31) return ""; const dt = new Date(year, month - 1, day); if ( Number.isNaN(dt.getTime()) \vert{}\vert{} dt.getFullYear() !== year \vert{}\vert{} dt.getMonth() !== month - 1 \vert{}\vert{} dt.getDate() !== day ) { return ""; } return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function normalizeSheetDate(value: unknown): string {
  const raw = String(value ?? "").trim();
  if (!raw) return "";

  let m = raw.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/);
  if (m) return toIsoDate(Number(m[1]), Number(m[2]), Number(m[3]));

  // Utamakan format Indonesia (DD/MM/YYYY), fallback ke US (MM/DD/YYYY)
  m = raw.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
  if (m) {
    const a = Number(m[1]);
    const b = Number(m[2]);
    const y = Number(m[3]);
    return b > 12 && a <= 12
      ? toIsoDate(y, a, b)
      : toIsoDate(y, b, a);
  }

  const parsed = new Date(raw);
  return Number.isNaN(parsed.getTime())
    ? ""
    : toIsoDate(parsed.getFullYear(), parsed.getMonth() + 1, parsed.getDate());
}

function formatDisplayDate(isoDate: string): string {
  const m = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return isoDate;
  const dt = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(dt);
}
```

Dengan format tersebut, perhitungan tanggal terbaru menjadi akurat dan label pembaruan tampil lebih ramah dibaca jamaah (misalnya `31 Agustus 2026`). Sementara itu, proses pembacaan CSV (`parseCSV`), pembersihan nominal (`parseAmount`), dan format Rupiah (`formatRupiah`) tetap dipisahkan dalam fungsi *helper* tersendiri agar kode mudah dirawat.

## Alur Kerja & Deployment

Seluruh kode sumber proyek disimpan dan dikelola melalui repositori GitHub **[fajarlubis41/jamik-almuharram-astro](https://github.com/fajarlubis41/jamik-almuharram-astro)**, kemudian di-deploy di atas **Cloudflare** dan dipantau pengindeksannya lewat **Google Search Console**.

> Keunggulan pendekatan ini ada di pemisahan peran: struktur tampilan dan artikel kajian berada di repo Astro yang terkontrol rapi, sedangkan data kas harian tetap bisa dikelola dengan cepat lewat Google Sheets.

Untuk menjaga kesehatan SEO, satu hal penting yang juga perlu diperhatikan pada website yang baru diluncurkan adalah memastikan hanya satu domain utama yang aktif terindeks agar Google tidak menandai halaman sebagai konten duplikat.

## Catatan & Ruang Pengembangan Berikutnya

Setelah website aktif berjalan (*live*) dan format tanggal kotak kas sudah diperbarui, proses perawatan tinggal berfokus pada beberapa penyempurnaan kecil:

- **Konsistensi tampilan & detail mikro:** memastikan setiap kartu waktu shalat memiliki ikon lengkap (termasuk kartu Magrib) serta menyeragamkan penulisan kata *Masjid* di seluruh halaman dan header.
- **Penambahan konten bertahap:** menerbitkan artikel kajian secara rutin satu per satu sambil memantau status pengindeksan di Google Search Console.

---

Ingin melihat ringkasan spesifikasi dan tautan proyek ini? Kunjungi halaman portofolio **[Website Resmi Masjid Jamik Al Muharram](/projects/masjid-jamik-al-muharram/)**. Jika masjid, sekolah, atau komunitas Anda sedang merencanakan website ringan dengan fitur serupa, silakan hubungi Zaycomcell melalui halaman **[Kontak](/#contact)**.