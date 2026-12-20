import { fasilitasData } from "@/data/fasilitas";
import type { Fasilitas } from "@/types/database";

/** Mengambil daftar fasilitas pesantren. */
export async function getAllFasilitas(): Promise<Fasilitas[]> {
  // TODO: backend — ganti dengan prisma.fasilitas.findMany({ orderBy: { id: "asc" } })
  return [...fasilitasData];
}
