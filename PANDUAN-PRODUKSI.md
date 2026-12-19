# Panduan Penggunaan Template untuk Produksi

Dokumen ini adalah panduan operasional lengkap untuk:
1. Menjalankan dan men-deploy **situs demo** (`simpel-gigi.dibenerin.com`).
2. Menduplikasi template ini menjadi **website produksi klien klinik gigi baru** di Cloudflare (Workers Static Assets maupun Cloudflare Pages).

> Untuk ringkasan struktur folder dan perintah dasar, lihat [README.md](./README.md).

---

## 1. Perbedaan Mode Demo vs Mode Produksi

Perilaku demo/produksi dikendalikan oleh **satu flag** di `src/data/clinic.ts`:

```ts
export const CLINIC = {
  isDemoMode: true, // ubah ke false saat rilis klien produksi
  // ...
};
```

| Fitur | `isDemoMode: true` (Demo) | `isDemoMode: false` (Produksi) |
| --- | --- | --- |
| `<meta name="robots">` | `noindex, nofollow` | `index, follow` |
| `/robots.txt` | `Disallow: /` | `Allow: /` + baris `Sitemap:` |
| Catatan "Contoh ulasan simulasi..." | Ditampilkan di section Ulasan | Disembunyikan otomatis |

> **Catatan:** File `sitemap-index.xml` dan `sitemap-0.xml` tetap dihasilkan saat build oleh `@astrojs/sitemap`, namun tidak direferensikan oleh `robots.txt` selama mode demo aktif.

---

## 2. Alur Kerja Membuat Website Klien Baru

### Langkah 1 — Salin Template & Pasang Dependensi
Duplikasi folder/repository template ini untuk klien baru, lalu jalankan:
```bash
npm install
```
*(Gunakan Node.js 22.22+ agar seluruh dependensi termasuk `sitemap` berjalan tanpa peringatan `EBADENGINE`.)*

### Langkah 2 — Konfigurasi Domain & Cloudflare
1. **`astro.config.mjs`** — ganti `site` ke domain HTTPS produksi klien (tanpa trailing slash):
   ```js
   site: "https://klinikgigi-klien.com",
   ```
   Nilai ini otomatis mengisi `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`, `sitemap-index.xml`, dan baris `Sitemap:` pada `robots.txt`.
2. **`wrangler.jsonc`** — ganti `name` ke slug Worker yang unik untuk klien (huruf kecil dan tanda hubung):
   ```jsonc
   {
     "$schema": "node_modules/wrangler/config-schema.json",
     "name": "klinikgigi-klien",
     "compatibility_date": "2026-12-19",
     "assets": {
       "directory": "./dist",
       "not_found_handling": "404-page"
     }
   }
   ```

### Langkah 3 — Ganti Identitas & Kontak (`src/data/clinic.ts`)
Periksa dan ganti seluruh field berikut:
- `isDemoMode`: set ke `false` saat siap rilis ke publik.
- `name`, `shortName`, `subName`, `city`.
- `addressShort`, `addressCaption`, `addressLine`, `postalArea`.
- `phoneDisplay`, `phoneHref` (format `tel:+62...`).
- `waNumber` (format internasional **tanpa** `+`, spasi, atau tanda hubung, contoh `6281234567890`) & `waDisplay`.
- `timezone`: `"Asia/Jakarta"` (WIB), `"Asia/Makassar"` (WITA), atau `"Asia/Jayapura"` (WIT).
- `hoursLabel` **dan** `hoursRule` — pastikan keduanya konsisten! `hoursRule` memakai jam 24-jam integer (`weekdayOpen: 9, weekdayClose: 21, sundayOpen: 10, sundayClose: 16`).
  - *Catatan:* jika klinik tutup di hari Minggu atau jadwal Sabtu berbeda, sesuaikan logika `isOpen` di `<script>` pada `src/components/Hero.astro`.
- `rating` dan `reviewCount` — sesuaikan dengan profil Google Maps asli klien.
- `licenseNumber` — ganti dengan nomor izin operasional klinik yang sah.
- `mapsUrl`, `mapsDirectionsUrl`, `mapsEmbedUrl`, `mapsIframeTitle`.
  - Cara dapat `mapsEmbedUrl`: buka Google Maps → cari klinik → **Share / Bagikan** → tab **Embed a map** → salin hanya URL di dalam `src="..."`.
