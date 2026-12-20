export interface PublicNavItem {
  label: string;
  fullLabel?: string;
  href: string;
  matchPrefix?: boolean;
}

/** Menu utama desktop (Opsi A): ringkas, 5 tautan internal + Virtual Tour + CTA "Daftar Santri Baru". */
export const PUBLIC_NAV_ITEMS: PublicNavItem[] = [
  { label: "Beranda", href: "/", matchPrefix: false },
  { label: "Profil", href: "/profil", matchPrefix: true },
  {
    label: "Program",
    fullLabel: "Program Pendidikan",
    href: "/program-pendidikan",
    matchPrefix: true,
  },
  {
    label: "Berita",
    fullLabel: "Berita & Pengumuman",
    href: "/berita",
    matchPrefix: true,
  },
  { label: "Galeri", href: "/galeri", matchPrefix: true },
];

/** Daftar tautan lengkap untuk Footer & Drawer Mobile (termasuk Prestasi Alumni & Informasi Pendaftaran). */
export const FULL_NAV_ITEMS: PublicNavItem[] = [
  ...PUBLIC_NAV_ITEMS.map((item) => ({
    ...item,
    label: item.fullLabel ?? item.label,
  })),
  {
    label: "Prestasi Alumni",
    href: "/prestasi-alumni",
    matchPrefix: true,
  },
  {
    label: "Informasi Pendaftaran",
    href: "/pendaftaran",
    matchPrefix: true,
  },
];

export function isNavItemActive(
  pathname: string,
  href: string,
  matchPrefix = true,
): boolean {
  if (href === "/") return pathname === "/";
  if (!matchPrefix) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}