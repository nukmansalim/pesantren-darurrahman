Kamu adalah senior full-stack developer. Bangun "Sistem Informasi Berbasis Web Pondok Pesantren Darurrahman Sumenep" sebagai SATU aplikasi terpadu: website publik + dashboard admin (CMS) dengan satu basis data MySQL. Perubahan konten oleh admin harus langsung tampil di halaman publik.

Layout dan interaksi terinspirasi dari website pesantren profesional (top bar, header sticky, hero slider, kartu berita, footer 4 kolom). Gunakan logo, foto, dan teks PLACEHOLDER. Jangan memakai aset milik situs lain.

## Konteks lembaga
- Pondok Pesantren Darurrahman, Sumenep, Jawa Timur, berdiri 23 September 2011.
- Pendidikan formal: SMP & SMA Yayasan Abdullah.
- Pendidikan nonformal/diniyah: Isti'dad, Awaliyah, Wustho, Ulya.
- Masalah yang diselesaikan: informasi tetap (alur PSB, kurikulum, fasilitas) tertimbun unggahan Instagram. Website menjadi pusat informasi resmi, dan media sosial serta virtual tour tetap terhubung.
- Bahasa antarmuka: Bahasa Indonesia.

## Tech stack
- Next.js (App Router) + TypeScript + Tailwind CSS
- MySQL dengan Prisma ORM (sertakan schema.prisma + seed data)
- Autentikasi admin: NextAuth/Auth.js (credentials), password di-hash dengan bcrypt, route /admin dilindungi middleware
- Upload gambar ke folder /public/uploads (validasi tipe dan ukuran)
- Responsif mobile-first, SEO meta + Open Graph, loading cepat (next/image, lazy load)

## Desain visual
- Nuansa hijau lembut yang tenang: primary #2E7D5B, dark #1F5A41, soft background #F1F8F4, aksen emas lembut #C9A24B
- Font: Poppins (judul) + Inter (isi)
- Gaya bersih, mudah dibaca, banyak whitespace, kartu rounded dengan hover lift, animasi fade-up saat scroll

## Layout global (semua halaman publik)
1. TOP BAR tipis: email dan nomor WhatsApp, ikon media sosial.
2. HEADER sticky: logo + nama pesantren di kiri; menu utama di tengah; tombol "Daftar Santri Baru" yang SELALU TERLIHAT di kanan (di mobile tetap tampil di header, di luar hamburger).
   Menu utama: Beranda | Profil | Program Pendidikan | Berita & Pengumuman | Galeri | Informasi Pendaftaran | Virtual Tour (tautan eksternal, tab baru) | Media Sosial (dropdown: Instagram, dll. dari tabel tautan_eksternal).
   Mobile: hamburger membuka drawer off-canvas. Menu aktif diberi highlight.
3. FOOTER: logo + deskripsi singkat, tautan cepat, kontak (alamat, telepon, email, peta Google Maps embed), ikon media sosial, hak cipta. Data diambil dari tabel profil dan tautan_eksternal.
4. Tombol WhatsApp melayang dan tombol "kembali ke atas".

## Halaman publik (7 halaman, sesuai Tabel 3.2)

### 1. Beranda (/)
- Hero: identitas pesantren (nama, tagline, gambar latar dengan overlay hijau) + 2 tombol: "Informasi Pendaftaran" dan "Virtual Tour".
- 4 kartu akses cepat (ikon + judul + deskripsi singkat + link): Profil, Program Pendidikan, Alur Pendaftaran, Galeri.
- Ringkasan singkat pesantren (sejarah ringkas + tahun berdiri).
- Berita & pengumuman terbaru (6 kartu terbaru dari DB; badge membedakan "Berita" dan "Pengumuman"; tombol "Lihat Semua").
- Banner ajakan pendaftaran (CTA) dengan tombol menuju /pendaftaran.
- Footer.

### 2. Profil (/profil)
Satu halaman dengan sub-bagian (tab atau anchor navigation): Sejarah | Visi & Misi | Struktur Pengurus | Fasilitas.
- Sejarah, visi, misi, dan kontak dari tabel `profil`.
- Struktur pengurus: kartu foto, nama, jabatan dari tabel `pengurus`.
- Fasilitas: grid kartu foto + nama + deskripsi dari tabel `fasilitas`.

