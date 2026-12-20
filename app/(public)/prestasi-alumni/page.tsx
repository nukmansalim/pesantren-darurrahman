import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PrestasiCard } from "@/components/home";
import { FadeUp } from "@/components/public/FadeUp";
import { getBeritaFiltered } from "@/lib/data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
    title: "Prestasi Alumni",
    description:
        "Daftar prestasi dan capaian alumni Pondok Pesantren Darurrahman Sumenep.",
};

const PAGE_SIZE = 8;

const hrefHalaman = (n: number) =>
    n === 1 ? "/prestasi-alumni" : `/prestasi-alumni?page=${n}`;

export default async function PrestasiAlumniPage({
    searchParams,
}: {
    searchParams: Promise<{ page?: string }>;
}) {
    const { page } = await searchParams;
    const hasil = await getBeritaFiltered({
        kategoriSlug: "prestasi",
        page: Math.max(1, Number(page) || 1),
        pageSize: PAGE_SIZE,
    });

    return (
        <>
            <section className="bg-primary-dark py-14 text-center sm:py-16">
                <div className="mx-auto max-w-3xl px-4 sm:px-6">
                    <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        Prestasi Alumni
                    </h1>
                    <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                        Capaian para lulusan Pondok Pesantren Darurrahman di bidang
                        akademik, keagamaan, dan pengabdian.
                    </p>
                </div>
            </section>

            <section className="bg-primary-soft py-12 sm:py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {hasil.items.length === 0 ? (
                        <div className="mx-auto max-w-xl rounded-2xl border border-dashed border-border bg-surface px-6 py-12 text-center">
                            <h2 className="text-lg font-semibold text-ink">
                                Prestasi alumni segera hadir
                            </h2>
                            <p className="mt-2 text-sm text-ink-muted">
                                Daftar prestasi sedang dikumpulkan. Silakan kunjungi kembali
                                nanti.
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
                            {hasil.items.map((item, i) => (
                                <FadeUp key={item.id} delayMs={(i % 4) * 60}>
                                    <PrestasiCard item={item} />
                                </FadeUp>
                            ))}
                        </div>
                    )}

                    {hasil.totalPages > 1 && (
                        <nav
                            aria-label="Halaman prestasi"
                            className="mt-10 flex items-center justify-center gap-2"
                        >
                            {hasil.page > 1 && (
                                <Link
                                    href={hrefHalaman(hasil.page - 1)}
                                    aria-label="Halaman sebelumnya"
                                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-primary-dark shadow-sm hover:bg-primary-tint"
                                >
                                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                                </Link>
                            )}
                            {Array.from({ length: hasil.totalPages }, (_, i) => i + 1).map((n) => (
                                <Link
                                    key={n}
                                    href={hrefHalaman(n)}
                                    aria-current={n === hasil.page ? "page" : undefined}
                                    className={cn(
                                        "inline-flex h-10 min-w-10 items-center justify-center rounded-full px-3 text-sm font-semibold",
                                        n === hasil.page
                                            ? "bg-primary text-white"
                                            : "bg-white text-primary-dark shadow-sm hover:bg-primary-tint",
                                    )}
                                >
                                    {n}
                                </Link>
                            ))}
                            {hasil.page < hasil.totalPages && (
                                <Link
                                    href={hrefHalaman(hasil.page + 1)}
                                    aria-label="Halaman berikutnya"
                                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-primary-dark shadow-sm hover:bg-primary-tint"
                                >
                                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                            )}
                        </nav>
                    )}
                </div>
            </section>
        </>
    );
}