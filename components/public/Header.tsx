"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ExternalLink, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Profil, TautanEksternal } from "@/types/database";
import { MobileDrawer } from "./MobileDrawer";
import { isNavItemActive, PUBLIC_NAV_ITEMS } from "./nav-items";

interface HeaderProps {
  profil: Profil;
  virtualTour: TautanEksternal | null;
  mediaSosial: TautanEksternal[];
}

export function Header({ profil, virtualTour, mediaSosial }: HeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Efek shrink & shadow saat halaman digulir
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Tutup drawer mobile saat berpindah route
  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full border-b bg-surface/95 backdrop-blur-md transition-all duration-300",
          scrolled
            ? "border-border shadow-[0_6px_24px_-8px_rgba(31,90,65,0.16)]"
            : "border-border/70",
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 transition-all duration-300 sm:gap-4 sm:px-6 lg:px-8",
            scrolled ? "h-16" : "h-[74px]",
          )}
        >
          {/* Kiri: Logo + Nama Pesantren */}
          <Link
            href="/"
            className="flex min-w-0 shrink items-center gap-2 sm:gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
          >
            <Image
              src="/images/placeholder/logo-darurrahman.svg"
              alt={`Logo ${profil.nama}`}
              width={40}
              height={40}
              className={cn(
                "shrink-0 rounded-xl transition-all duration-300",
                scrolled ? "h-8 w-8 sm:h-9 sm:w-9" : "h-9 w-9 sm:h-10 sm:w-10",
              )}
            />
            <div className="min-w-0 leading-tight">
              <span className="block truncate font-heading text-[13px] font-bold text-primary-dark sm:text-[15px]">
                Darurrahman
              </span>
              <span className="hidden truncate text-[11px] font-medium text-ink-muted sm:block">
                Pondok Pesantren • Sumenep
              </span>
            </div>
          </Link>

          {/* Tengah: Menu Utama Desktop (Opsi A — 6 item ringkas & lega) */}
          <nav aria-label="Navigasi Utama" className="hidden lg:block">
            <ul className="flex items-center gap-1.5 xl:gap-2.5">
              {PUBLIC_NAV_ITEMS.map((item) => {
                const active = isNavItemActive(
                  pathname,
                  item.href,
                  item.matchPrefix,
                );
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative inline-flex items-center whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                        active
                          ? "bg-primary-soft text-primary-dark font-semibold"
                          : "text-ink hover:bg-surface-muted hover:text-primary",
                      )}
                    >
                      {item.label}
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute bottom-0.5 left-3 right-3 h-0.5 rounded-full bg-gold"
                        />
                      )}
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
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface-muted hover:text-primary"
                  >
                    <span>Virtual Tour</span>
                    <ExternalLink
                      className="h-3.5 w-3.5 opacity-70"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              )}
            </ul>
          </nav>

          {/* Kanan: Tombol Daftar Santri Baru (SELALU TERLIHAT termasuk di mobile, di luar hamburger) + Hamburger */}
          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/pendaftaran"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-primary px-3 py-2 text-[11px] font-semibold leading-none text-white shadow-sm transition-all duration-200 hover:bg-primary-dark hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:px-5 sm:py-2.5 sm:text-xs"
            >
              Daftar Santri Baru
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Buka menu navigasi"
              aria-expanded={drawerOpen}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-primary-dark transition-colors hover:bg-primary-soft lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        pathname={pathname}
        profil={profil}
        virtualTour={virtualTour}
        mediaSosial={mediaSosial}
      />
    </>
  );
}
