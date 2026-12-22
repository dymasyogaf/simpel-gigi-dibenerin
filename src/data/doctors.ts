import type { ImageMetadata } from "astro";
import drAnisa from "../assets/images/spa-dr-anisa.jpg";
import drBudi from "../assets/images/spa-dr-budi.jpg";
import drClara from "../assets/images/spa-dr-clara.jpg";
import drDimas from "../assets/images/spa-dr-dimas.jpg";

export interface DoctorSchedule {
  days: string;
  time: string;
  muted?: boolean;
}

export interface DoctorItem {
  name: string;
  specialty: string;
  almaMater: string;
  sip: string;
  photo: ImageMetadata;
  schedules: DoctorSchedule[];
}

export const DOCTORS: DoctorItem[] = [
  {
    name: "drg. Anisa Rahmawati, Sp.Ort",
    specialty: "Spesialis Ortodonti",
    almaMater: "Universitas Gadjah Mada (UGM)",
    sip: "SIP: 503/0412/DKK/2025",
    photo: drAnisa,
    schedules: [
      { days: "Senin – Rabu", time: "09.00 – 14.00 WIB" },
      { days: "Kamis – Jumat", time: "14.00 – 20.00 WIB" },
      { days: "Akhir Pekan", time: "10.00 – 15.00 (Sabtu)" },
    ],
  },
  {
    name: "drg. Budi Santoso, Sp.KG",
    specialty: "Konservasi Gigi",
    almaMater: "Universitas Indonesia (UI)",
    sip: "SIP: 503/0518/DKK/2025",
    photo: drBudi,
    schedules: [
      { days: "Senin – Rabu", time: "14.00 – 21.00 WIB" },
      { days: "Kamis – Jumat", time: "09.00 – 15.00 WIB" },
      { days: "Akhir Pekan", time: "09.00 – 14.00 (Sabtu)" },
    ],
  },
  {
    name: "drg. Clara Wijaya, Sp.BM",
    specialty: "Spesialis Bedah Mulut",
    almaMater: "Universitas Airlangga (Unair)",
    sip: "SIP: 503/0624/DKK/2025",
    photo: drClara,
    schedules: [
      { days: "Senin – Rabu", time: "Dengan Perjanjian", muted: true },
      { days: "Kamis – Jumat", time: "15.00 – 21.00 WIB" },
      { days: "Akhir Pekan", time: "10.00 – 16.00 (Minggu)" },
    ],
  },
  {
    name: "drg. Dimas Pratama",
    specialty: "Dokter Gigi Umum",
    almaMater: "Universitas Gadjah Mada (UGM)",
    sip: "SIP: 503/0731/DKK/2025",
    photo: drDimas,
    schedules: [
      { days: "Senin – Rabu", time: "09.00 – 16.00 WIB" },
      { days: "Kamis – Jumat", time: "09.00 – 16.00 WIB" },
      { days: "Akhir Pekan", time: "10.00 – 16.00 (Sab–Min)" },
    ],
  },
];
