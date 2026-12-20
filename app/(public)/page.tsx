import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { FadeUp } from "@/components/public";
import {
  getAllAlbum,
  getAllFasilitas,
  getAllFoto,
  getAllKategori,
  getAllProgram,
  getAllTautanEksternal,
  getBeritaTerbaru,
  getDashboardStats,
  getInfoPendaftaranAktif,
  getProfilLengkap,
} from "@/lib/data";

export default async function HomePlaceholderPage() {
  const [
    profil,
    program,
    berita,
    kategori,
    album,
    foto,
    fasilitas,
    tautan,
    infoPsb,
    stats,
  ] = await Promise.all([
    getProfilLengkap(),
    getAllProgram(),
    getBeritaTerbaru(6),
    getAllKategori(),
    getAllAlbum(),
    getAllFoto(),
    getAllFasilitas(),
    getAllTautanEksternal(),
    getInfoPendaftaranAktif(),
    getDashboardStats(),
  ]);

  const checklist = [
    "Top Bar hijau tua dengan email, WhatsApp, dan ikon media sosial dinamis",
    "Header sticky dengan efek menyusut & bayangan saat di-scroll",
    "Navbar desktop ringkas (Opsi A): 5 menu inti + Virtual Tour + CTA Daftar Santri Baru",
    "Tombol \"Daftar Santri Baru\" selalu terlihat (termasuk mobile di luar hamburger)",
    "Drawer off-canvas mobile dengan highlight menu aktif & tombol Escape",
    "Footer 4 kolom dengan peta lokasi, kontak, dan tautan cepat",
    "Tombol WhatsApp melayang & tombol kembali ke atas (muncul saat scroll)",
    "Animasi FadeUp saat elemen masuk ke area pandang",
  ];

  const tablesSummary = [
    { name: "profil", count: 1 },
    { name: "pengurus", count: profil.pengurus.length },
    { name: "program_pendidikan", count: program.length },
    { name: "fasilitas", count: fasilitas.length },
    { name: "tautan_eksternal", count: tautan.length },
    { name: "kategori", count: kategori.length },
    { name: "berita (terbit)", count: berita.length },
    { name: "album", count: album.length },
    { name: "foto", count: foto.length },
    { name: "info_pendaftaran", count: infoPsb ? 1 : 0 },
    { name: "alur_pendaftaran", count: infoPsb?.alur_pendaftaran.length ?? 0 },
    { name: "persyaratan", count: infoPsb?.persyaratan.length ?? 0 },
    { name: "jadwal_psb", count: infoPsb?.jadwal_psb.length ?? 0 },
    { name: "admin", count: 2 },
  ];

  return (
    <div className="bg-primary-soft">
      {/* Banner ringkas uji Tahap 2 */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <FadeUp>
          <div className="card-surface flex flex-col gap-6 p-6 sm:p-10 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <Image
                src="/images/placeholder/logo-darurrahman.svg"
                alt={`Logo ${profil.nama}`}
                width={72}
                height={72}
                className="h-18 w-18 shrink-0 rounded-2xl"
              />
              <div className="space-y-1.5">
                <span className="inline-block rounded-full bg-gold-soft px-3 py-1 text-xs font-semibold text-gold-dark">
                  Tahap 2 — Layout Global Publik
                </span>
                <h1 className="text-2xl font-bold text-primary-dark sm:text-3xl">
                  {profil.nama}
                </h1>
                <p className="max-w-2xl text-sm text-ink-muted">
                  Halaman Beranda lengkap akan dibangun pada Tahap 3. Halaman
                  sementara ini digunakan untuk memverifikasi layout global,
                  navigasi, drawer mobile, footer, tombol melayang, dan animasi
                  scroll.
                </p>
              </div>
            </div>
            <Link
              href="/pendaftaran"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
            >
              <span>Uji Halaman Pendaftaran</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </FadeUp>
      </section>

      {/* Checklist komponen Tahap 2 */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <FadeUp delayMs={80}>
          <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-primary-dark">
              Komponen yang Siap Diuji
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {checklist.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-ink-muted"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </FadeUp>
      </section>

      {/* Area scroll untuk menguji sticky header, FadeUp & BackToTop */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <FadeUp delayMs={100}>
          <div className="space-y-4">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="text-lg font-semibold text-primary-dark">
                Ringkasan Data Mock (via <code>@/lib/data</code>)
              </h2>
              <p className="text-xs text-ink-muted">
                {stats.totalBerita} berita • {stats.totalPengumuman} pengumuman •{" "}
                {stats.totalAlbum} album • {stats.totalProgram} program
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {tablesSummary.map((tbl) => (
                <div
                  key={tbl.name}
                  className="card-surface flex items-center justify-between px-4 py-3.5"
                >
                  <span className="truncate font-mono text-xs text-ink">
                    {tbl.name}
                  </span>
                  <span className="ml-2 rounded-full bg-primary-soft px-2 py-0.5 text-xs font-semibold text-primary-dark">
                    {tbl.count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </FadeUp>
      </section>

      {/* Blok navigasi cepat uji route */}
      <section className="border-t border-border bg-surface py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <h2 className="text-lg font-semibold text-primary-dark">
              Uji Tautan Route Sementara (Tanpa 404)
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Klik salah satu kartu berikut untuk memeriksa highlight menu aktif
              di header dan drawer mobile.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {[
                { href: "/profil", title: "Profil", desc: "Sejarah, Visi Misi & Pengurus" },
                { href: "/program-pendidikan", title: "Program Pendidikan", desc: "Formal & Diniyah" },
                { href: "/berita", title: "Berita & Pengumuman", desc: "Kabar & agenda pesantren" },
                { href: "/galeri", title: "Galeri", desc: "Album dokumentasi foto" },
                { href: "/pendaftaran", title: "Informasi Pendaftaran", desc: "Alur, syarat & jadwal PSB" },
              ].map((route) => (
                <Link
                  key={route.href}
                  href={route.href}
                  className="card-surface flex flex-col justify-between p-5"
                >
                  <div>
                    <h3 className="text-sm font-semibold text-primary-dark">
                      {route.title}
                    </h3>
                    <p className="mt-1 text-xs text-ink-muted">{route.desc}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                    Buka halaman <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>
    </div>
  );
}
