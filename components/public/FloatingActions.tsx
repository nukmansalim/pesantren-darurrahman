"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import { WhatsAppIcon } from "./SocialIcon";

interface FloatingActionsProps {
  telepon: string;
  namaPesantren: string;
}

export function FloatingActions({
  telepon,
  namaPesantren,
}: FloatingActionsProps) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const waUrl = buildWhatsAppUrl(
    telepon,
    `Assalamu'alaikum, saya ingin bertanya tentang informasi ${namaPesantren}.`,
  );

  return (
    <div className="fixed bottom-5 right-5 z-30 flex flex-col items-center gap-3">
      {/* Tombol Back to Top */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Kembali ke atas"
        title="Kembali ke atas"
        className={cn(
          "inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-primary-dark shadow-lg transition-all duration-300 hover:border-primary hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
          showTop
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0",
        )}
      >
        <ArrowUp className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Tombol WhatsApp Melayang */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Hubungi via WhatsApp"
        title="Hubungi via WhatsApp"
        className="group relative inline-flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_-4px_rgba(37,211,102,0.55)] transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
      >
        <WhatsAppIcon className="h-6 w-6" />
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg bg-primary-dark px-3 py-1.5 text-xs font-medium text-white shadow-md transition-opacity group-hover:opacity-100 sm:block opacity-0">
          Hubungi Kami via WhatsApp
        </span>
      </a>
    </div>
  );
}