- `seo` (`title`, `description`, `ogTitle`, `ogDescription`, `twitterDescription`, `themeColor`).
- `hero` (`lead`, `waMessage`, `photoAlt`).
- `booking.points` (verifikasi daftar asuransi yang benar-benar diterima klien!) dan `booking.scheduleChips`.
- `footer`: sesuaikan kredit agensi atau hapus blok `.footer-credit` di `src/components/Footer.astro` jika paket klien tanpa kredit.

### Langkah 4 — Ganti Daftar Layanan (`src/data/services.ts`)
- Edit array `SERVICES` (judul, deskripsi, durasi, `priceDisplay`, `priceShort`, `value`, `icon`).
- Pastikan `value` setiap layanan **unik** — array ini dipakai langsung oleh kartu layanan dan custom dropdown form WA sehingga tombol `Pilih →` selalu sinkron.
- Ikon yang tersedia: `"stethoscope"`, `"sparkles"`, `"shield-plus"`, `"sun"`, `"smile"`, `"activity"`.
- Edit `OTHER_SERVICE_OPTION` bila ingin mengubah label opsi paling bawah pada dropdown.

### Langkah 5 — Ganti Profil Dokter (`src/data/doctors.ts`)
- Ganti foto di `src/assets/images/dr-*.jpg` (import tetap via ES module agar otomatis dioptimasi ke WebP oleh `astro:assets`).
- Pastikan nama, spesialisasi, almamater, nomor **SIP resmi**, dan jadwal praktik akurat.
- Rasio foto potret maupun lanskap aman digunakan; CSS memakai `object-fit: cover; object-position: 50% 18%;` sehingga area wajah bagian atas tidak terpotong.

### Langkah 6 — Ganti Ulasan Pasien (`src/data/reviews.ts`)
- Ganti seluruh teks ulasan simulasi dengan ulasan asli yang sudah diizinkan/publik (mis. dari Google Maps).
- Ganti foto profil di `src/assets/images/reviewer-*.jpg` (disarankan rasio persegi 1:1, minimal `192×192` px).
- Jika ulasan hanya berjumlah 1 item, tombol panah dan indikator dots otomatis disembunyikan.

### Langkah 7 — Ganti Aset Brand & Media
| File | Ukuran / Spesifikasi | Fungsi |
| --- | --- | --- |
| `src/assets/images/hero-clinic.jpg` | Lanskap, min. `1000×668` px | Foto utama Hero (prioritas LCP, otomatis jadi WebP) |
| `public/og-image.jpg` | **`1200×630` px** (JPG/PNG) | Preview link di WhatsApp, Facebook, X/Twitter |
| `public/favicon.svg` | SVG persegi | Ikon tab browser |
| `src/components/BrandLogo.astro` | SVG inline `viewBox="0 0 44 44"` | Logo di Header & Footer |

> **Penting:** Jika mengganti ukuran `public/og-image.jpg`, perbarui juga nilai `og:image:width` dan `og:image:height` di `src/layouts/BaseLayout.astro`.

---

## 3. Verifikasi Lokal Sebelum Deploy

Jalankan seluruh pengecekan berikut dan pastikan tidak ada error:

```bash
npm run check      # Validasi TypeScript & komponen Astro (harus 0 errors)
npm run build      # Generate build statis ke dist/
npm run preview    # Tes manual di browser lokal
```

### Checklist Tes Manual (`npm run preview`)
- [ ] Tampilan mobile (`360px`–`430px`) dan desktop (`1280px+`) rapi tanpa horizontal scroll.
- [ ] Menu mobile terbuka/tertutup dengan benar, menutup saat tekan `Escape`, klik luar, klik link, atau saat resize ke desktop.
- [ ] Badge status buka/tutup sesuai jam zona waktu klien.
- [ ] Klik tombol `Pilih →` di salah satu kartu layanan: halaman scroll ke `#reservasi`, dropdown otomatis memilih layanan & menampilkan harga ringkas, kursor fokus ke input Nama.
- [ ] Dropdown keyboard nav berfungsi (`Enter`, `Space`, `ArrowUp`, `ArrowDown`, `Home`, `End`, `Escape`).
- [ ] Chip pilihan cepat jadwal mengisi input jadwal dan menghapus highlight saat pengguna mengetik manual.
- [ ] Submit form kosong menampilkan pesan error yang jelas; submit form terisi membuka link `https://wa.me/...` dengan pesan rapi.
- [ ] Tombol WhatsApp melayang (FAB) muncul di mobile dan tersembunyi di desktop.
- [ ] Embed Google Maps dan tombol *Buka Petunjuk Arah* mengarah ke lokasi klinik yang benar.
- [ ] Akses URL acak (mis. `/tidak-ada`) menampilkan halaman `404` yang rapi, dan klik link navigasi di halaman `404` mengarah kembali ke `/#...`.
- [ ] Periksa `dist/robots.txt`, `dist/_headers`, dan `<head>` di `dist/index.html` (terutama `canonical`, `robots`, dan `og:image`).

