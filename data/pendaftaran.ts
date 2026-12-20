import type {
  AlurPendaftaran,
  InfoPendaftaran,
  JadwalPsb,
  Persyaratan,
} from "@/types/database";

export const infoPendaftaranData: InfoPendaftaran[] = [
  {
    id: 1,
    tahun_ajaran: "2026/2027",
    deskripsi:
      "Halaman ini memuat panduan resmi Penerimaan Santri Baru (PSB) Pondok Pesantren Darurrahman Sumenep Tahun Ajaran 2026/2027. Informasi bersifat terpadu dan mencakup alur, persyaratan, jadwal gelombang, serta kontak panitia. Saat ini pendaftaran dilakukan melalui sekretariat pesantren (belum tersedia formulir online).",
    status_dibuka: true,
    kontak: "0812-3456-7890 (Panitia PSB — Placeholder)",
    brosur: null,
    aktif: true,
  },
  {
    id: 2,
    tahun_ajaran: "2025/2026",
    deskripsi:
      "Arsip informasi Penerimaan Santri Baru Tahun Ajaran 2025/2026. Periode pendaftaran untuk tahun ajaran ini telah ditutup.",
    status_dibuka: false,
    kontak: "0812-3456-7890 (Panitia PSB — Placeholder)",
    brosur: null,
    aktif: false,
  },
];

export const alurPendaftaranData: AlurPendaftaran[] = [
  {
    id: 1,
    info_id: 1,
    urutan: 1,
    judul: "Pelajari Informasi & Program",
    deskripsi:
      "Calon wali santri membaca informasi program pendidikan formal (SMP/SMA Yayasan Abdullah) serta diniyah yang tersedia.",
  },
  {
    id: 2,
    info_id: 1,
    urutan: 2,
    judul: "Hubungi Panitia PSB",
    deskripsi:
      "Konfirmasi ketersediaan jadwal penerimaan dan siapkan pertanyaan seputar biaya atau asrama melalui WhatsApp panitia.",
  },
  {
    id: 3,
    info_id: 1,
    urutan: 3,
    judul: "Siapkan Berkas Persyaratan",
    deskripsi:
      "Lengkapi seluruh dokumen administrasi sesuai daftar persyaratan pada halaman ini.",
  },
  {
    id: 4,
    info_id: 1,
    urutan: 4,
    judul: "Kunjungi Sekretariat Pesantren",
    deskripsi:
      "Datang bersama calon santri ke kantor sekretariat PSB pada jam layanan untuk menyerahkan berkas dan mengisi formulir cetak.",
  },
  {
    id: 5,
    info_id: 1,
    urutan: 5,
    judul: "Wawancara & Pemetaan Kemampuan",
    deskripsi:
      "Calon santri mengikuti sesi perkenalan singkat serta pemetaan baca Al-Qur'an untuk penempatan kelas diniyah.",
  },
  {
    id: 6,
    info_id: 1,
    urutan: 6,
    judul: "Daftar Ulang & Penempatan Asrama",
    deskripsi:
      "Setelah dinyatakan diterima, wali santri melakukan daftar ulang dan menerima jadwal masuk asrama.",
  },
  {
    id: 7,
    info_id: 2,
    urutan: 1,
    judul: "Pendaftaran Periode 2025/2026 Selesai",
    deskripsi:
      "Seluruh rangkaian penerimaan santri baru tahun ajaran 2025/2026 telah berakhir.",
  },
];

export const persyaratanData: Persyaratan[] = [
  { id: 1, info_id: 1, deskripsi: "Fotokopi Kartu Keluarga (KK) sebanyak 2 lembar" },
  { id: 2, info_id: 1, deskripsi: "Fotokopi Akta Kelahiran calon santri sebanyak 2 lembar" },
  { id: 3, info_id: 1, deskripsi: "Fotokopi KTP ayah dan ibu (atau wali) masing-masing 2 lembar" },
  { id: 4, info_id: 1, deskripsi: "Fotokopi ijazah/SKL jenjang sebelumnya yang telah dilegalisir" },
  { id: 5, info_id: 1, deskripsi: "Fotokopi NISN (Nomor Induk Siswa Nasional)" },
  { id: 6, info_id: 1, deskripsi: "Pas foto berwarna ukuran 3×4 (4 lembar) dan 2×3 (2 lembar)" },
  { id: 7, info_id: 1, deskripsi: "Surat keterangan sehat dari puskesmas/dokter (opsional/menyusul)" },
  { id: 8, info_id: 1, deskripsi: "Bersedia mematuhi tata tertib Pondok Pesantren Darurrahman" },
  { id: 9, info_id: 2, deskripsi: "Arsip berkas persyaratan tahun ajaran 2025/2026" },
];

export const jadwalPsbData: JadwalPsb[] = [
  {
    id: 1,
    info_id: 1,
    gelombang: "Gelombang 1 (Early Bird)",
    tanggal_mulai: "2027-01-15",
    tanggal_selesai: "2027-03-15",
    keterangan: "Pendaftaran awal & konsultasi langsung setiap Senin–Sabtu (08.00–14.00 WIB).",
  },
  {
    id: 2,
    info_id: 1,
    gelombang: "Gelombang 2 (Reguler)",
    tanggal_mulai: "2027-03-16",
    tanggal_selesai: "2027-05-31",
    keterangan: "Terbuka untuk seluruh jenjang formal SMP/SMA dan diniyah selama kuota tersedia.",
  },
  {
    id: 3,
    info_id: 1,
    gelombang: "Gelombang 3 (Khusus)",
    tanggal_mulai: "2027-06-01",
    tanggal_selesai: "2027-06-30",
    keterangan: "Dibuka apabila kuota asrama putra atau putri masih mencukupi.",
  },
  {
    id: 4,
    info_id: 2,
    gelombang: "Gelombang Reguler 2025/2026",
    tanggal_mulai: "2025-02-01",
    tanggal_selesai: "2025-06-20",
    keterangan: "Telah selesai.",
  },
];
