import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";

interface TestimonialItem {
  name: string;
  treatment: string;
  quoteLead: string;
  quoteHighlight: string;
  quoteEnd: string;
  photo: string;
}

interface TestimonialSpotlightProps {
  femalePhoto: string;
  malePhoto: string;
  patientAltPhoto: string;
}

export default function TestimonialSpotlight({
  femalePhoto,
  malePhoto,
  patientAltPhoto,
}: TestimonialSpotlightProps) {
  const items: TestimonialItem[] = [
    {
      name: "Nadia Sekar",
      treatment: "Perawatan Ortodonti (Behel)",
      quoteLead: "Kontrol behel di sini terasa ",
      quoteHighlight: "modern, lembut, dan biayanya transparan.",
      quoteEnd: " Datang sesuai jadwal yang dikonfirmasi admin tanpa antre lama.",
      photo: femalePhoto,
    },
    {
      name: "Aditya Wibowo",
      treatment: "Tambal Estetik & Scaling",
      quoteLead: "Booking via WhatsApp sangat ",
      quoteHighlight: "cepat, jelas, dan tepat waktu.",
      quoteEnd: " drg. Budi menjelaskan kondisi tambalan dengan sangat sabar dan detail.",
      photo: malePhoto,
    },
    {
      name: "Rina Kusuma",
      treatment: "Bleaching Gigi",
      quoteLead: "Pertama kali bleaching dan hasilnya ",
      quoteHighlight: "cerah alami tanpa rasa ngilu berlebih.",
      quoteEnd: " Ruangannya bersih dan admin selalu ramah membantu jadwal kunjungan.",
      photo: patientAltPhoto,
    },
  ];

  const [index, setIndex] = useState(0);
  const current = items[index];
  const secondary = items[(index + 1) % items.length];

  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setIndex((i) => (i + 1) % items.length);

  return (
    <section id="ulasan" className="scroll-mt-12 bg-surface-soft py-16 sm:py-24 border-y border-hairline/70">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-3 flex lg:flex-col justify-between items-start gap-6">
            <p className="text-xs font-display font-semibold uppercase tracking-[0.14em] text-muted">
              Ulasan Pasien
            </p>
            <div className="hidden lg:block space-y-3 pt-14">
              <div className="w-28 aspect-[3/4] rounded-2xl overflow-hidden bg-white">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={secondary.name}
                    src={secondary.photo}
                    alt={secondary.name}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                </AnimatePresence>
              </div>
              <div className="flex items-center justify-between gap-2 text-[11px] text-subtle">
                <span>Pasien Bahagia</span>
                <span className="tabular-nums">2026</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-8 min-h-[210px] sm:min-h-[230px] lg:min-h-[250px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.name}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6"
              >
                <blockquote className="font-display text-2xl sm:text-[32px] leading-[1.24] tracking-[-0.025em] text-subtle font-normal">
                  <span className="text-aqua text-3xl mr-1">“</span>
                  <span className="text-ink font-medium">{current.quoteLead}</span>
                  <span className="text-ink font-bold">{current.quoteHighlight}</span>
                  <span className="text-muted">{current.quoteEnd}</span>
                </blockquote>

                <div>
                  <p className="font-display font-bold text-base text-ink">{current.name}</p>
                  <p className="text-xs text-muted mt-0.5">{current.treatment}</p>
                </div>
              </motion.div>
            </AnimatePresence>
            <p className="text-[11px] text-subtle">Ulasan simulasi demo · rating 4.9 / 5.0 Google Maps</p>
          </div>

          <div className="lg:col-span-3 flex flex-row lg:flex-col items-end justify-between gap-6">
            <div className="w-32 sm:w-40 lg:w-full max-w-[200px] aspect-[3/3.6] rounded-[24px] overflow-hidden bg-white shadow-[0_18px_40px_-22px_rgba(13,20,24,0.18)]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.name}
                  src={current.photo}
                  alt={current.name}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </AnimatePresence>
            </div>

            <div className="flex items-center gap-2.5 lg:mt-6">
              <button
                type="button"
                onClick={prev}
                aria-label="Ulasan sebelumnya"
                className="h-10 w-10 sm:h-11 sm:w-11 rounded-full bg-white hover:bg-surface border border-hairline text-ink flex items-center justify-center transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Ulasan berikutnya"
                className="h-10 w-10 sm:h-11 sm:w-11 rounded-full bg-aqua hover:bg-aqua-dark text-white flex items-center justify-center transition shadow-aqua-glow cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
