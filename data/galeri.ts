import type { Album, Foto } from "@/types/database";

export const albumData: Album[] = [
  {
    id: 1,
    judul: "Kegiatan Belajar & Mengaji",
    slug: "kegiatan-belajar-dan-mengaji",
    deskripsi:
      "Dokumentasi suasana pembelajaran harian di kelas formal SMP-SMA Yayasan Abdullah serta halaqah pendidikan diniyah.",
    cover: "/images/placeholder/galeri-default.svg",
    tanggal: "2026-12-05",
  },
  {
    id: 2,
    judul: "Peringatan Hari Besar Islam",
    slug: "peringatan-hari-besar-islam",
    deskripsi:
      "Momen kebersamaan santri, dewan guru, dan wali santri dalam peringatan Maulid Nabi dan doa bersama.",
    cover: "/images/placeholder/galeri-default.svg",
    tanggal: "2026-11-28",
  },
  {
    id: 3,
    judul: "Lingkungan & Fasilitas Pesantren",
    slug: "lingkungan-dan-fasilitas-pesantren",
    deskripsi:
      "Potret sudut lingkungan asrama, masjid, ruang kelas, dan area belajar terbuka yang asri dan nyaman.",
    cover: "/images/placeholder/fasilitas-default.svg",
    tanggal: "2026-10-18",
  },
  {
    id: 4,
    judul: "Ekstrakurikuler & Kebersamaan Santri",
    slug: "ekstrakurikuler-dan-kebersamaan-santri",
    deskripsi:
      "Berbagai aktivitas pengembangan bakat seperti muhadhoroh, hadrah, pramuka, dan olahraga santri.",
    cover: "/images/placeholder/galeri-default.svg",
    tanggal: "2026-09-23",
  },
];

export const fotoData: Foto[] = [
  { id: 1, album_id: 1, file: "/images/placeholder/galeri-default.svg", keterangan: "Suasana halaqah pagi di serambi masjid" },
  { id: 2, album_id: 1, file: "/images/placeholder/program-default.svg", keterangan: "Pembelajaran kelas formal Yayasan Abdullah" },
  { id: 3, album_id: 1, file: "/images/placeholder/berita-default.svg", keterangan: "Musyawarah materi diniyah tingkat Wustho" },
  { id: 4, album_id: 1, file: "/images/placeholder/galeri-default.svg", keterangan: "Setoran hafalan juz 'amma dan surat pilihan" },
  { id: 5, album_id: 2, file: "/images/placeholder/pengumuman-default.svg", keterangan: "Pembukaan acara peringatan Maulid Nabi" },
  { id: 6, album_id: 2, file: "/images/placeholder/galeri-default.svg", keterangan: "Pembacaan shalawat bersama grup hadrah" },
  { id: 7, album_id: 2, file: "/images/placeholder/berita-default.svg", keterangan: "Doa bersama dipandu dewan pengasuh" },
  { id: 8, album_id: 3, file: "/images/placeholder/fasilitas-default.svg", keterangan: "Tampak depan masjid utama pesantren" },
  { id: 9, album_id: 3, file: "/images/placeholder/program-default.svg", keterangan: "Ruang kelas dan perpustakaan santri" },
  { id: 10, album_id: 3, file: "/images/placeholder/fasilitas-default.svg", keterangan: "Area asrama putra dan taman belajar" },
  { id: 11, album_id: 4, file: "/images/placeholder/galeri-default.svg", keterangan: "Latihan pidato tiga bahasa (muhadhoroh)" },
  { id: 12, album_id: 4, file: "/images/placeholder/berita-default.svg", keterangan: "Kerja bakti menjaga kebersihan halaman" },
  { id: 13, album_id: 4, file: "/images/placeholder/galeri-default.svg", keterangan: "Kegiatan olahraga pagi santri" },
];
