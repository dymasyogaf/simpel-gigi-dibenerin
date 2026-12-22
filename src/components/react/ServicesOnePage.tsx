import { motion } from "framer-motion";
import { ArrowUpRight, ShieldCheck } from "lucide-react";

interface OnePageService {
  id: string;
  name: string;
  description: string;
  duration: string;
  priceDisplay: string;
}

interface ServicesOnePageProps {
  services: OnePageService[];
  patientPhoto: string;
  licenseNumber: string;
}

export default function ServicesOnePage({
  services,
  patientPhoto,
  licenseNumber,
}: ServicesOnePageProps) {
  const handlePick = (id: string) => {
    window.dispatchEvent(new CustomEvent("sentosa1p:select-service", { detail: { id } }));
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="layanan" className="scroll-mt-12 bg-canvas py-16 sm:py-24">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Asymmetric Intro */}
        <div className="grid lg:grid-cols-12 gap-8 items-start mb-12 sm:mb-16">
          <div className="lg:col-span-4">
            <p className="text-xs font-display font-semibold uppercase tracking-[0.14em] text-muted">
              Layanan &amp; Estimasi Biaya
            </p>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8"
          >
            <h2 className="font-display font-medium text-[28px] sm:text-[38px] lg:text-[42px] leading-[1.16] tracking-[-0.03em] text-ink">
              Daftar perawatan gigi dengan{" "}
              <span className="text-aqua">biaya transparan</span> sejak awal—tanpa kejutan setelah tindakan.
            </h2>
          </motion.div>
        </div>

        {/* Highlight Bento Strip */}
        <div className="grid lg:grid-cols-12 gap-5 mb-14">
          <div className="lg:col-span-5 rounded-[26px] bg-gradient-to-br from-[#37B4C9] to-[#1A93AA] text-white p-7 sm:p-8 flex flex-col justify-between min-h-[260px] lg:h-[310px]">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/18 px-3 py-1 text-[11px] font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              Izin Resmi Kemenkes
            </span>
            <div className="space-y-2 mt-6">
              <p className="font-display text-xl sm:text-2xl font-semibold leading-snug">
                Sterilisasi Autoclave Class-B &amp; rincian biaya tertulis.
              </p>
              <p className="text-xs font-mono text-white/80">Izin: {licenseNumber}</p>
            </div>
          </div>

          <div className="lg:col-span-7 relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:h-[310px] overflow-hidden rounded-[26px] bg-surface">
            <img
              src={patientPhoto}
              alt="Pasien nyaman di ruang perawatan Sentosa Dental Care"
              className="absolute inset-0 w-full h-full object-cover object-[50%_34%]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-transparent" />
            <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-7 text-white">
              <p className="text-[11px] uppercase tracking-[0.14em] text-white/80 font-medium">
                Kenyamanan Pasien
              </p>
              <p className="font-display font-semibold text-lg sm:text-xl mt-0.5">
                Perawatan lembut &amp; komunikatif untuk keluarga
              </p>
            </div>
          </div>
        </div>

        {/* Clean Hairline Services Grid (zero box soup) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2 border-t border-hairline pt-2">
          {services.map((srv) => (
            <button
              key={srv.id}
              type="button"
              onClick={() => handlePick(srv.id)}
              className="group text-left py-6 border-b border-hairline hover:border-aqua flex flex-col justify-between gap-4 transition cursor-pointer"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display font-bold text-lg text-ink group-hover:text-aqua-dark transition">
                    {srv.name}
                  </h3>
                  <span className="shrink-0 inline-flex h-8 w-8 items-center justify-center rounded-full bg-surface group-hover:bg-aqua text-ink group-hover:text-white transition">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
                <p className="text-sm text-muted mt-1.5 leading-relaxed">{srv.description}</p>
              </div>
              <div className="flex items-center justify-between gap-4 pt-1">
                <span className="font-display font-bold text-base text-ink tabular-nums">
                  {srv.priceDisplay}
                </span>
                <span className="text-xs text-subtle tabular-nums">{srv.duration}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
