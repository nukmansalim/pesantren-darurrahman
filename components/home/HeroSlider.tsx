"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { SocialIcon } from "@/components/public/SocialIcon";
import { cn } from "@/lib/utils";
import type { Profil, TautanEksternal } from "@/types/database";
import { GoldPillButton } from "./GoldPillButton";

interface HeroSlide {
  badge: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  ctaExternal?: boolean;
  bgClass: string;
  placeholderLabel: string;
  /** Path foto latar di folder public, mis. "/images/hero/hero-1.jpg" (disarankan 1920x1080). Kosongkan untuk memakai latar warna. */
  foto?: string;
}

interface HeroSliderProps {
  profil: Profil;
  mediaSosial: TautanEksternal[];
  virtualTour: TautanEksternal | null;
}

export function HeroSlider({
  profil,
  mediaSosial,
  virtualTour,
}: HeroSliderProps) {
  const slides: HeroSlide[] = [
    {
      badge: `Sejak ${profil.tahun_berdiri}`,
      title: "Membina Generasi Berilmu, Berakhlak Mulia & Mandiri",
      subtitle: `${profil.nama} — Pendidikan Formal SMP & SMA Yayasan Abdullah serta Pendidikan Diniyah Berjenjang.`,
      ctaLabel: "Informasi Pendaftaran",
      ctaHref: "/pendaftaran",
      bgClass: "from-[#174634] via-[#246349] to-[#1A3E32]",
      placeholderLabel: "Foto Placeholder 1A — Latar Hero Utama Pesantren",
      foto: "/images/hero/hero-1.jpg", // ganti mis. "/images/hero/hero-1.jpg"
    },
    {
      badge: "Pendidikan Terpadu",
      title: "Sinergi Kurikulum Formal & Tradisi Keilmuan Diniyah",
      subtitle:
        "Program terstruktur mulai dari Isti'dad, Awaliyah, Wustho, hingga Ulya berpadu dengan pembelajaran modern.",
      ctaLabel: "Lihat Program Pendidikan",
      ctaHref: "/program-pendidikan",
      bgClass: "from-[#1E4F3D] via-[#2A6F55] to-[#214536]",
      placeholderLabel: "Foto Placeholder 1B — Latar Kegiatan Belajar Santri",
      foto: "/images/hero/hero-2.jpg", // ganti mis. "/images/hero/hero-2.jpg"
    },
    {
      badge: "Jelajahi Pesantren",
      title: "Kenali Lingkungan Asri & Fasilitas Belajar Darurrahman",
      subtitle:
        "Akses informasi profil, fasilitas asrama, kegiatan harian, serta kunjungan virtual pesantren secara mudah.",
      ctaLabel: virtualTour ? "Virtual Tour" : "Lihat Profil",
      ctaHref: virtualTour ? virtualTour.url : "/profil",
      ctaExternal: Boolean(virtualTour),
      bgClass: "from-[#1B4938] via-[#2D6650] to-[#1A3D2F]",
      placeholderLabel: "Foto Placeholder 1C — Latar Lingkungan & Masjid",
      foto: "/images/hero/hero-4.jpg", // ganti mis. "/images/hero/hero-3.jpg"
    },
  ];

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  const goNext = () => setActive((prev) => (prev + 1) % slides.length);
  const goPrev = () =>
    setActive((prev) => (prev - 1 + slides.length) % slides.length);

  const current = slides[active];

  return (
    <section
      aria-label="Sorotan Utama"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative flex flex-col justify-center overflow-hidden bg-primary-dark text-white md:min-h-[min(calc(100svh-111px),860px)]"
    >
      {/* Background slider placeholder berwarna (mudah diganti foto asli nanti) */}
      {slides.map((slide, idx) => (
        <div
          key={slide.placeholderLabel}
          aria-hidden="true"
          className={cn(
            "absolute inset-0 bg-gradient-to-br transition-opacity duration-700",
            slide.bgClass,
            idx === active ? "opacity-100" : "opacity-0",
          )}
        >
          {slide.foto ? (
            <Image
              src={slide.foto}
              alt=""
              fill
              priority={idx === 0}
              quality={80}
              sizes="100vw"
              className="object-cover object-[center_40%]"
            />
          ) : (
            <>
              {/* Ornamen geometris halus bernuansa islami (latar sementara tanpa foto) */}
              <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-gold/15 blur-3xl" />
              <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-white/8 blur-3xl" />
              <div
                className="absolute inset-0 opacity-[0.07]"
                style={{
                  backgroundImage:
                    "linear-gradient(45deg, #ffffff 1px, transparent 1px), linear-gradient(-45deg, #c9a24b 1px, transparent 1px)",
                  backgroundSize: "48px 48px",
                }}
              />
            </>
          )}
        </div>
      ))}

      {/* Dark scrim agar teks selalu kontras & mudah dibaca */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#10261D]/80 via-[#10261D]/50 to-[#10261D]/20"
      />

      {/* Label halus penanda placeholder foto */}
      {!current.foto && (
        <div className="pointer-events-none absolute bottom-3 left-4 z-10 hidden rounded-md bg-black/30 px-2.5 py-1 text-[10px] font-medium tracking-wide text-white/75 backdrop-blur-sm sm:block">
          {current.placeholderLabel}
        </div>
      )}

      {/* Konten utama hero */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:px-8 lg:py-28">
        {/* Rail kiri: FOLLOW US vertikal (tampil di desktop) */}
        <div className="hidden lg:col-span-1 lg:flex lg:flex-col lg:items-center lg:gap-4">
          <span
            className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            Follow Us
          </span>
          <span className="h-10 w-px bg-white/40" aria-hidden="true" />
          <div className="flex flex-col items-center gap-2.5">
            {mediaSosial.slice(0, 3).map((tautan) => (
              <a
                key={tautan.id}
                href={tautan.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={tautan.nama}
                title={tautan.nama}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/40 text-white/90 transition-all hover:border-gold hover:bg-gold hover:text-primary-dark"
              >
                <SocialIcon tautan={tautan} className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>

        {/* Kolom tengah: Copy hero & CTA */}
        <div className="space-y-5 lg:col-span-9 lg:pl-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-primary/80 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>{current.badge}</span>
          </div>

          <h1
            key={`title-${active}`}
            className="max-w-3xl text-3xl font-bold leading-tight tracking-tight text-white animate-fade-up sm:text-4xl lg:text-[48px] lg:leading-[1.18]"
          >
            {current.title}
          </h1>

          <p
            key={`sub-${active}`}
            className="max-w-2xl text-sm leading-relaxed text-white/90 animate-fade-up sm:text-base"
          >
            {current.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <GoldPillButton
              href={current.ctaHref}
              label={current.ctaLabel}
              external={current.ctaExternal}
              variant="gold"
            />
            {virtualTour && !current.ctaExternal && (
              <a
                href={virtualTour.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-white/40 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                Virtual Tour
              </a>
            )}
          </div>

          {/* Label placeholder di mobile */}
          <p className="text-[11px] font-medium text-white/65 sm:hidden">
            {current.placeholderLabel}
          </p>
        </div>

        {/* Kolom kanan: Kontrol panah slider (vertikal di desktop, horizontal di mobile) */}
        <div className="flex items-center justify-between gap-4 lg:col-span-2 lg:flex-col lg:items-end lg:justify-center">
          <div className="flex items-center gap-2 lg:hidden">
            {slides.map((slide, idx) => (
              <button
                key={slide.badge}
                type="button"
                aria-label={`Tampilkan slide ${idx + 1}`}
                aria-current={idx === active ? "true" : undefined}
                onClick={() => setActive(idx)}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  idx === active ? "w-7 bg-gold" : "w-2 bg-white/45",
                )}
              />
            ))}
          </div>

          <div className="flex items-center gap-2 lg:flex-col">
            <button
              type="button"
              onClick={goNext}
              aria-label="Slide berikutnya"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-primary-dark shadow-lg transition-transform hover:scale-105 hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Slide sebelumnya"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-primary-dark shadow-lg transition-transform hover:scale-105 hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Indikator dots bawah di desktop */}
      <div className="relative z-10 hidden items-center justify-center gap-2 pb-6 lg:flex">
        {slides.map((slide, idx) => (
          <button
            key={slide.badge}
            type="button"
            aria-label={`Tampilkan slide ${idx + 1}`}
            aria-current={idx === active ? "true" : undefined}
            onClick={() => setActive(idx)}
            className={cn(
              "h-2 rounded-full transition-all duration-300",
              idx === active
                ? "w-8 bg-gold"
                : "w-2 bg-white/40 hover:bg-white/70",
            )}
          />
        ))}
      </div>
    </section>
  );
}