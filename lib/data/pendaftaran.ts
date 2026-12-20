import {
  alurPendaftaranData,
  infoPendaftaranData,
  jadwalPsbData,
  persyaratanData,
} from "@/data/pendaftaran";
import type { InfoPendaftaranLengkap } from "@/types/database";

function hydrateInfo(infoId: number): InfoPendaftaranLengkap | null {
  const info = infoPendaftaranData.find((item) => item.id === infoId);
  if (!info) return null;

  return {
    ...info,
    alur_pendaftaran: alurPendaftaranData
      .filter((a) => a.info_id === info.id)
      .sort((a, b) => a.urutan - b.urutan),
    persyaratan: persyaratanData.filter((p) => p.info_id === info.id),
    jadwal_psb: jadwalPsbData
      .filter((j) => j.info_id === info.id)
      .sort(
        (a, b) =>
          new Date(a.tanggal_mulai).getTime() -
          new Date(b.tanggal_mulai).getTime(),
      ),
  };
}

/** Mengambil informasi pendaftaran tahun ajaran aktif lengkap dengan alur, persyaratan, dan jadwal. */
export async function getInfoPendaftaranAktif(): Promise<InfoPendaftaranLengkap | null> {
  // TODO: backend — ganti dengan prisma.infoPendaftaran.findFirst({ where: { aktif: true }, include: { alur_pendaftaran: ..., persyaratan: true, jadwal_psb: ... } })
  const aktif =
    infoPendaftaranData.find((item) => item.aktif) ?? infoPendaftaranData[0];
  return aktif ? hydrateInfo(aktif.id) : null;
}

/** Mengambil seluruh arsip informasi pendaftaran beserta relasinya (untuk admin). */
export async function getAllInfoPendaftaran(): Promise<
  InfoPendaftaranLengkap[]
> {
  // TODO: backend — ganti dengan prisma.infoPendaftaran.findMany({ include: ..., orderBy: { tahun_ajaran: "desc" } })
  return infoPendaftaranData
    .map((item) => hydrateInfo(item.id))
    .filter((item): item is InfoPendaftaranLengkap => item !== null)
    .sort((a, b) => b.tahun_ajaran.localeCompare(a.tahun_ajaran));
}
