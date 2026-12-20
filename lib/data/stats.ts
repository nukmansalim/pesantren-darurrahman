import { beritaData } from "@/data/berita";
import { albumData, fotoData } from "@/data/galeri";
import { programPendidikanData } from "@/data/program";
import { fasilitasData } from "@/data/fasilitas";

export interface DashboardStats {
  totalBerita: number;
  totalPengumuman: number;
  totalAlbum: number;
  totalFoto: number;
  totalProgram: number;
  totalFasilitas: number;
}

/** Mengambil ringkasan jumlah konten untuk kartu statistik Dashboard Admin. */
export async function getDashboardStats(): Promise<DashboardStats> {
  // TODO: backend — ganti dengan prisma.* .count() paralel (Promise.all)
  return {
    totalBerita: beritaData.filter((b) => b.tipe === "berita").length,
    totalPengumuman: beritaData.filter((b) => b.tipe === "pengumuman").length,
    totalAlbum: albumData.length,
    totalFoto: fotoData.length,
    totalProgram: programPendidikanData.length,
    totalFasilitas: fasilitasData.length,
  };
}
