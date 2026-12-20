import { adminData } from "@/data/admin";
import { beritaData, kategoriData } from "@/data/berita";
import type {
  AdminPublic,
  Berita,
  BeritaWithRelations,
  Kategori,
  StatusBerita,
  TipeBerita,
} from "@/types/database";

function toAdminPublic(adminId: number): AdminPublic {
  const found = adminData.find((a) => a.id === adminId);
  if (!found) {
    return {
      id: 0,
      nama: "Tim Redaksi",
      email: "info@darurrahman.example",
      created_at: "",
    };
  }
  const { password_hash: _ignored, ...safe } = found;
  void _ignored;
  return safe;
}

function attachRelations(item: Berita): BeritaWithRelations {
  const kategori = kategoriData.find((k) => k.id === item.kategori_id) ?? {
    id: 0,
    nama: "Umum",
    slug: "umum",
  };
  return {
    ...item,
    admin: toAdminPublic(item.admin_id),
    kategori,
  };
}

/** Mengambil seluruh kategori berita. */
export async function getAllKategori(): Promise<Kategori[]> {
  // TODO: backend — ganti dengan prisma.kategori.findMany({ orderBy: { nama: "asc" } })
  return [...kategoriData];
}

/** Mengambil N berita/pengumuman terbaru yang sudah berstatus "terbit". */
export async function getBeritaTerbaru(
  limit = 6,
): Promise<BeritaWithRelations[]> {
  // TODO: backend — ganti dengan prisma.berita.findMany({ where: { status: "terbit" }, orderBy: { created_at: "desc" }, take: limit, include: { admin: ..., kategori: true } })
  return [...beritaData]
    .filter((item) => item.status === "terbit")
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    )
    .slice(0, limit)
    .map(attachRelations);
}

export interface BeritaFilterParams {
  tipe?: TipeBerita | "semua";
  kategoriSlug?: string;
  query?: string;
  page?: number;
  pageSize?: number;
  includeDraft?: boolean;
}

export interface BeritaPaginatedResult {
  items: BeritaWithRelations[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

/** Mengambil daftar berita dengan filter tipe, kategori, pencarian, dan pagination. */
export async function getBeritaFiltered(
  params: BeritaFilterParams = {},
): Promise<BeritaPaginatedResult> {
  // TODO: backend — ganti dengan prisma.berita.findMany(...) + prisma.berita.count(...)
  const {
    tipe = "semua",
    kategoriSlug,
    query,
    page = 1,
    pageSize = 6,
    includeDraft = false,
  } = params;

  const normalizedQuery = query?.trim().toLowerCase() ?? "";

  let filtered = [...beritaData].map(attachRelations);

  if (!includeDraft) {
    filtered = filtered.filter((item) => item.status === "terbit");
  }
  if (tipe !== "semua") {
    filtered = filtered.filter((item) => item.tipe === tipe);
  }
  if (kategoriSlug && kategoriSlug !== "semua") {
    filtered = filtered.filter((item) => item.kategori.slug === kategoriSlug);
  }
  if (normalizedQuery) {
    filtered = filtered.filter(
      (item) =>
        item.judul.toLowerCase().includes(normalizedQuery) ||
        item.isi.toLowerCase().includes(normalizedQuery) ||
        item.kategori.nama.toLowerCase().includes(normalizedQuery),
    );
  }

  filtered.sort(
    (a, b) =>
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
  );

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * pageSize;

  return {
    items: filtered.slice(start, start + pageSize),
    total,
    page: safePage,
    pageSize,
    totalPages,
  };
}

/** Mengambil detail satu berita berdasarkan slug (default hanya yang berstatus terbit). */
export async function getBeritaBySlug(
  slug: string,
  includeDraft = false,
): Promise<BeritaWithRelations | null> {
  // TODO: backend — ganti dengan prisma.berita.findUnique({ where: { slug }, include: ... })
  const found = beritaData.find(
    (item) => item.slug === slug && (includeDraft || item.status === "terbit"),
  );
  return found ? attachRelations(found) : null;
}

/** Mengambil berita terkait berdasarkan kategori yang sama. */
export async function getBeritaTerkait(
  currentSlug: string,
  kategoriId: number,
  limit = 3,
): Promise<BeritaWithRelations[]> {
  // TODO: backend — ganti dengan query Prisma terfilter kategori dan exclude slug aktif
  return [...beritaData]
    .filter((item) => item.status === "terbit" && item.slug !== currentSlug)
    .sort((a, b) => {
      const aMatch = a.kategori_id === kategoriId ? 1 : 0;
      const bMatch = b.kategori_id === kategoriId ? 1 : 0;
      if (aMatch !== bMatch) return bMatch - aMatch;
      return (
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
    })
    .slice(0, limit)
    .map(attachRelations);
}

/** Mengambil seluruh berita (termasuk draft) untuk UI dashboard admin. */
export async function getAllBeritaAdmin(
  status?: StatusBerita,
): Promise<BeritaWithRelations[]> {
  // TODO: backend — lindungi dengan sesi admin & query prisma.berita.findMany()
  return [...beritaData]
    .filter((item) => (status ? item.status === status : true))
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    )
    .map(attachRelations);
}
