import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { Profil, TautanEksternal } from "@/types/database";
import { FULL_NAV_ITEMS } from "./nav-items";
import { SocialIcon } from "./SocialIcon";

interface FooterProps {
  profil: Profil;
  virtualTour: TautanEksternal | null;
  mediaSosial: TautanEksternal[];
}

export function Footer({ profil, virtualTour, mediaSosial }: FooterProps) {
  const waUrl = buildWhatsAppUrl(
    profil.telepon,
    "Assalamu'alaikum, saya ingin menghubungi Pondok Pesantren Darurrahman Sumenep.",
  );

  return (
    <footer className="bg-primary-dark text-white">
      <div className="h-1 w-full bg-gradient-to-r from-primary via-gold to-primary" />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Kolom 1: Logo + Deskripsi + Sosial */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/images/placeholder/logo-darurrahman.svg"
                alt={`Logo ${profil.nama}`}
                width={44}
                height={44}
                className="h-11 w-11 rounded-xl border border-gold/40"
              />
              <div>
                <p className="font-heading text-base font-bold leading-tight text-white">
                  Darurrahman
                </p>
                <p className="text-xs text-white/75">
                  Sumenep • Sejak {profil.tahun_berdiri}
                </p>
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-white/80">
              Pusat informasi resmi {profil.nama}. Memadukan pendidikan formal
              SMP &amp; SMA Yayasan Abdullah serta pendidikan diniyah berjenjang.
            </p>

            {mediaSosial.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {mediaSosial.map((tautan) => (
                  <a
                    key={tautan.id}
                    href={tautan.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={tautan.nama}
                    title={tautan.nama}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/90 transition-all hover:border-gold hover:bg-gold hover:text-primary-dark"
                  >
                    <SocialIcon tautan={tautan} className="h-4 w-4" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Kolom 2: Tautan Cepat */}
          <div className="space-y-4">
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-gold">
              Tautan Cepat
            </h2>
            <ul className="space-y-2.5 text-sm">
              {FULL_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/80 transition-colors hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              {virtualTour && (
                <li>
                  <a
                    href={virtualTour.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-white/80 transition-colors hover:text-gold"
                  >
                    <span>Virtual Tour</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Kolom 3: Kontak Kami */}
          <div className="space-y-4">
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-gold">
              Kontak Kami
            </h2>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <span className="leading-relaxed">{profil.alamat}</span>
              </li>
              <li>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 transition-colors hover:text-gold"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <span>{profil.telepon}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${profil.email}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-gold"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <span className="break-all">{profil.email}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Kolom 4: Lokasi / Peta */}
          <div className="space-y-4">
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-gold">
              Lokasi Pesantren
            </h2>
            {profil.peta_embed ? (
              <div className="overflow-hidden rounded-xl border border-white/15 bg-white/5">
                <iframe
                  title={`Peta Lokasi ${profil.nama}`}
                  src={profil.peta_embed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-44 w-full border-0"
                />
              </div>
            ) : (
              <div className="flex h-44 items-center justify-center rounded-xl border border-dashed border-white/25 bg-white/5 px-4 text-center text-xs text-white/70">
                Peta lokasi akan ditampilkan setelah diatur melalui dashboard admin.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-[#174632]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-center text-xs text-white/70 sm:flex-row sm:px-6 lg:px-8">
          <p>
            &copy; 2026 {profil.nama}. Hak Cipta Dilindungi.
          </p>
          <p>Pendidikan Formal &amp; Diniyah • Sumenep, Jawa Timur</p>
        </div>
      </div>
    </footer>
  );
}
