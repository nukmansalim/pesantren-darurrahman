import Image from "next/image";
import Link from "next/link";
import { Images } from "lucide-react";
import { FadeUp } from "../public/FadeUp";
import type { AlbumWithCount } from "@/types/database";
import { GoldPillButton } from "./GoldPillButton";
import { SectionHeading } from "./SectionHeading";

interface GalleryTeaserProps {
    album: AlbumWithCount[];
    videoUrl?: string | null;
}

export function GalleryTeaser({ album, videoUrl }: GalleryTeaserProps) {
    const tampil = album.slice(0, 3);
    return (
        <section className="bg-surface py-16 sm:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <FadeUp>
                    <SectionHeading
                        eyebrow="Galeri"
                        title="Galeri Pondok Pesantren"
                        description="Dokumentasi kegiatan, program, dan momen penting di pesantren."
                    />
                </FadeUp>

                <div className="mt-10">
                    {tampil.length > 0 ? (
                        <div className="grid gap-5 md:grid-cols-3">
                            {tampil.map((a) => (
                                <Link
                                    key={a.id}
                                    href={`/galeri/${a.slug}`}
                                    className="card-surface group block overflow-hidden"
                                >
                                    <div className="relative aspect-[4/3] bg-primary-tint">
                                        <Image
                                            src={a.cover ?? "/images/placeholder/galeri-default.svg"}
                                            alt={a.judul}
                                            fill
                                            sizes="(min-width: 768px) 33vw, 100vw"
                                            className="object-cover"
                                        />
                                    </div>
                                    <div className="p-4">
                                        <h3 className="text-sm font-semibold text-ink group-hover:text-primary">
                                            {a.judul}
                                        </h3>
                                        <p className="mt-1 text-xs text-ink-muted">{a.jumlah_foto} foto</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className="mx-auto max-w-3xl rounded-2xl border border-dashed border-border bg-surface-muted px-6 py-12 text-center">
                            <Images className="mx-auto h-9 w-9 text-primary" aria-hidden="true" />
                            <h3 className="mt-3 text-lg font-semibold text-ink">Dokumentasi Segera Hadir</h3>
                            <p className="mx-auto mt-2 max-w-md text-sm text-ink-muted">
                                Foto kegiatan dan program pesantren sedang disiapkan. Silakan
                                kunjungi kembali nanti.
                            </p>
                        </div>
                    )}
                </div>

                <div className="mt-10 flex flex-wrap justify-center gap-3">
                    <GoldPillButton href="/galeri" label="Galeri Foto" />
                    <GoldPillButton
                        href={videoUrl ?? "/galeri"}
                        label="Galeri Video"
                        external={Boolean(videoUrl)}
                    />
                </div>
            </div>
        </section>
    );
}