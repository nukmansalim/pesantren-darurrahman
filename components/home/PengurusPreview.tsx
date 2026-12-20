import Image from "next/image";
import { FadeUp } from "../public/FadeUp";
import type { Pengurus } from "@/types/database";
import { GoldPillButton } from "./GoldPillButton";
import { SectionHeading } from "./SectionHeading";

export function PengurusPreview({ pengurus }: { pengurus: Pengurus[] }) {
    if (pengurus.length === 0) return null;
    return (
        <section className="bg-gradient-to-br from-primary-dark via-[#1E4A57] to-[#2B3F73] py-16 sm:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <FadeUp>
                    <SectionHeading
                        tone="dark"
                        eyebrow="Struktur Organisasi"
                        title="Pengurus Pondok Pesantren"
                        description="Para pengurus adalah pihak yang bertanggung jawab atas pengelolaan dan pengembangan pesantren secara berkelanjutan."
                    />
                </FadeUp>
                <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
                    {pengurus.map((p, i) => (
                        <FadeUp key={p.id} delayMs={i * 70}>
                            <article className="overflow-hidden rounded-2xl bg-white shadow-lg">
                                <div className="relative aspect-square bg-primary-tint">
                                    <Image
                                        src={p.foto ?? "/images/placeholder/pengurus-default.svg"}
                                        alt={`Foto ${p.nama}`}
                                        fill
                                        sizes="(min-width: 1024px) 25vw, 50vw"
                                        className="object-cover"
                                    />
                                </div>
                                <div className="p-4 text-center">
                                    <h3 className="text-sm font-semibold leading-snug text-ink">{p.nama}</h3>
                                    <p className="mt-1 text-xs text-primary">{p.jabatan}</p>
                                </div>
                            </article>
                        </FadeUp>
                    ))}
                </div>
                <div className="mt-10 flex justify-center">
                    <GoldPillButton href="/profil" label="Lihat Semua Pengurus" variant="white" />
                </div>
            </div>
        </section>
    );
}