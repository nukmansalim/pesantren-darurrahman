// Lapisan akses data tunggal (Data Access Layer).
// Seluruh halaman dan komponen wajib mengimpor dari sini, bukan dari /data/*.
// Di Tahap 7 (Backend), cukup ubah implementasi fungsi di folder ini ke Prisma.

export * from "./admin";
export * from "./berita";
export * from "./fasilitas";
export * from "./galeri";
export * from "./pendaftaran";
export * from "./profil";
export * from "./program";
export * from "./stats";
export * from "./tautan";
