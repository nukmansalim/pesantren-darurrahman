import { Mail, Phone } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { Profil, TautanEksternal } from "@/types/database";
import { SocialIcon } from "./SocialIcon";

interface TopBarProps {
  profil: Profil;
  mediaSosial: TautanEksternal[];
}

export function TopBar({ profil, mediaSosial }: TopBarProps) {
  const waUrl = buildWhatsAppUrl(
    profil.telepon,
    "Assalamu'alaikum, saya ingin bertanya mengenai informasi Pondok Pesantren Darurrahman Sumenep.",
  );

  return (
    <div className="bg-primary-dark text-white/95 text-xs border-b border-white/10">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-4">
          <a
            href={`mailto:${profil.email}`}
            className="inline-flex min-w-0 items-center gap-1.5 transition-colors hover:text-gold"
          >
            <Mail className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
            <span className="truncate">{profil.email}</span>
          </a>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 transition-colors hover:text-gold sm:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
            <span className="whitespace-nowrap">{profil.telepon}</span>
          </a>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <span className="hidden text-[11px] text-white/70 md:inline">
            Ikuti Kami:
          </span>
          {mediaSosial.map((tautan) => (
            <a
              key={tautan.id}
              href={tautan.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={tautan.nama}
              title={tautan.nama}
              className="inline-flex h-6 w-6 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/10 hover:text-gold"
            >
              <SocialIcon tautan={tautan} className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
