import { tautanEksternalData } from "@/data/tautan";
import type { TautanEksternal } from "@/types/database";

/** Mengambil seluruh tautan eksternal (virtual tour + media sosial). */
export async function getAllTautanEksternal(): Promise<TautanEksternal[]> {
  // TODO: backend — ganti dengan prisma.tautanEksternal.findMany({ orderBy: { id: "asc" } })
  return [...tautanEksternalData];
}

/** Mengambil tautan Virtual Tour utama. */
export async function getVirtualTourLink(): Promise<TautanEksternal | null> {
  // TODO: backend — ganti dengan prisma.tautanEksternal.findFirst({ where: { jenis: "virtual_tour" } })
  const found = tautanEksternalData.find(
    (item) => item.jenis === "virtual_tour",
  );
  return found ? { ...found } : null;
}

/** Mengambil seluruh tautan media sosial (selain virtual_tour). */
export async function getMediaSosialLinks(): Promise<TautanEksternal[]> {
  // TODO: backend — ganti dengan prisma.tautanEksternal.findMany({ where: { NOT: { jenis: "virtual_tour" } } })
  return tautanEksternalData.filter((item) => item.jenis !== "virtual_tour");
}
