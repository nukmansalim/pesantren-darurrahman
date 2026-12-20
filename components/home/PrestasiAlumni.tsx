import { FadeUp } from "@/components/public/FadeUp";
import type { BeritaWithRelations } from "@/types/database";
import { GoldPillButton } from "./GoldPillButton";
import { PrestasiCard } from "./PrestasiCard";
import { SectionHeading } from "./SectionHeading";

/** Cuplikan prestasi alumni di beranda: baris kartu poster yang bisa digeser. */
export function PrestasiAlumni({ items }: { items: BeritaWithRelations[] }) {
    if (items.length === 0) return null;
    return (
        <section className="bg-primary-dark py-16 sm:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <FadeUp>
                    <SectionHeading
                        tone="dark"
                        eyebrow="Prestasi Alumni"
                        title="Capaian Lulusan Darurrahman"
                        description="Jejak para alumni di bidang akademik, keagamaan, dan pengabdian."
                    />
                </FadeUp>

                <div
                    role="region"
                    aria-label="Daftar prestasi alumni, geser ke samping untuk melihat lainnya"
                    tabIndex={0}
                    className="-mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:thin] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0"
                >
                    {items.map((item) => (
                        <PrestasiCard
                            key={item.id}
                            item={item}
                            className="w-[72%] shrink-0 snap-start sm:w-64 lg:w-72"
                        />
                    ))}
                </div>

                <div className="mt-8 flex justify-center">
                    <GoldPillButton href="/prestasi-alumni" label="Lihat Semua Prestasi" />
                </div>
            </div>
        </section>
    );
}