---

## 4. Deploy ke Cloudflare (Workers Static Assets)

Proyek ini adalah situs **100% statis** dengan `wrangler.jsonc` yang sudah siap pakai untuk **Cloudflare Workers Static Assets** (tanpa SSR/adapter tambahan).

### Opsi A — Deploy via Git (Cloudflare Workers Builds — Direkomendasikan)
1. Push repository ke GitHub atau GitLab.
2. Buka **Cloudflare Dashboard → Workers & Pages → Create → Workers → Connect to Git**.
3. Pilih repository dan atur:
   - **Build command**: `npm run build`
   - **Deploy command**: `npx wrangler deploy`
4. Setelah deploy pertama berhasil di URL `*.workers.dev`, buka tab **Settings → Domains & Routes → Add → Custom Domain**.
5. Masukkan subdomain/domain (untuk demo: `simpel-gigi.dibenerin.com`), lalu pastikan DNS zona domain dikelola di Cloudflare.

### Opsi B — Deploy Langsung dari Terminal (Wrangler CLI)
```bash
npm run check
npm run build
npx wrangler login        # cukup sekali
npx wrangler deploy
```
Untuk memasang Custom Domain (`simpel-gigi.dibenerin.com`), tambahkan melalui Dashboard (**Settings → Domains & Routes → Add Custom Domain**).

### Verifikasi Pasca-Deploy
1. Buka `https://simpel-gigi.dibenerin.com` (atau domain klien) — pastikan HTTPS aktif dan tidak ada error di Console browser.
2. Cek `https://<domain>/robots.txt` sesuai mode (`Disallow: /` untuk demo, `Allow: /` + `Sitemap:` untuk produksi).
3. Cek `https://<domain>/sitemap-index.xml` mengarah ke `<domain>` yang benar.
4. Uji preview tautan WhatsApp / social debugger untuk memastikan `og:title`, `og:description`, dan `og:image` (`1200×630`) tampil sempurna.
5. Cek response header HTTP (mis. via DevTools Network atau `curl -I https://<domain>`):
   - `X-Frame-Options: DENY`
   - `X-Content-Type-Options: nosniff`
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
   - File `/_astro/*` mengembalikan `Cache-Control: public, max-age=31536000, immutable`.

> **Khusus Demo di Custom Domain:** Cloudflare tidak menambahkan header `X-Robots-Tag: noindex` otomatis pada Custom Domain. Template ini sudah mengamankan demo lewat `<meta name="robots" content="noindex, nofollow" />` dan `robots.txt` `Disallow: /` selama `isDemoMode: true`. Jika ingin proteksi tambahan di level HTTP header khusus demo, tambahkan `X-Robots-Tag: noindex, nofollow` sementara di `public/_headers` (ingat hapus saat pindah ke klien produksi).

---

## 5. Checklist Cepat Demo → Produksi

- [ ] `astro.config.mjs`: `site` sudah domain HTTPS klien.
- [ ] `wrangler.jsonc`: `name` sudah diganti nama proyek klien.
- [ ] `src/data/clinic.ts`: `isDemoMode: false`, seluruh nomor WA/telepon/alamat/jam/SIP/asuransi sudah asli.
- [ ] `src/data/services.ts`: layanan & harga sudah sesuai tarif resmi klinik.
- [ ] `src/data/doctors.ts`: foto, nama, spesialisasi, almamater, SIP, dan jadwal sudah resmi.
- [ ] `src/data/reviews.ts`: seluruh ulasan simulasi sudah diganti ulasan asli berizin.
- [ ] `public/og-image.jpg` (`1200×630`), `public/favicon.svg`, `src/assets/images/hero-clinic.jpg`, dan `BrandLogo.astro` sudah milik klien.
- [ ] `npm run check` (0 error) dan `npm run build` sukses.
- [ ] Uji di perangkat HP nyata (iOS Safari / Android Chrome) termasuk alur klik `Pilih →` → submit ke WhatsApp.
