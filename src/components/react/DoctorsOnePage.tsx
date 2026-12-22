import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";

interface OnePageDoctor {
  name: string;
  specialty: string;
  almaMater: string;
  sip: string;
  photo: string;
  schedules: { days: string; time: string; muted?: boolean }[];
}

interface DoctorsOnePageProps {
  doctors: OnePageDoctor[];
}

export default function DoctorsOnePage({ doctors }: DoctorsOnePageProps) {
  const handleSelectDoctor = (name: string) => {
    window.dispatchEvent(new CustomEvent("sentosa1p:select-doctor", { detail: { name } }));
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="dokter" className="scroll-mt-12 bg-surface-soft py-16 sm:py-24 border-t border-hairline/70">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl space-y-2.5">
            <p className="text-xs font-display font-semibold uppercase tracking-[0.14em] text-aqua-dark">
              Tim Dokter &amp; Jadwal
            </p>
            <h2 className="font-display font-semibold text-3xl sm:text-5xl leading-[1.08] tracking-[-0.035em] text-ink">
              Dokter Gigi &amp; Spesialis Berizin Resmi
            </h2>
          </div>
          <p className="text-sm text-muted max-w-sm leading-relaxed">
            Jadwal berikut adalah jadwal praktik rutin mingguan. Konfirmasi jam kunjungan akhir langsung bersama admin via WhatsApp.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {doctors.map((doc, idx) => (
            <motion.article
              key={doc.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="group flex flex-col justify-between bg-white rounded-[26px] p-4 border border-hairline/80"
            >
              <div>
                <div className="relative aspect-[4/4.6] rounded-[20px] overflow-hidden bg-surface">
                  <img
                    src={doc.photo}
                    alt={doc.name}
                    className="w-full h-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-white/92 backdrop-blur-md px-2.5 py-1 text-[10.5px] font-semibold text-ink shadow-sm">
                    <ShieldCheck className="w-3 h-3 text-aqua" />
                    SIP Aktif
                  </span>
                </div>

                <div className="pt-4 px-1 space-y-1">
                  <p className="text-[11px] font-semibold text-aqua-dark">{doc.specialty}</p>
                  <h3 className="font-display font-bold text-base text-ink leading-snug">
                    {doc.name}
                  </h3>
                  <p className="text-[11px] text-subtle">{doc.almaMater}</p>
                </div>

                <dl className="mt-4 pt-3 border-t border-hairline space-y-1.5 px-1 text-[11px]">
                  {doc.schedules.map((sch) => (
                    <div key={sch.days} className="flex flex-wrap justify-between gap-x-2 gap-y-0.5">
                      <dt className="text-muted shrink-0">{sch.days}</dt>
                      <dd className={`text-right tabular-nums ml-auto ${sch.muted ? "text-subtle italic" : "text-ink font-medium"}`}>
                        {sch.time}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <button
                type="button"
                onClick={() => handleSelectDoctor(doc.name)}
                className="mt-5 w-full min-h-10 rounded-full bg-surface hover:bg-aqua text-ink hover:text-white font-display font-semibold text-xs px-4 py-2 transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Pilih Dokter</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
