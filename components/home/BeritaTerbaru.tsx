import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeUp } from "../public/FadeUp";
import { formatTanggalIndonesia, stripHtml, truncateText } from "@/lib/utils";
import type { BeritaWithRelations } from "@/types/database";
import { GoldPillButton } from "./GoldPillButton";
import { SectionHeading } from "./SectionHeading";

export function BeritaTerbaru({ berita }: { berita: BeritaWithRelations[] }) {
    return (
        <section className="bg-primary-soft py-16 sm:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <FadeUp>
                    <SectionHeading
                        eyebrow="Informasi Terkini"
                        title="Berita & Pengumuman Terbaru"
                        description="Kabar terkini seputar kegiatan, program, dan perkembangan pesantren."
                    />
                </FadeUp>

                <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {berita.map((item, i) => (
                        <FadeUp key={item.id} delayMs={i * 80}>
                            <article className="card-surface flex h-full flex-col overflow-hidden">
                                <div className="relative aspect-[16/10] bg-primary-tint">
                                    <Image
                                        src={item.gambar ?? "/images/placeholder/berita-default.svg"}
                                        alt={item.judul}
                                        fill
                                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                                        className="object-cover"
                                    />
                                    <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-primary-dark">
                                        {item.tipe === "pengumuman" ? "Pengumuman" : "Berita"}
                                    </span>
                                </div>
                                <div className="flex flex-1 flex-col p-5">
                                    <p className="text-xs text-ink-muted">
                                        {formatTanggalIndonesia(item.created_at)} · {item.admin.nama}
                                    </p>
                                    <h3 className="mt-2 line-clamp-3 text-base font-semibold leading-snug text-ink">
                                        {item.judul}
                                    </h3>
                                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                                        {truncateText(stripHtml(item.isi), 120)}
                                    </p>
                                    <Link
                                        href={`/berita/${item.slug}`}
                                        className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-primary hover:text-primary-dark"
                                    >
                                        Baca Selengkapnya
                                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                    </Link>
                                </div>
                            </article>
                        </FadeUp>
                    ))}
                </div>

                <div className="mt-10 flex justify-center">
                    <GoldPillButton href="/berita" label="Lihat Semua Berita" variant="emerald" />
                </div>
            </div>
        </section>
    );
}