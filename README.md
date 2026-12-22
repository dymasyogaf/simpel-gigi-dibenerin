# Sentosa Dental Care — Landing Page 1-Page (Astro + React)

Template **landing page 1-page klinik gigi** berbasis **Astro 5**, **React 19 Islands**, **Framer Motion**, dan **Tailwind CSS v4** (`output: "static"`). Dirancang ringan, statis, dan *zero-maintenance*—fokus pada alur **pilih preferensi → konfirmasi langsung ke admin WhatsApp**.

> **Catatan**: Seluruh nama klinik, dokter, nomor SIP, izin operasional, ulasan, dan nomor WhatsApp di repository ini adalah **data contoh** (`isDemoMode: true`).

---

## 1. Fitur Utama

- **Hero Interaktif & Floating Pill Nav**: Hero rounded full-bleed dengan crossfade slide (`01 / 02`), tinggi bingkai tetap (aman di HP, Galaxy Fold, tablet, & desktop), status buka/tutup otomatis, dan 3×2 chips layanan yang langsung mengarah ke form reservasi.
- **Layanan & Transparansi Biaya**: Highlight bento aqua & foto pasien + daftar layanan *zero box-soup* yang bisa diklik langsung untuk memilih layanan di form booking.
- **Tim Dokter & Jadwal Rutin**: 4 profil dokter studio dengan badge SIP aktif, almamater, jadwal mingguan, dan tombol `Pilih Dokter`.
- **Spotlight Ulasan Pasien**: Slider testimoni asimetris dengan transisi halus Framer Motion.
- **Lokasi & Embed Google Maps**: Alamat lengkap, WhatsApp langsung (tanpa nomor telepon kabel), jam praktik, tombol arah, dan peta Google Maps Sleman.
- **Form Reservasi Statis WhatsApp**: Grid layanan simetris 3×2, dropdown dokter, preferensi sesi waktu (*tanpa status `Penuh` palsu*), kartu ringkasan, salin pesan, dan logo WhatsApp resmi.
- **Page Loader GPU-Composited**: Splash ringan (`transform: scaleX` & `opacity`) yang cepat & halus tanpa mengganggu performa.

---

## 2. Tech Stack

- [Astro](https://astro.build/) v5 (`output: "static"`) + `@astrojs/react`
- [React](https://react.dev/) 19 Islands + [Framer Motion](https://www.framer.com/motion/)
- [Tailwind CSS](https://tailwindcss.com/) v4 (`@tailwindcss/vite`)
- `lucide-react` + `WhatsAppIcon` (logo WhatsApp resmi)
- `@fontsource/plus-jakarta-sans` & `@fontsource/inter`
- `@astrojs/sitemap`

---

## 3. Struktur Proyek

```text
klinik-gigi-1page/
├── astro.config.mjs                # Konfigurasi Astro, React, sitemap, & Tailwind
├── wrangler.jsonc                  # Konfigurasi Cloudflare Workers Static Assets
├── package.json
├── tsconfig.json                   # Strict TS + react-jsx
├── public/
│   ├── _headers                    # Security & cache headers Cloudflare
│   ├── favicon.svg
│   └── og-image.jpg                # Preview link WA / sosmed (1200×630)
└── src/
    ├── assets/images/              # 10 aset aktif (dentora-*.jpg & spa-dr-*.jpg)
    ├── data/
    │   ├── clinic.ts               # Info klinik, isDemoMode, jam buka, WA, SEO, URL paket
    │   ├── navigation.ts           # Menu anchor 1-page & path ikon brand
    │   ├── services.ts             # 6 layanan & estimasi harga
    │   └── doctors.ts              # 4 profil dokter & jadwal rutin mingguan
    ├── styles/global.css           # Design tokens palet aqua/ink & glass layers
    ├── layouts/BaseLayout.astro    # <head>, meta SEO/OG, fontsource, top bar, loader
    ├── components/
    │   ├── react/                  # Island interaktif React + Framer Motion
    │   │   ├── DoctorsOnePage.tsx
    │   │   ├── HeroOnePage.tsx
    │   │   ├── QuickBookingOnePage.tsx
    │   │   ├── ServicesOnePage.tsx
    │   │   ├── TestimonialSpotlight.tsx
    │   │   └── WhatsAppIcon.tsx
    │   ├── icons/WhatsAppIcon.astro
    │   ├── Footer.astro            # Footer putih minimalis + giant watermark
    │   ├── Location.astro          # Alamat, WA, jam praktik, & Google Maps embed
    │   ├── PageLoader.astro        # Loader GPU-composited
    │   └── WhatsAppFab.astro       # Tombol WA melayang
    └── pages/
        ├── index.astro             # Halaman utama 1-page
        ├── 404.astro               # Halaman error 404
        └── robots.txt.ts           # Disallow otomatis saat isDemoMode = true
```

---

## 4. Perintah Pengembangan

```bash
npm install      # Instal dependensi
npm run dev      # Jalankan dev server lokal
npm run check    # Cek error TypeScript / Astro
npm run build    # Build produksi ke folder dist/
npm run preview  # Preview hasil build produksi secara lokal
```

---

## 5. Kustomisasi & Deploy

Domain demo dikonfigurasi ke `https://simpel-gigi.dibenerin.com` (`astro.config.mjs`) dengan target deploy **Cloudflare Workers Static Assets** (`wrangler.jsonc`, Worker `simpel-gigi`).

Untuk menyesuaikan ke klien baru, perbarui:
- `astro.config.mjs` (`site`) & `wrangler.jsonc` (`name`, `routes`)
- `src/data/clinic.ts` (ubah `isDemoMode: false` saat rilis produksi, WA, alamat, jam, izin, Google Maps)
- `src/data/services.ts`, `src/data/doctors.ts`, `TestimonialSpotlight.tsx`, serta aset di `src/assets/images/` & `public/`
