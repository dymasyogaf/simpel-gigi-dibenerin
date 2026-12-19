import type { ImageMetadata } from "astro";
import reviewerAditya from "../assets/images/reviewer-aditya.jpg";
import reviewerNadia from "../assets/images/reviewer-nadia.jpg";
import reviewerFajar from "../assets/images/reviewer-fajar.jpg";
import reviewerRina from "../assets/images/reviewer-rina.jpg";
import reviewerBagus from "../assets/images/reviewer-bagus.jpg";
import reviewerSiti from "../assets/images/reviewer-siti.jpg";

export interface ReviewItem {
  name: string;
  timeAgo: string;
  rating: number;
  quote: string;
  treatment: string;
  avatar: ImageMetadata;
}

export const REVIEWS: ReviewItem[] = [
  {
    name: "Aditya Wibowo",
    timeAgo: "2 minggu lalu",
    rating: 5,
    quote:
      "“Datang sesuai jam slot, langsung masuk ruang perawatan tanpa antre. drg. Budi menjelaskan kondisi tambalan dengan sangat sabar dan detail.”",
    treatment: "Tambal Estetik & Scaling",
    avatar: reviewerAditya,
  },
  {
    name: "Nadia Sekar",
    timeAgo: "1 bulan lalu",
    rating: 5,
    quote:
      "“Kontrol behel rutin bersama drg. Anisa sudah 8 bulan dan progresnya rapi. Kliniknya bersih, modern, dan biayanya transparan sesuai estimasi awal.”",
    treatment: "Perawatan Ortodonti (Behel)",
    avatar: reviewerNadia,
  },
  {
    name: "Fajar Hidayat",
    timeAgo: "3 minggu lalu",
    rating: 5,
    quote:
      "“Awalnya takut operasi gigi bungsu, tapi drg. Clara sangat tenang dan prosedurnya minim nyeri. Parkir luas dan admin WA sangat responsif.”",
    treatment: "Bedah Gigi Bungsu",
    avatar: reviewerFajar,
  },
  {
    name: "Rina Kusuma",
    timeAgo: "1 minggu lalu",
    rating: 5,
    quote:
      "“Pertama kali coba bleaching gigi bersama drg. Dimas, hasilnya cerah alami tanpa rasa ngilu berlebih. Penjelasannya juga komunikatif.”",
    treatment: "Bleaching Gigi",
    avatar: reviewerRina,
  },
  {
    name: "Bagus Prasetyo",
    timeAgo: "5 hari lalu",
    rating: 5,
    quote:
      "“Scaling karang gigi dengan alat ultrasonik di sini benar-benar nyaman. Kondisi gigi juga diperlihatkan lewat kamera intraoral sebelum dan sesudah.”",
    treatment: "Scaling Karang Gigi",
    avatar: reviewerBagus,
  },
  {
    name: "Siti Rahayu",
    timeAgo: "2 bulan lalu",
    rating: 5,
    quote:
      "“Konsultasi gigi keluarga jadi lebih tenang. Ruang tunggunya nyaman, jadwal dokter akurat, dan rincian biaya langsung diinformasikan sejak awal.”",
    treatment: "Konsultasi & Cek Gigi",
    avatar: reviewerSiti,
  },
];
