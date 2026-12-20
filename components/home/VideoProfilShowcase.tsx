"use client";

import { useEffect, useState } from "react";
import { Play, X } from "lucide-react";

interface VideoProfilShowcaseProps {
  namaPesantren: string;
}

export function VideoProfilShowcase({
  namaPesantren,
}: VideoProfilShowcaseProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <div className="relative mx-auto w-full max-w-4xl overflow-hidden rounded-3xl border border-white/20 bg-primary-dark shadow-2xl">
        {/* Background placeholder berwarna untuk thumbnail video */}
        <div
          className="relative flex aspect-[16/8.2] min-h-[260px] w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#234E42] via-[#1B3F33] to-[#2C5B44] p-6 text-center sm:min-h-[360px]"
        >
          {/* Motif abstrak ringan */}
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gold/15 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-white/10 blur-2xl"
          />

          <div className="absolute left-4 top-4 rounded-md bg-black/35 px-2.5 py-1 text-[11px] font-medium text-white/80">
            Foto Placeholder 3 — Thumbnail Video Profil
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Putar Video Profil Pesantren"
            className="relative z-10 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gold text-[#1A2822] shadow-xl transition-transform duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold/50 sm:h-18 sm:w-18"
          >
            <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
          </button>

          <h3 className="relative z-10 mt-5 text-lg font-bold text-white sm:text-xl">
            Video Profil Pesantren
          </h3>
          <p className="relative z-10 mt-1 max-w-md text-xs text-white/85 sm:text-sm">
            Kenali lebih dekat suasana belajar dan kehidupan santri di{" "}
            {namaPesantren}
          </p>
        </div>
      </div>

      {/* Modal preview video placeholder */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Video Profil Pesantren"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            aria-label="Tutup jendela video"
            onClick={() => setOpen(false)}
            className="absolute inset-0 h-full w-full"
          />
          <div className="relative z-10 w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-primary-dark shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 text-white">
              <p className="font-heading text-sm font-semibold">
                Video Profil — {namaPesantren}
              </p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Tutup"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            {/* TODO: backend — ganti dengan iframe YouTube dari kolom profil/tautan_eksternal */}
            <div className="flex aspect-video w-full flex-col items-center justify-center bg-gradient-to-br from-[#163A2C] to-[#235440] px-6 text-center text-white">
              <Play className="h-12 w-12 text-gold opacity-80" aria-hidden="true" />
              <p className="mt-3 font-heading text-base font-semibold">
                Video Profil Segera Tersedia
              </p>
              <p className="mt-1 max-w-md text-xs text-white/75">
                Area ini akan menampilkan video YouTube resmi pesantren setelah
                tautan video dihubungkan pada Tahap 7 (Backend).
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
