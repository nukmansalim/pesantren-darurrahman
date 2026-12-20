import { FadeUp } from "@/components/public/FadeUp";
import {
  BeritaTerbaru,
  GalleryTeaser,
  HeroSlider,
  PengasuhSpotlight,
  PengurusPreview,
  PrestasiAlumni,
  SectionHeading,
  VideoProfilShowcase,
  VisiMisiCards,
} from "@/components/home";
import {
  getAllAlbum,
  getAllTautanEksternal,
  getBeritaFiltered,
  getBeritaTerbaru,
  getMediaSosialLinks,
  getProfilLengkap,
  getVirtualTourLink,
} from "@/lib/data";

export default async function HomePage() {
  const [profil, virtualTour, mediaSosial, berita, prestasi, album, tautan] =
    await Promise.all([
      getProfilLengkap(),
      getVirtualTourLink(),
      getMediaSosialLinks(),
      getBeritaTerbaru(3),
      getBeritaFiltered({ kategoriSlug: "prestasi", pageSize: 6 }),
      getAllAlbum(),
      getAllTautanEksternal(),
    ]);

  const pengasuh =
    profil.pengurus.find((p) => /pengasuh/i.test(p.jabatan)) ?? profil.pengurus[0];
  const pengurusLain = profil.pengurus.filter((p) => p.id !== pengasuh?.id).slice(0, 4);
  const videoUrl = tautan.find((t) => t.jenis === "youtube")?.url ?? null;
  const paragrafPembuka = profil.sejarah.split("\n\n")[0];

  return (
    <>
      <HeroSlider profil={profil} mediaSosial={mediaSosial} virtualTour={virtualTour} />

      {/* Sambutan */}
      <section className="bg-primary-soft py-16 sm:py-20">
        <FadeUp className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight text-primary-dark sm:text-4xl">
            Website Resmi {profil.nama}
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-ink sm:text-base">
            <strong>Website Resmi {profil.nama}</strong> adalah sumber informasi
            resmi pesantren: profil, program pendidikan, berita, dan panduan
            pendaftaran santri baru.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted">{paragrafPembuka}</p>
        </FadeUp>
      </section>

      {pengasuh && <PengasuhSpotlight pengasuh={pengasuh} profil={profil} />}

      {/* Tentang Kami + video */}
      <section className="bg-primary-dark py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <SectionHeading
              tone="dark"
              eyebrow="Tentang Kami"
              title={profil.nama}
              description="Lembaga pendidikan Islam yang memadukan tradisi keilmuan pesantren dengan pendidikan formal modern."
            />
          </FadeUp>
          <FadeUp delayMs={100} className="mt-10">
            <VideoProfilShowcase namaPesantren={profil.nama} />
          </FadeUp>
        </div>
      </section>

      <VisiMisiCards profil={profil} />
      <PengurusPreview pengurus={pengurusLain} />
      <PrestasiAlumni items={prestasi.items} />
      <BeritaTerbaru berita={berita} />
      <GalleryTeaser album={album} videoUrl={videoUrl} />
    </>
  );
}