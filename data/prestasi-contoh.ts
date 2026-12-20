import type { Berita } from "@/types/database";

// CONTOH — ganti dengan data asli. Konvensi judul: "Prestasi, Nama (Angkatan XXXX)".
// Hapus file ini (dan baris `...prestasiContohData` di data/berita.ts) bila sudah tidak perlu.
const buat = (
    id: number,
    judul: string,
    slug: string,
    tanggal: string,
): Berita => ({
    id,
    admin_id: 1,
    kategori_id: 4, // kategori "Prestasi"
    tipe: "berita",
    judul,
    slug,
    isi: `<p>${judul}. Naskah lengkap prestasi ini adalah contoh dan akan diganti oleh pengurus melalui menu Berita di dashboard admin.</p>`,
    gambar: "/images/placeholder/berita-default.svg",
    status: "terbit",
    created_at: tanggal,
});

export const prestasiContohData: Berita[] = [
    buat(9, "Juara 1 Olimpiade Sains Madrasah Tingkat Kabupaten, Ahmad Fulan (Angkatan 2019)", "juara-1-olimpiade-sains-ahmad-fulan", "2026-11-20T09:00:00.000Z"),
    buat(10, "Lolos Seleksi Nasional Perguruan Tinggi Negeri, Siti Fulanah (Angkatan 2021)", "lolos-ptn-siti-fulanah", "2026-11-14T09:00:00.000Z"),
    buat(11, "Penerima Beasiswa Studi ke Timur Tengah, Muhammad Fulan (Angkatan 2018)", "beasiswa-timur-tengah-muhammad-fulan", "2026-11-08T09:00:00.000Z"),
    buat(12, "Hafidz 30 Juz Mengikuti Musabaqah Tingkat Provinsi, Abdullah Fulan (Angkatan 2020)", "hafidz-musabaqah-abdullah-fulan", "2026-10-30T09:00:00.000Z"),
    buat(13, "Terpilih Menjadi Ketua BEM Fakultas Agama Islam, Nur Fulanah (Angkatan 2017)", "ketua-bem-nur-fulanah", "2026-10-22T09:00:00.000Z"),
];