### 3. Program Pendidikan (/program-pendidikan)
- Dua tab/seksi berdasarkan kolom `jenis`: "Pendidikan Formal" (SMP, SMA Yayasan Abdullah) dan "Pendidikan Diniyah" (Isti'dad, Awaliyah, Wustho, Ulya).
- Setiap program tampil sebagai kartu: nama, jenjang, deskripsi, kurikulum/mata pelajaran, lalu tombol "Detail" (halaman /program-pendidikan/[slug]).

### 4. Berita & Pengumuman (/berita)
- Daftar berita dengan filter tipe (Semua / Berita / Pengumuman) + filter kategori + pencarian + pagination.
- Detail /berita/[slug]: gambar sampul, judul, tanggal, penulis (admin), kategori, isi, tombol bagikan, berita terkait.

### 5. Galeri (/galeri)
- Daftar album (cover, judul, tanggal, jumlah foto).
- Detail /galeri/[slug]: grid foto dengan lightbox (navigasi panah, keyboard, swipe).
- Empty state yang ramah jika belum ada album.

### 6. Informasi Pendaftaran (/pendaftaran)
Berpusat pada tabel `info_pendaftaran` per tahun ajaran (tampilkan tahun ajaran aktif):
- Pengantar singkat + status pendaftaran (dibuka/ditutup)
- ALUR PENDAFTARAN: stepper/timeline vertikal bernomor dari tabel `alur_pendaftaran` (urut)
- PERSYARATAN: daftar centang dari tabel `persyaratan`
- JADWAL: tabel/kartu per gelombang dari tabel `jadwal_psb` (nama gelombang, tanggal mulai-selesai)
- Kontak panitia + tombol WhatsApp berisi pesan siap kirim
- Tombol unduh brosur/formulir (opsional, bila admin mengunggah)
Catatan: ini ADALAH halaman informasi saja, belum ada formulir pendaftaran online.

### 7. Virtual Tour dan Media Sosial
- Tautan di menu dan hero mengarah ke URL virtual tour (eksternal, dari tabel `tautan_eksternal`).
- Ikon media sosial di top bar, footer, dan menu dropdown, semuanya dinamis dari DB.

## Halaman admin

### 8. Login Admin (/admin/login)
- Layout sederhana di tengah: logo, kolom email, kolom kata sandi (tombol tampilkan/sembunyikan), tombol "Masuk", pesan error yang jelas. Rate limiting percobaan login.

### 9. Dashboard Admin (/admin)
- Sidebar: Dashboard | Profil & Pengurus | Program Pendidikan | Berita & Pengumuman | Galeri | Fasilitas | Informasi Pendaftaran | Tautan Eksternal | Keluar
- Halaman utama: kartu ringkasan jumlah konten (berita, pengumuman, album, foto, program), tabel berita terbaru dengan aksi Ubah/Hapus, dan tombol "Tambah Berita".
- Setiap modul CRUD lengkap (tambah, ubah, hapus dengan dialog konfirmasi, tabel dengan pencarian dan pagination, form dengan validasi, upload gambar dengan preview).
  - Berita: judul, slug otomatis, tipe (berita/pengumuman), kategori, gambar sampul, isi (rich text editor), status draft/terbit.
  - Galeri: kelola album, lalu unggah banyak foto sekaligus ke album.
  - Info Pendaftaran: kelola info per tahun ajaran, lalu sub-kelola langkah (bisa diurutkan drag & drop), persyaratan, dan gelombang jadwal.
  - Profil: sejarah, visi, misi, kontak, plus daftar pengurus.
- Antarmuka harus sangat mudah untuk admin non-teknis: label jelas berbahasa Indonesia, notifikasi toast sukses/gagal.

## Skema basis data (ikuti ERD proposal)
Modul Berita & Galeri:
- admin(id, nama, email, password_hash, created_at)
- kategori(id, nama, slug)
- berita(id, admin_id→admin, kategori_id→kategori, tipe ENUM('berita','pengumuman'), judul, slug, isi, gambar, status, created_at)
- album(id, judul, slug, deskripsi, cover, tanggal)
- foto(id, album_id→album, file, keterangan)
Modul Pendaftaran:
- info_pendaftaran(id, tahun_ajaran, deskripsi, status_dibuka, kontak, brosur)
- alur_pendaftaran(id, info_id→info_pendaftaran, urutan, judul, deskripsi)
- persyaratan(id, info_id→info_pendaftaran, deskripsi)
- jadwal_psb(id, info_id→info_pendaftaran, gelombang, tanggal_mulai, tanggal_selesai, keterangan)
Modul Profil & Informasi:
- profil(id, nama, sejarah, visi, misi, alamat, telepon, email, tahun_berdiri, peta_embed)
- pengurus(id, profil_id→profil, nama, jabatan, foto, urutan)
- program_pendidikan(id, jenis ENUM('formal','diniyah'), nama, slug, deskripsi, kurikulum, gambar, urutan)
- fasilitas(id, nama, deskripsi, foto)
- tautan_eksternal(id, nama, jenis ENUM('virtual_tour','instagram','youtube','facebook','lainnya'), url, ikon)

## Kebutuhan nonfungsional
- Responsif di mobile dan desktop
- Mudah dipakai pengurus non-teknis
- Waktu muat wajar (Lighthouse Performance 90+)
- Keamanan: autentikasi admin, hash password, validasi input (zod), proteksi XSS dan CSRF, middleware untuk /admin/*

## Urutan pengerjaan (selesaikan satu tahap penuh sebelum lanjut, tampilkan kodenya)
1. Setup proyek, design tokens, schema Prisma + seed data contoh (isi dengan data placeholder yang realistis)
2. Autentikasi admin + middleware + halaman login
3. Layout global publik (header, footer, drawer mobile)
4. Halaman publik: Beranda, Profil, Program Pendidikan
5. Halaman publik: Berita & Pengumuman, Galeri, Informasi Pendaftaran
6. Dashboard admin + seluruh modul CRUD
7. Responsif QA, SEO, aksesibilitas, README (cara instalasi, setup MySQL, deploy)