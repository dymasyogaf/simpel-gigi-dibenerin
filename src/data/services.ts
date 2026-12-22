export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  duration: string;
  priceDisplay: string;
  priceShort: string;
  value: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "konsultasi",
    name: "Konsultasi & Cek Gigi",
    description:
      "Pemeriksaan menyeluruh kondisi gigi & gusi dengan kamera intraoral HD.",
    duration: "± 20 Menit",
    priceDisplay: "Rp 100.000",
    priceShort: "Rp 100.000",
    value: "Konsultasi & Cek Gigi (Rp 100.000)",
  },
  {
    id: "scaling",
    name: "Scaling Karang Gigi",
    description:
      "Pembersihan karang gigi rahang atas & bawah dengan ultrasonic scaler.",
    duration: "± 45 Menit",
    priceDisplay: "Rp 350.000",
    priceShort: "Rp 350.000",
    value: "Scaling Karang Gigi (Rp 350.000)",
  },
  {
    id: "tambal",
    name: "Tambal Estetik",
    description:
      "Penambalan gigi berlubang dengan resin komposit sewarna gigi asli.",
    duration: "± 45 Menit",
    priceDisplay: "Mulai Rp 400.000",
    priceShort: "Mulai Rp 400rb",
    value: "Tambal Estetik (Mulai Rp 400.000)",
  },
  {
    id: "bleaching",
    name: "Bleaching Gigi",
    description:
      "Cerahkan warna gigi 3–5 tingkat lebih putih dalam sekali kunjungan.",
    duration: "± 60 Menit",
    priceDisplay: "Rp 1.800.000",
    priceShort: "Rp 1.800.000",
    value: "Bleaching Gigi (Rp 1.800.000)",
  },
  {
    id: "behel",
    name: "Konsultasi Behel",
    description:
      "Analisis susunan gigi & rencana behel bersama dokter spesialis.",
    duration: "± 30 Menit",
    priceDisplay: "Rp 150.000",
    priceShort: "Rp 150.000",
    value: "Konsultasi Behel (Rp 150.000)",
  },
  {
    id: "bungsu",
    name: "Cabut Gigi Bungsu",
    description:
      "Odontektomi gigi bungsu impaksi dengan anestesi lokal yang nyaman.",
    duration: "± 60 Menit",
    priceDisplay: "Mulai Rp 1.500.000",
    priceShort: "Mulai Rp 1,5jt",
    value: "Cabut Gigi Bungsu (Mulai Rp 1.500.000)",
  },
];
