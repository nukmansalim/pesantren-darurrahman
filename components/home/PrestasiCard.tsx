import Image from "next/image";
import Link from "next/link";
import { cn, formatTanggalIndonesia } from "@/lib/utils";
import type { BeritaWithRelations } from "@/types/database";

interface PrestasiCardProps {
    item: BeritaWithRelations;
    className?: string;
}

/**
 * Kartu poster vertikal: foto penuh, prestasi sebagai judul besar di atas foto.
 * Konvensi judul di admin: "Prestasi, Nama (Angkatan XXXX)".
 */
export function PrestasiCard({ item, className }: PrestasiCardProps) {
    return (
        <Link
            href={`/berita/${item.slug}`}
            className={cn(
                "group relative block aspect-[3/4] overflow-hidden rounded-2xl bg-primary-dark shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2",
                className,
            )}
        >
            <Image
                src={item.gambar ?? "/images/placeholder/berita-default.svg"}
                alt=""
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 70vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-primary-dark/95 via-primary-dark/45 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="line-clamp-4 font-heading text-lg font-bold leading-snug text-white">
                    {item.judul}
                </h3>
                <p className="mt-2 text-xs font-medium text-gold">
                    {formatTanggalIndonesia(item.created_at)}
                </p>
            </div>
        </Link>
    );
}