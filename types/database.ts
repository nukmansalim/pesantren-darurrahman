// ==============================================================================
// Definisi tipe TypeScript — cerminan persis dari 14 tabel di prisma/schema.prisma
// Dipakai oleh mock data (/data), lapisan akses data (/lib/data), dan seluruh UI.
// ==============================================================================

export type TipeBerita = "berita" | "pengumuman";
export type StatusBerita = "draft" | "terbit";
export type JenisProgram = "formal" | "diniyah";
export type JenisTautan =
  | "virtual_tour"
  | "instagram"
  | "youtube"
  | "facebook"
  | "lainnya";

// ------------------------------------------------------------------------------
// 1. admin
// ------------------------------------------------------------------------------
export interface Admin {
  id: number;
  nama: string;
  email: string;
  // TODO: backend — password_hash hanya ada di server/Prisma, jangan pernah dikirim ke client
  password_hash: string;
  created_at: string;
}

/** Versi aman entitas admin tanpa password_hash untuk ditampilkan di UI. */
export type AdminPublic = Omit<Admin, "password_hash">;

// ------------------------------------------------------------------------------
// 2. kategori
// ------------------------------------------------------------------------------
export interface Kategori {
  id: number;
  nama: string;
  slug: string;
}

// ------------------------------------------------------------------------------
// 3. berita
// ------------------------------------------------------------------------------
export interface Berita {
  id: number;
  admin_id: number;
  kategori_id: number;
  tipe: TipeBerita;
  judul: string;
  slug: string;
  isi: string;
  gambar: string | null;
  status: StatusBerita;
  created_at: string;
}

export interface BeritaWithRelations extends Berita {
  admin: AdminPublic;
  kategori: Kategori;
}

// ------------------------------------------------------------------------------
// 4. album
// ------------------------------------------------------------------------------
export interface Album {
  id: number;
  judul: string;
  slug: string;
  deskripsi: string | null;
  cover: string | null;
  tanggal: string;
}

// ------------------------------------------------------------------------------
// 5. foto
// ------------------------------------------------------------------------------
export interface Foto {
  id: number;
  album_id: number;
  file: string;
  keterangan: string | null;
}

export interface AlbumWithCount extends Album {
  jumlah_foto: number;
}

export interface AlbumWithFoto extends Album {
  foto: Foto[];
}

// ------------------------------------------------------------------------------
// 6. info_pendaftaran
// ------------------------------------------------------------------------------
export interface InfoPendaftaran {
  id: number;
  tahun_ajaran: string;
  deskripsi: string;
  status_dibuka: boolean;
  kontak: string;
  brosur: string | null;
  aktif: boolean;
}

// ------------------------------------------------------------------------------
// 7. alur_pendaftaran
// ------------------------------------------------------------------------------
export interface AlurPendaftaran {
  id: number;
  info_id: number;
  urutan: number;
  judul: string;
  deskripsi: string;
}

// ------------------------------------------------------------------------------
// 8. persyaratan
// ------------------------------------------------------------------------------
export interface Persyaratan {
  id: number;
  info_id: number;
  deskripsi: string;
}

// ------------------------------------------------------------------------------
// 9. jadwal_psb
// ------------------------------------------------------------------------------
export interface JadwalPsb {
  id: number;
  info_id: number;
  gelombang: string;
  tanggal_mulai: string;
  tanggal_selesai: string;
  keterangan: string | null;
}

export interface InfoPendaftaranLengkap extends InfoPendaftaran {
  alur_pendaftaran: AlurPendaftaran[];
  persyaratan: Persyaratan[];
  jadwal_psb: JadwalPsb[];
}

// ------------------------------------------------------------------------------
// 10. profil
// ------------------------------------------------------------------------------
export interface Profil {
  id: number;
  nama: string;
  sejarah: string;
  visi: string;
  misi: string;
  alamat: string;
  telepon: string;
  email: string;
  tahun_berdiri: string;
  peta_embed: string | null;
}

// ------------------------------------------------------------------------------
// 11. pengurus
// ------------------------------------------------------------------------------
export interface Pengurus {
  id: number;
  profil_id: number;
  nama: string;
  jabatan: string;
  foto: string | null;
  urutan: number;
}

export interface ProfilWithPengurus extends Profil {
  pengurus: Pengurus[];
}

// ------------------------------------------------------------------------------
// 12. program_pendidikan
// ------------------------------------------------------------------------------
export interface ProgramPendidikan {
  id: number;
  jenis: JenisProgram;
  jenjang: string;
  nama: string;
  slug: string;
  deskripsi: string;
  kurikulum: string;
  gambar: string | null;
  urutan: number;
}

// ------------------------------------------------------------------------------
// 13. fasilitas
// ------------------------------------------------------------------------------
export interface Fasilitas {
  id: number;
  nama: string;
  deskripsi: string;
  foto: string | null;
}

// ------------------------------------------------------------------------------
// 14. tautan_eksternal
// ------------------------------------------------------------------------------
export interface TautanEksternal {
  id: number;
  nama: string;
  jenis: JenisTautan;
  url: string;
  ikon: string | null;
}
