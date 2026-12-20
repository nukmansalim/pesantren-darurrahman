import { pengurusData, profilData } from "@/data/profil";
import type { Pengurus, Profil, ProfilWithPengurus } from "@/types/database";

/** Mengambil profil utama Pondok Pesantren Darurrahman. */
export async function getProfil(): Promise<Profil> {
  // TODO: backend — ganti dengan prisma.profil.findFirst()
  return { ...profilData[0] };
}

/** Mengambil daftar pengurus terurut berdasarkan kolom `urutan`. */
export async function getPengurusList(): Promise<Pengurus[]> {
  // TODO: backend — ganti dengan prisma.pengurus.findMany({ orderBy: { urutan: "asc" } })
  return [...pengurusData].sort((a, b) => a.urutan - b.urutan);
}

/** Mengambil profil utama beserta relasi daftar pengurusnya. */
export async function getProfilLengkap(): Promise<ProfilWithPengurus> {
  // TODO: backend — ganti dengan prisma.profil.findFirst({ include: { pengurus: { orderBy: { urutan: "asc" } } } })
  const profil = await getProfil();
  const pengurus = await getPengurusList();
  return {
    ...profil,
    pengurus: pengurus.filter((item) => item.profil_id === profil.id),
  };
}
