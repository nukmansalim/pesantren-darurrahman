import { adminData } from "@/data/admin";
import type { AdminPublic } from "@/types/database";

/** Mengambil daftar admin tanpa field sensitif password_hash. */
export async function getAdminListPublic(): Promise<AdminPublic[]> {
  // TODO: backend — ganti dengan prisma.admin.findMany({ select: { id: true, nama: true, email: true, created_at: true } })
  return adminData.map(({ password_hash: _ignored, ...safe }) => {
    void _ignored;
    return safe;
  });
}
