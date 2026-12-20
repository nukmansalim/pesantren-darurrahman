import type { Admin } from "@/types/database";

// TODO: backend — ganti dengan hash bcrypt sungguhan di tabel `admin` via Prisma seed.
// Tidak ada password asli yang disimpan di kode ini.
export const adminData: Admin[] = [
  {
    id: 1,
    nama: "Administrator Utama",
    email: "admin@darurrahman.example",
    password_hash: "PLACEHOLDER_HASH_NOT_FOR_AUTH",
    created_at: "2026-01-10T08:00:00.000Z",
  },
  {
    id: 2,
    nama: "Humas & Publikasi",
    email: "humas@darurrahman.example",
    password_hash: "PLACEHOLDER_HASH_NOT_FOR_AUTH",
    created_at: "2026-02-05T08:00:00.000Z",
  },
];
