import { ArrowRight, Check, ChevronDown, Copy, ShieldCheck } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import WhatsAppIcon from "./WhatsAppIcon";

interface QuickService {
  id: string;
  name: string;
  priceShort: string;
  value: string;
}

interface QuickDoctor {
  name: string;
  specialty: string;
}

interface ScheduleChip {
  label: string;
  value: string;
}

interface QuickBookingOnePageProps {
  clinicName: string;
  waNumber: string;
  services: QuickService[];
  doctors: QuickDoctor[];
  scheduleChips: ScheduleChip[];
  points: string[];
}

export default function QuickBookingOnePage({
  clinicName,
  waNumber,
  services,
  doctors,
  scheduleChips,
  points,
}: QuickBookingOnePageProps) {
  const [selectedServiceId, setSelectedServiceId] = useState(services[1]?.id || services[0]?.id || "");
  const [selectedDoctor, setSelectedDoctor] = useState("Dokter Tersedia");
  const [selectedSchedule, setSelectedSchedule] = useState(scheduleChips[1]?.value || scheduleChips[0]?.value || "");
  const [nama, setNama] = useState("");
  const [catatan, setCatatan] = useState("");
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const onService = (e: Event) => {
      const id = (e as CustomEvent<{ id: string }>).detail?.id;
      if (id && services.some((s) => s.id === id)) setSelectedServiceId(id);
    };
    const onDoctor = (e: Event) => {
      const name = (e as CustomEvent<{ name: string }>).detail?.name;
      if (name) setSelectedDoctor(name);
    };
    window.addEventListener("sentosa1p:select-service", onService);
    window.addEventListener("sentosa1p:select-doctor", onDoctor);
    return () => {
      window.removeEventListener("sentosa1p:select-service", onService);
      window.removeEventListener("sentosa1p:select-doctor", onDoctor);
    };
  }, [services]);

  const activeService = useMemo(
    () => services.find((s) => s.id === selectedServiceId) || services[0],
    [services, selectedServiceId]
  );

  const waMessage = useMemo(
    () => `Halo Admin ${clinicName}, saya ingin reservasi kunjungan:

*Nama:* ${nama.trim() || "[Nama Anda]"}
*Layanan:* ${activeService?.value || "Konsultasi"}
*Dokter:* ${selectedDoctor}
*Preferensi Waktu:* ${selectedSchedule}
*Catatan:* ${catatan.trim() || "-"}

Mohon info ketersediaan jadwalnya ya. Terima kasih.`,
    [activeService?.value, catatan, clinicName, nama, selectedDoctor, selectedSchedule]
  );

  const waHref = `https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`;

  const handleCopy = async () => {
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(waMessage);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
    copyTimerRef.current = window.setTimeout(() => setCopyStatus("idle"), 2200);
  };

  return (
    <section id="booking" className="scroll-mt-12 bg-canvas py-16 sm:py-24">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="rounded-[28px] bg-surface-soft border border-hairline overflow-hidden grid lg:grid-cols-12">
          {/* Left Static Quick Form (7 cols) — NO fake "Penuh" slots */}
          <div className="lg:col-span-7 p-6 sm:p-9 lg:p-11 space-y-8">
            <div className="space-y-2.5">
              <p className="text-xs font-display font-semibold uppercase tracking-[0.14em] text-aqua-dark">
                Reservasi Cepat via WhatsApp
              </p>
              <h2 className="font-display font-semibold text-3xl sm:text-4xl leading-[1.12] tracking-[-0.03em] text-ink text-balance">
                Pilih Preferensi, Konfirmasi via Admin
              </h2>
              <p className="text-sm text-muted leading-relaxed max-w-xl">
                Tidak perlu daftar akun atau memilih slot rumit. Kirim preferensi Anda dan admin kami akan mengonfirmasi jam pasti via WhatsApp.
              </p>
            </div>

            {/* Services Symmetrical Grid */}
            <div className="space-y-3">
              <span className="block text-xs font-display font-semibold text-ink">
                1. Pilih Layanan
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                {services.map((srv) => {
                  const active = srv.id === selectedServiceId;
                  return (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => setSelectedServiceId(srv.id)}
                      aria-pressed={active}
                      className={`group rounded-2xl border px-3.5 py-3 text-left transition cursor-pointer flex items-start justify-between gap-2 ${
                        active
                          ? "border-aqua bg-aqua text-white shadow-sm"
                          : "border-hairline bg-white text-ink hover:border-aqua"
                      }`}
                    >
                      <span className="min-w-0">
                        <span className="block text-xs font-display font-semibold leading-snug">
                          {srv.name}
                        </span>
                        <span
                          className={`block text-[11px] mt-1 tabular-nums ${
                            active ? "text-white/85" : "text-subtle"
                          }`}
                        >
                          {srv.priceShort}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition ${
                          active
                            ? "border-white/70 bg-white text-aqua-dark"
                            : "border-hairline bg-surface text-transparent"
                        }`}
                      >
                        <Check className="w-2.5 h-2.5" strokeWidth={3} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Doctor & Time Preference */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="quickDoctor" className="block text-xs font-display font-semibold text-ink mb-2">
                  2. Preferensi Dokter
                </label>
                <div className="relative">
                  <select
                    id="quickDoctor"
                    value={selectedDoctor}
                    onChange={(e) => setSelectedDoctor(e.target.value)}
                    className="w-full appearance-none bg-white border border-hairline focus:border-aqua rounded-2xl px-4 py-3 pr-10 text-sm text-ink focus:outline-none transition"
                  >
                    <option value="Dokter Tersedia">Bebas (Dokter Tersedia)</option>
                    {doctors.map((d) => (
                      <option key={d.name} value={d.name}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-muted absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label htmlFor="quickName" className="block text-xs font-display font-semibold text-ink mb-2">
                  3. Nama Anda
                </label>
                <input
                  id="quickName"
                  type="text"
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="Contoh: Raka Pratama"
                  className="w-full bg-white border border-hairline focus:border-aqua rounded-2xl px-4 py-3 text-sm text-ink placeholder:text-subtle focus:outline-none transition"
                />
              </div>
            </div>

            {/* Preferred Schedule Chips */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-display font-semibold text-ink">
                  4. Preferensi Waktu Kunjungan
                </span>
                <span className="text-[11px] text-subtle">Konfirmasi final oleh admin WA</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {scheduleChips.map((chip) => {
                  const active = selectedSchedule === chip.value;
                  return (
                    <button
                      key={chip.value}
                      type="button"
                      onClick={() => setSelectedSchedule(chip.value)}
                      className={`px-3 py-2.5 rounded-2xl border text-xs font-display font-semibold transition cursor-pointer text-center ${
                        active
                          ? "border-ink bg-ink text-white"
                          : "border-hairline bg-white text-ink hover:border-aqua"
                      }`}
                    >
                      {chip.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="quickNote" className="block text-xs font-display font-semibold text-ink mb-2">
                Catatan Keluhan (Opsional)
              </label>
              <input
                id="quickNote"
                type="text"
                value={catatan}
                onChange={(e) => setCatatan(e.target.value)}
                placeholder="Misal: Gigi kanan bawah ngilu saat minum dingin"
                className="w-full bg-white border border-hairline focus:border-aqua rounded-2xl px-4 py-3 text-sm text-ink placeholder:text-subtle focus:outline-none transition"
              />
            </div>

            <ul className="space-y-2 pt-2 border-t border-hairline">
              {points.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-xs text-muted">
                  <Check className="w-4 h-4 text-aqua shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Summary Card (5 cols) */}
          <div className="lg:col-span-5 bg-ink text-white p-6 sm:p-9 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="pb-5 border-b border-white/12">
                <p className="text-[11px] font-display font-semibold uppercase tracking-[0.14em] text-aqua-light">
                  Ringkasan Pesan
                </p>
                <h3 className="font-display font-bold text-2xl text-white mt-1">
                  Siap Dikirim ke Admin
                </h3>
              </div>

              <dl className="space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-white/50 shrink-0">Layanan</dt>
                  <dd className="min-w-0 break-words text-right font-medium text-white leading-snug">
                    {activeService?.name}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/50 shrink-0">Estimasi</dt>
                  <dd className="min-w-0 text-right font-semibold text-aqua-light tabular-nums">
                    {activeService?.priceShort}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/50 shrink-0">Dokter</dt>
                  <dd className="min-w-0 break-words text-right font-medium text-white leading-snug">
                    {selectedDoctor}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/50 shrink-0">Preferensi</dt>
                  <dd className="min-w-0 break-words text-right font-medium text-white leading-snug">
                    {selectedSchedule}
                  </dd>
                </div>
              </dl>

              <div className="rounded-2xl bg-white/6 border border-white/10 p-4 flex items-start gap-3 text-xs text-white/75 leading-relaxed">
                <ShieldCheck className="w-4 h-4 text-aqua-light shrink-0 mt-0.5" />
                <span>
                  Ini adalah <strong className="text-white">preferensi jadwal</strong>. Ketersediaan akhir akan dikonfirmasi admin via WhatsApp sebelum Anda berangkat.
                </span>
              </div>
            </div>

            <div className="mt-8 space-y-2.5">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-12 bg-aqua hover:bg-aqua-light text-white font-display font-semibold text-sm py-3.5 px-5 rounded-full transition flex items-center justify-center gap-2.5 shadow-aqua-glow group"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Kirim Reservasi via WhatsApp</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="w-full min-h-11 bg-white/8 hover:bg-white/14 text-white font-medium text-xs py-3 px-4 rounded-full transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5 text-aqua-light" />
                <span>
                  {copyStatus === "copied"
                    ? "Pesan Berhasil Disalin!"
                    : copyStatus === "error"
                      ? "Gagal menyalin pesan"
                      : "Salin Format Pesan"}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
