# Sentosa Dental Care — Landing Page 1-Page (Astro)

Proyek ini adalah **template landing page 1-page mobile-first** berbasis **Astro** (static output) yang telah dimigrasi dari versi statis HTML/CSS/JS. Seluruh data klinik, layanan, dokter, dan ulasan dikelola dari satu sumber data (_single source of truth_) di `src/data/`, dengan optimasi gambar otomatis via `astro:assets` dan font lokal via `@fontsource`.

## 1. Struktur Proyek

```text
klinik-gigi-1page/
├── astro.config.mjs                # Konfigurasi Astro (static + @astrojs/sitemap)
├── wrangler.jsonc                  # Konfigurasi Cloudflare Workers Static Assets
├── package.json
├── tsconfig.json
├── public/
│   ├── _headers                    # Security & cache headers untuk Cloudflare
│   ├── favicon.svg
│   └── og-image.jpg                # Gambar preview link WA / sosmed (1200×630)
└── src/
    ├── assets/images/              # Foto yang dioptimasi otomatis oleh astro:assets
    │   ├── hero-clinic.jpg
    │   ├── dr-*.jpg                # 4 foto dokter
    │   └── reviewer-*.jpg          # 6 foto profil ulasan pasien
    ├── data/                       # Single source of truth
    │   ├── clinic.ts               # Info klinik, isDemoMode, jam buka, WA, SEO, footer
    │   ├── services.ts             # 6 layanan (dipakai kartu layanan & dropdown form)
    │   ├── doctors.ts              # 4 profil dokter & jadwal praktik
    │   └── reviews.ts              # 6 ulasan pasien
    ├── styles/
    │   └── global.css              # Design tokens & responsive CSS
    ├── layouts/
    │   └── BaseLayout.astro        # <head>, meta SEO/OG, fontsource, global CSS
    ├── components/
    │   ├── BrandLogo.astro         # Logo SVG bersama (Header & Footer)
    │   ├── icons/                  # Ikon SVG dipakai ulang (WhatsAppIcon, StarIcon)
    │   ├── Header.astro            # Sticky header, menu mobile, active section highlight
    │   ├── Hero.astro              # Hero + status buka/tutup real-time (WIB/WITA/WIT)
    │   ├── Services.astro          # Kartu layanan & tombol Pilih → form
    │   ├── Doctors.astro           # Profil dokter & jadwal praktik
    │   ├── ReviewsCarousel.astro   # Carousel ulasan (swipe, tombol panah, dots)
    │   ├── Location.astro          # Alamat, kontak, jam praktik, embed Google Maps
    │   ├── QuickBookingForm.astro  # Form reservasi WA + accessible custom dropdown
    │   ├── Footer.astro            # Footer & kredit
    │   └── WhatsAppFab.astro       # Tombol WA melayang khusus mobile
    └── pages/
        ├── index.astro             # Halaman utama 1-page
        ├── 404.astro               # Halaman error 404
        └── robots.txt.ts           # Otomatis Disallow saat isDemoMode = true
```

## 2. Perintah Pengembangan

```bash
npm install      # Instal dependensi
npm run dev      # Jalankan dev server lokal
npm run check    # Cek error TypeScript / Astro
npm run build    # Build produksi ke folder dist/
npm run preview  # Preview hasil build produksi secara lokal
```


## 3. Kustomisasi & Deploy Produksi

Domain demo saat ini dikonfigurasi ke `https://simpel-gigi.dibenerin.com` (`astro.config.mjs`) dengan target deploy Cloudflare Workers Static Assets (`wrangler.jsonc`).

Untuk menyesuaikan template ke klien baru, perbarui:
- `astro.config.mjs` (`site`) dan `wrangler.jsonc` (`name`, `routes`)
- `src/data/clinic.ts` (ubah `isDemoMode: false` saat rilis produksi, kontak, jam buka, WA, Google Maps)
- `src/data/services.ts`, `src/data/doctors.ts`, `src/data/reviews.ts`, serta aset di `src/assets/images/` dan `public/`
