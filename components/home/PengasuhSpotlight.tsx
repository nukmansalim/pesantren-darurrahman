
import Image from "next/image";
import { FadeUp } from "../public/FadeUp";
import type { Pengurus, Profil } from "@/types/database";
import { GoldPillButton } from "./GoldPillButton";

interface PengasuhSpotlightProps {
    pengasuh: Pengurus;
    profil: Profil;
}

export function PengasuhSpotlight({ pengasuh, profil }: PengasuhSpotlightProps) {
    return (
        <section className="bg-surface py-16 sm:py-20">
            <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
                <FadeUp className="lg:col-span-5">
                    <figure className="rounded-3xl bg-primary-dark p-3 shadow-xl">
                        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-primary-tint">
                            <Image
                                src={pengasuh.foto ?? "/images/placeholder/pengurus-default.svg"}
                                alt={`Foto ${pengasuh.nama}`}
                                fill
                                sizes="(min-width: 1024px) 40vw, 100vw"
                                className="object-cover"
                            />
                        </div>
                        <figcaption className="px-2 pb-1 pt-3 text-center text-xs font-medium text-gold">
                            {pengasuh.jabatan} {profil.nama}
                        </figcaption>
                    </figure>
                </FadeUp>

                <FadeUp delayMs={100} className="space-y-5 lg:col-span-7">
                    <p className="text-xs font-semibold text-primary">Profil Pengasuh</p>
                    <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                        {pengasuh.nama}
                    </h2>
                    <p className="text-sm font-semibold text-primary-dark">{pengasuh.jabatan}</p>

                    {/* TODO: backend — tabel pengurus belum punya kolom bio; teks ini placeholder */}
                    <p className="max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
                        Teks profil singkat pengasuh ditampilkan di sini: latar belakang
                        pendidikan, pengalaman mendidik, dan peran beliau dalam membimbing
                        santri di {profil.nama}.
                    </p>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="rounded-xl border border-gold/30 bg-gold-soft p-4">
                            <h3 className="text-sm font-semibold text-primary-dark">
                                Pendidikan & Pengalaman
                            </h3>
                            <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                                Ringkasan riwayat pendidikan dan pengalaman pengasuh.
                            </p>
                        </div>
                        <div className="rounded-xl border border-gold/30 bg-gold-soft p-4">
                            <h3 className="text-sm font-semibold text-primary-dark">
                                Dedikasi & Komitmen
                            </h3>
                            <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                                Ringkasan komitmen beliau dalam membina santri dan
                                mengembangkan pesantren.
                            </p>
                        </div>
                    </div>

                    <GoldPillButton href="/profil" label="Selengkapnya" />
                </FadeUp>
            </div>
        </section>
    );
}