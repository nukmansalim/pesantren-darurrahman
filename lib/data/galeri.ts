import { albumData, fotoData } from "@/data/galeri";
import type { AlbumWithCount, AlbumWithFoto, Foto } from "@/types/database";

/** Mengambil seluruh album galeri beserta jumlah foto di dalamnya. */
export async function getAllAlbum(): Promise<AlbumWithCount[]> {
  // TODO: backend — ganti dengan prisma.album.findMany({ orderBy: { tanggal: "desc" }, include: { _count: { select: { foto: true } } } })
  return [...albumData]
    .sort(
      (a, b) => new Date(b.tanggal).getTime() - new Date(a.tanggal).getTime(),
    )
    .map((album) => ({
      ...album,
      jumlah_foto: fotoData.filter((f) => f.album_id === album.id).length,
    }));
}

/** Mengambil satu album beserta seluruh foto di dalamnya berdasarkan slug. */
export async function getAlbumBySlug(
  slug: string,
): Promise<AlbumWithFoto | null> {
  // TODO: backend — ganti dengan prisma.album.findUnique({ where: { slug }, include: { foto: true } })
  const album = albumData.find((item) => item.slug === slug);
  if (!album) return null;
  return {
    ...album,
    foto: fotoData.filter((f) => f.album_id === album.id),
  };
}

/** Mengambil seluruh foto (dipakai untuk statistik/admin). */
export async function getAllFoto(): Promise<Foto[]> {
  // TODO: backend — ganti dengan prisma.foto.findMany()
  return [...fotoData];
}
