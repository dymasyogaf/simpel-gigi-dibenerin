import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowLeft, ArrowRight, Menu, Star, X } from "lucide-react";
import { useEffect, useState } from "react";
import { BRAND_TOOTH_PATH, ONE_PAGE_NAV } from "../../data/navigation";
import WhatsAppIcon from "./WhatsAppIcon";

interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  headline: string;
  subline: string;
  cardTitle: string;
}

interface ServiceChip {
  id: string;
  label: string;
}

interface HeroOnePageProps {
  shortName: string;
  city: string;
  ratingScore: string;
  reviewCount: string;
  thumbImage: string;
  waHref: string;
  slides: HeroSlide[];
  chips: ServiceChip[];
  hoursRule: {
    weekdayOpen: number;
    weekdayClose: number;
    sundayOpen: number;
    sundayClose: number;
  };
}

const steps = [
  { num: "01", title: "Pilih Layanan", desc: "Estimasi biaya jelas" },
  { num: "02", title: "Pilih Preferensi", desc: "Dokter & sesi waktu" },
  { num: "03", title: "Kirim ke Admin", desc: "Format WA otomatis" },
  { num: "04", title: "Konfirmasi Hadir", desc: "Nyaman tanpa antre" },
];

export default function HeroOnePage({
  shortName,
  city,
  ratingScore,
  reviewCount,
  thumbImage,
  waHref,
  slides,
  chips,
  hoursRule,
}: HeroOnePageProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeNav, setActiveNav] = useState("#beranda");
  const [paused, setPaused] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [clinicOpen, setClinicOpen] = useState(true);
  const [statusLabel, setStatusLabel] = useState("Klinik Buka · Hari Ini");

  useEffect(() => {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Jakarta",
      weekday: "short",
      hour: "numeric",
      hour12: false,
    }).formatToParts(new Date());
    const weekday = parts.find((p) => p.type === "weekday")?.value;
    const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 12);
    const isSunday = weekday === "Sun";
    const isOpen = isSunday
      ? hour >= hoursRule.sundayOpen && hour < hoursRule.sundayClose
      : hour >= hoursRule.weekdayOpen && hour < hoursRule.weekdayClose;
    setClinicOpen(isOpen);
    setStatusLabel(isOpen ? "Klinik Buka · Hari Ini" : "Reservasi WA 24 Jam");
  }, [hoursRule]);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  const current = slides[activeSlide] || slides[0];

  const handleSelectChip = (id: string) => {
    window.dispatchEvent(new CustomEvent("sentosa1p:select-service", { detail: { id } }));
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="beranda" className="bg-canvas px-2.5 sm:px-4 lg:px-5 pt-2.5 sm:pt-3.5 pb-0">
      <div className="mx-auto max-w-[1400px]">
        <div
          className="relative overflow-hidden rounded-[22px] sm:rounded-[32px] bg-[#162028] h-[800px] min-[400px]:h-[760px] sm:h-[780px] lg:h-[700px] flex flex-col justify-between shadow-[0_24px_60px_-30px_rgba(13,20,24,0.32)]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Crossfading Photography */}
          <AnimatePresence mode="sync">
            <motion.img
              key={current.id}
              src={current.image}
              alt={current.alt}
              initial={{ opacity: 0, scale: 1.045 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 h-full w-full object-cover object-[76%_center] sm:object-right"
              loading="eager"
              decoding="async"
            />
          </AnimatePresence>

          {/* Vignette for Crisp Contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0C151B]/88 via-[#0C151B]/52 to-[#0C151B]/12 sm:from-[#0C151B]/85 sm:via-[#0C151B]/42 sm:to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0C151B]/72 via-transparent to-[#0C151B]/32"
          />

          {/* Floating Inside-Hero Pill Nav */}
          <header className="relative z-30 flex items-center justify-between gap-4 px-4 sm:px-8 lg:px-11 pt-4 sm:pt-7">
            <a href="#beranda" className="inline-flex items-center gap-2.5 text-white group focus:outline-none">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/18 backdrop-blur-md border border-white/25 transition group-hover:scale-105">
                <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
                  <path d={BRAND_TOOTH_PATH} fill="#FFFFFF" />
                </svg>
              </span>
              <span className="font-display font-extrabold text-[19px] tracking-tight text-white">
                {shortName}
              </span>
            </a>

            <nav
              aria-label="Navigasi Utama"
              className="hidden lg:flex items-center gap-1 rounded-full glass-hero-solid p-1.5 shadow-[0_12px_32px_-12px_rgba(13,20,24,0.28)]"
            >
              {ONE_PAGE_NAV.map((item) => {
                const isActive = activeNav === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setActiveNav(item.href)}
                    className={`relative px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors ${
                      isActive ? "text-ink font-semibold" : "text-muted hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="onePageNavPill"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-surface border border-hairline/80"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href="#booking"
                className="hidden sm:inline-flex items-center gap-2 rounded-full bg-ink/90 hover:bg-aqua text-white border border-white/15 backdrop-blur-md px-5 py-2.5 text-xs font-display font-semibold transition"
              >
                <span>Reservasi</span>
              </a>
              <button
                type="button"
                aria-label="Toggle Menu"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((o) => !o)}
                className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full glass-hero-solid text-ink cursor-pointer"
              >
                {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="lg:hidden absolute right-4 left-4 top-[68px] rounded-3xl bg-white/98 backdrop-blur-lg p-3 shadow-2xl border border-hairline flex flex-col gap-1 z-40"
                >
                  {ONE_PAGE_NAV.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => {
                        setActiveNav(item.href);
                        setMenuOpen(false);
                      }}
                      className={`px-4 py-3 rounded-2xl text-sm font-medium flex items-center justify-between transition ${
                        activeNav === item.href
                          ? "bg-aqua-soft text-aqua-dark font-semibold"
                          : "text-ink hover:bg-surface"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="w-4 h-4 text-subtle" />
                    </a>
                  ))}
                  <a
                    href="#booking"
                    onClick={() => setMenuOpen(false)}
                    className="mt-1 px-4 py-3 rounded-2xl bg-aqua text-white text-sm font-display font-semibold text-center"
                  >
                    Reservasi via WhatsApp
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </header>

          {/* Main Hero Body */}
          <div className="relative z-20 flex-1 flex flex-col justify-center px-4 sm:px-8 lg:px-11 py-5 sm:py-8 lg:py-10">
            <div className="grid lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-end">
              <div className="lg:col-span-7 space-y-4 sm:space-y-5 lg:space-y-6">
                <div className="min-h-[192px] min-[400px]:min-h-[210px] sm:min-h-[238px] lg:min-h-[268px] flex flex-col justify-end">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="space-y-3 sm:space-y-4"
                    >
                      <h1 className="font-display font-bold text-white text-[33px] min-[400px]:text-[38px] leading-[1.05] sm:text-[54px] lg:text-[62px] tracking-[-0.035em] max-w-xl">
                        {current.headline}
                      </h1>
                      <p className="text-white/80 text-[13px] sm:text-base leading-relaxed max-w-md">
                        {current.subline}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <a
                    href="#booking"
                    className="inline-flex items-center gap-3 rounded-full bg-white hover:bg-surface text-ink pl-6 pr-2 py-2 font-display font-semibold text-sm transition group shadow-lg shadow-black/15"
                  >
                    <span>Booking Jadwal</span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink group-hover:bg-aqua text-white transition">
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </a>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full glass-hero hover:bg-white hover:text-ink hover:border-white text-white px-5 py-3 text-xs sm:text-sm font-display font-medium transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Tanya Admin</span>
                  </a>
                </div>

                <div className="pt-2 sm:pt-3 lg:pt-5">
                  <div className="glass-hero rounded-2xl p-2.5 max-w-[275px] sm:max-w-[295px] text-white flex items-center gap-3.5">
                    <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-white/15">
                      <img
                        src={thumbImage}
                        alt="Suasana ruang perawatan klinik"
                        className="h-full w-full object-cover"
                      />
                      <span
                        className={`absolute top-1.5 left-1.5 h-2.5 w-2.5 rounded-full ring-2 ring-white/80 ${
                          clinicOpen ? "bg-emerald-400" : "bg-amber-400"
                        }`}
                      />
                    </div>
                    <div className="min-w-0 pr-1">
                      <p className="text-[11px] text-white/75 font-medium truncate">{statusLabel}</p>
                      <p className="font-display font-semibold text-xs leading-snug text-white mt-0.5 min-h-[2.75em] line-clamp-2">
                        {current.cardTitle}
                      </p>
                      <div className="flex items-center gap-1.5 mt-1.5 text-[11px] font-medium">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span className="tabular-nums">{ratingScore}</span>
                        <span className="text-white/60 truncate">({reviewCount})</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex lg:justify-end">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 w-full sm:w-auto">
                  {chips.map((chip) => (
                    <motion.button
                      key={chip.id}
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => handleSelectChip(chip.id)}
                      className="glass-hero hover:bg-white hover:text-ink hover:border-white focus-visible:bg-white focus-visible:text-ink focus-visible:border-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 text-white text-[11px] sm:text-xs font-display font-medium px-2.5 sm:px-4 py-2.5 rounded-full transition-colors cursor-pointer whitespace-nowrap text-center"
                    >
                      {chip.label}
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Hairline Meta & Slide Switcher */}
          <div className="relative z-20 border-t border-white/18 px-4 sm:px-8 lg:px-11 py-4 flex items-center justify-between gap-4 text-[11px] sm:text-xs text-white/80">
            <span className="hidden sm:inline font-medium tracking-wide">{city}</span>

            <div className="flex items-center gap-3 mx-auto sm:mx-0">
              <button
                type="button"
                aria-label="Slide sebelumnya"
                onClick={() => setActiveSlide((p) => (p - 1 + slides.length) % slides.length)}
                className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 hover:text-white transition cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/60"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Prev</span>
              </button>
              <span className="font-display font-bold text-white tabular-nums tracking-wider">
                {String(activeSlide + 1).padStart(2, "0")}{" "}
                <span className="text-white/45">/ {String(slides.length).padStart(2, "0")}</span>
              </span>
              <button
                type="button"
                aria-label="Slide berikutnya"
                onClick={() => setActiveSlide((p) => (p + 1) % slides.length)}
                className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 hover:text-white transition cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/60"
              >
                <span className="hidden sm:inline">Next</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <a
              href="#layanan"
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-white transition"
            >
              <span>Scroll untuk Detail</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* 4-Step Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 border-b border-hairline">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className={`py-5 sm:py-6 px-3 sm:px-5 text-center flex flex-col items-center justify-center ${
                i !== 0 ? "md:border-l md:border-hairline" : ""
              } ${i === 1 || i === 3 ? "border-l border-hairline" : ""} ${
                i >= 2 ? "border-t border-hairline md:border-t-0" : ""
              }`}
            >
              <span className="text-[11px] font-display font-semibold text-aqua tracking-wider mb-0.5 tabular-nums">
                {step.num}
              </span>
              <p className="font-display font-semibold text-xs sm:text-sm text-ink">{step.title}</p>
              <p className="text-[11px] text-subtle mt-0.5">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
