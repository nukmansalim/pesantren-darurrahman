import { cn } from "@/lib/utils";

interface SectionHeadingProps {
    eyebrow: string;
    title: string;
    description?: string;
    tone?: "light" | "dark";
    className?: string;
}

/** Judul seksi di tengah: label kecil, judul besar, deskripsi singkat. */
export function SectionHeading({
    eyebrow,
    title,
    description,
    tone = "light",
    className,
}: SectionHeadingProps) {
    const dark = tone === "dark";
    return (
        <div className={cn("mx-auto max-w-3xl text-center", className)}>
            <p className={cn("text-xs font-semibold", dark ? "text-gold" : "text-primary")}>
                {eyebrow}
            </p>
            <h2
                className={cn(
                    "mt-2 text-3xl font-bold tracking-tight sm:text-4xl",
                    dark ? "text-white" : "text-ink",
                )}
            >
                {title}
            </h2>
            {description && (
                <p
                    className={cn(
                        "mt-3 text-sm leading-relaxed sm:text-base",
                        dark ? "text-white/80" : "text-ink-muted",
                    )}
                >
                    {description}
                </p>
            )}
        </div>
    );
}