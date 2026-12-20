import { programPendidikanData } from "@/data/program";
import type { JenisProgram, ProgramPendidikan } from "@/types/database";

/** Mengambil seluruh program pendidikan terurut. */
export async function getAllProgram(): Promise<ProgramPendidikan[]> {
  // TODO: backend — ganti dengan prisma.programPendidikan.findMany({ orderBy: { urutan: "asc" } })
  return [...programPendidikanData].sort((a, b) => a.urutan - b.urutan);
}

/** Mengambil program pendidikan berdasarkan jenis ("formal" | "diniyah"). */
export async function getProgramByJenis(
  jenis: JenisProgram,
): Promise<ProgramPendidikan[]> {
  // TODO: backend — ganti dengan prisma.programPendidikan.findMany({ where: { jenis }, orderBy: { urutan: "asc" } })
  return [...programPendidikanData]
    .filter((item) => item.jenis === jenis)
    .sort((a, b) => a.urutan - b.urutan);
}

/** Mengambil satu program pendidikan berdasarkan slug. */
export async function getProgramBySlug(
  slug: string,
): Promise<ProgramPendidikan | null> {
  // TODO: backend — ganti dengan prisma.programPendidikan.findUnique({ where: { slug } })
  const found = programPendidikanData.find((item) => item.slug === slug);
  return found ? { ...found } : null;
}
