// Barrel export untuk seluruh mock data (14 tabel sesuai prisma/schema.prisma).
// Catatan arsitektur: komponen/halaman TIDAK BOLEH mengimpor dari /data secara langsung.
// Gunakan selalu fungsi async di /lib/data/*.ts.

export { adminData } from "./admin";
export { beritaData, kategoriData } from "./berita";
export { albumData, fotoData } from "./galeri";
export {
  alurPendaftaranData,
  infoPendaftaranData,
  jadwalPsbData,
  persyaratanData,
} from "./pendaftaran";
export { pengurusData, profilData } from "./profil";
export { programPendidikanData } from "./program";
export { fasilitasData } from "./fasilitas";
export { tautanEksternalData } from "./tautan";
