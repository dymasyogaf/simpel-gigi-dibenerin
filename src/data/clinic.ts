export const CLINIC = {
  /** Set ke false saat website resmi klinik dirilis ke publik */
  isDemoMode: true,
  name: "Sentosa Dental Care",
  shortName: "Sentosa",
  subName: "Dental Care",
  city: "Sleman, Yogyakarta",
  addressShort: "Jl. Kaliurang KM 7,5, Sleman, Yogyakarta",
  addressCaption: "Jl. Kaliurang KM 7,5 · Sleman",
  addressLine: "Jl. Kaliurang KM 7,5 No. 48, Condongcatur, Depok, Sleman,",
  postalArea: "DIY 55281",
  phoneDisplay: "(0274) 884-2910",
  phoneHref: "tel:+622748842910",
  waNumber: "6289661209500",
  waDisplay: "+62 896-6120-9500",
  timezone: "Asia/Jakarta",
  hoursLabel: {
    weekday: { label: "Senin – Sabtu", time: "09.00 – 21.00 WIB", short: "Sen–Sab 09.00–21.00 WIB" },
    sunday: { label: "Minggu", time: "10.00 – 16.00 WIB", short: "Minggu 10.00–16.00 WIB" },
  },
  hoursRule: {
    weekdayOpen: 9,
    weekdayClose: 21,
    sundayOpen: 10,
    sundayClose: 16,
  },
  rating: "4.9 / 5.0",
  reviewCount: "340+ Ulasan",
  licenseNumber: "503/0892/DKK-SLM/2025",
  mapsUrl: "https://maps.google.com/?q=Jalan+Kaliurang+KM+7.5+Sleman+Yogyakarta",
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Jalan+Kaliurang+KM+7.5+Sleman+Yogyakarta",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Jalan+Kaliurang+KM+7.5+Condongcatur+Depok+Sleman+Yogyakarta&t=&z=15&ie=UTF8&iwloc=&output=embed",
  mapsIframeTitle: "Peta Lokasi Sentosa Dental Care — Jl. Kaliurang KM 7,5 Sleman",
  seo: {
    title: "Sentosa Dental Care Sleman, Yogyakarta — Reservasi Cepat via WhatsApp",
    description:
      "Klinik gigi modern di Jl. Kaliurang KM 7,5 Sleman, Yogyakarta. Cek daftar layanan & estimasi biaya, jadwal 4 dokter, lokasi Google Maps, dan reservasi langsung via WhatsApp.",
    ogTitle: "Sentosa Dental Care — Sleman, Yogyakarta",
    ogDescription:
      "Layanan perawatan gigi nyaman & transparan di Jl. Kaliurang KM 7,5 Sleman. Booking slot dokter langsung lewat WhatsApp.",
    twitterDescription:
      "Cek layanan, estimasi biaya, jadwal dokter, lokasi Google Maps, dan reservasi cepat via WhatsApp.",
    ogImage: "/og-image.jpg",
    themeColor: "#0F766E",
  },
  hero: {
    lead: "Sentosa Dental Care menghadirkan layanan dokter gigi spesialis dengan estimasi biaya transparan dan booking slot cepat langsung via WhatsApp tanpa antre lama.",
    waMessage:
      "Halo Sentosa Dental Care, saya ingin tanya jadwal dan reservasi kunjungan.",
    photoAlt: "Ruang perawatan gigi modern Sentosa Dental Care Sleman",
  },
  booking: {
    points: [
      "Tanpa daftar akun, langsung terhubung ke admin",
      "Konfirmasi jadwal & estimasi biaya sebelum hadir",
      "Mendukung asuransi: AdMedika, Mandiri Inhealth, Allianz",
    ],
    scheduleChips: [
      { label: "Hari ini, Sore", value: "Hari ini, Sore (15.00–19.00)" },
      { label: "Besok, Pagi", value: "Besok, Pagi (09.00–12.00)" },
      { label: "Besok, Sore", value: "Besok, Sore (15.00–19.00)" },
      { label: "Sabtu, Pagi", value: "Sabtu, Pagi (10.00–13.00)" },
    ],
  },
  footer: {
    creditUrl: "https://dibenerin.com",
    creditLabel: "Demo 1-Page oleh",
    creditBrand: "dibenerin",
    creditTld: ".com",
  },
} as const;

export function buildWaUrl(message?: string): string {
  const base = `https://wa.me/${CLINIC.waNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
