import { BookOpen, GraduationCap, HeartHandshake } from "lucide-react";
import { FadeUp } from "../public/FadeUp";
import type { Profil } from "@/types/database";
import { SectionHeading } from "./SectionHeading";

// TODO: backend — saat ini 3 pilar ini statis; nanti bisa diambil dari tabel profil
const pilar = [
    {
        icon: BookOpen,
        title: "Pendidikan Agama",
        desc: "Pembelajaran Al-Qur'an, Hadits, Fiqih, dan ilmu keislaman lainnya dengan metode pesantren yang terstruktur.",
    },
    {
        icon: GraduationCap,
        title: "Pendidikan Umum",
        desc: "Kurikulum nasional SMP dan SMA Yayasan Abdullah yang berjalan seiring dengan pendidikan diniyah.",
    },
    {
        icon: HeartHandshake,
        title: "Pengembangan Karakter",
        desc: "Pembiasaan ibadah, adab, kemandirian, dan kepedulian sosial dalam kehidupan asrama sehari-hari.",
    },
];

export function VisiMisiCards({ profil }: { profil: Profil }) {
    return (
        <section className="bg-surface py-16 sm:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <FadeUp>
                    <SectionHeading
                        eyebrow="Visi & Misi Kami"
                        title="Pendidikan Terpadu Ilmu Agama & Ilmu Umum"
                        description={profil.visi}
                    />
                </FadeUp>
                <div className="mt-10 grid gap-5 md:grid-cols-3">
                    {pilar.map(({ icon: Icon, title, desc }, i) => (
                        <FadeUp key={title} delayMs={i * 80}>
                            <article className="card-surface h-full p-6">
                                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
                                    <Icon className="h-5 w-5" aria-hidden="true" />
                                </span>
                                <h3 className="mt-4 text-lg font-semibold text-ink">{title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{desc}</p>
                            </article>
                        </FadeUp>
                    ))}
                </div>
            </div>
        </section>
    );
}