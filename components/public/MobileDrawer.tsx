"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ChevronDown,
  ExternalLink,
  Mail,
  Phone,
  X,
} from "lucide-react";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import type { Profil, TautanEksternal } from "@/types/database";
import { FULL_NAV_ITEMS, isNavItemActive } from "./nav-items";
import { SocialIcon } from "./SocialIcon";

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  pathname: string;
  profil: Profil;
  virtualTour: TautanEksternal | null;
  mediaSosial: TautanEksternal[];
}

export function MobileDrawer({
  open,
  onClose,
  pathname,
  profil,
  virtualTour,
  mediaSosial,
}: MobileDrawerProps) {
  const [socialOpen, setSocialOpen] = useState(false);

  // Tutup drawer dengan tombol Escape dan kunci scroll body saat drawer terbuka
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  const waUrl = buildWhatsAppUrl(
    profil.telepon,
    "Assalamu'alaikum, saya ingin mendapatkan informasi Pondok Pesantren Darurrahman Sumenep.",
  );

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 lg:hidden transition-opacity duration-300",
        open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
      )}
      aria-hidden={!open}
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Tutup menu navigasi"
        tabIndex={open ? 0 : -1}
        onClick={onClose}
        className="absolute inset-0 h-full w-full bg-primary-dark/55 backdrop-blur-[2px]"
      />

      {/* Panel Off-Canvas */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Menu Navigasi"
        className={cn(
          "absolute right-0 top-0 flex h-full w-[min(86vw,340px)] flex-col bg-surface shadow-2xl transition-transform duration-300 ease-out",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        {/* Header Drawer */}
        <div className="flex items-center justify-between border-b border-border bg-primary-soft px-4 py-3.5">
          <Link
            href="/"
            onClick={onClose}
            className="flex min-w-0 items-center gap-2.5"
          >
            <Image
              src="/images/placeholder/logo-darurrahman.svg"
              alt={`Logo ${profil.nama}`}
              width={36}
              height={36}
              className="h-9 w-9 shrink-0 rounded-xl"
            />
            <div className="min-w-0">
              <p className="truncate font-heading text-sm font-bold text-primary-dark leading-tight">
                Darurrahman
              </p>
              <p className="truncate text-[11px] text-ink-muted">
                Sumenep, Jawa Timur
              </p>
            </div>
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup menu"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-ink transition-colors hover:bg-primary-tint hover:text-primary-dark"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Daftar Menu */}
        <nav
          aria-label="Navigasi Mobile"
          className="flex-1 overflow-y-auto px-3 py-4"
        >
          <ul className="space-y-1">
            {FULL_NAV_ITEMS.map((item) => {
              const active = isNavItemActive(
                pathname,
                item.href,
                item.matchPrefix,
              );
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                      active
                        ? "bg-primary-soft text-primary-dark font-semibold border-l-4 border-primary"
                        : "text-ink hover:bg-surface-muted hover:text-primary",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}

            {virtualTour && (
              <li>
                <a
                  href={virtualTour.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-surface-muted hover:text-primary"
                >
                  <span>Virtual Tour</span>
                  <ExternalLink
                    className="h-4 w-4 text-ink-muted"
                    aria-hidden="true"
                  />
                </a>
              </li>
            )}

            {/* Accordion Media Sosial */}
            {mediaSosial.length > 0 && (
              <li>
                <button
                  type="button"
                  onClick={() => setSocialOpen((prev) => !prev)}
                  aria-expanded={socialOpen}
                  className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-surface-muted hover:text-primary"
                >
                  <span>Media Sosial</span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 text-ink-muted transition-transform duration-200",
                      socialOpen && "rotate-180",
                    )}
                    aria-hidden="true"
                  />
                </button>
                {socialOpen && (
                  <ul className="mt-1 space-y-0.5 pl-4">
                    {mediaSosial.map((tautan) => (
                      <li key={tautan.id}>
                        <a
                          href={tautan.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={onClose}
                          className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-ink-muted transition-colors hover:bg-primary-soft hover:text-primary-dark"
                        >
                          <SocialIcon tautan={tautan} className="h-4 w-4" />
                          <span>{tautan.nama}</span>
                          <ExternalLink
                            className="ml-auto h-3.5 w-3.5 opacity-60"
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            )}
          </ul>
        </nav>

        {/* Footer Drawer: Kontak & Ikon Sosial */}
        <div className="border-t border-border bg-primary-soft/70 p-4 space-y-3">
          <div className="space-y-1.5 text-xs text-ink-muted">
            <a
              href={`mailto:${profil.email}`}
              className="flex items-center gap-2 hover:text-primary-dark"
            >
              <Mail className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span className="truncate">{profil.email}</span>
            </a>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-primary-dark"
            >
              <Phone className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>{profil.telepon}</span>
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {mediaSosial.map((tautan) => (
              <a
                key={tautan.id}
                href={tautan.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={tautan.nama}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface text-primary-dark transition-colors hover:border-primary hover:bg-primary hover:text-white"
              >
                <SocialIcon tautan={tautan} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
