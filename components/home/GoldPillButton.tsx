import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface GoldPillButtonProps {
  href: string;
  label: string;
  external?: boolean;
  className?: string;
  variant?: "gold" | "emerald" | "white";
}

/**
 * Tombol pill khas desain Beranda dengan ikon panah melingkar di kanan.
 * Mengadaptasi komponen button-with-icon pada referensi Figma ke token warna proyek.
 */
export function GoldPillButton({
  href,
  label,
  external = false,
  className,
  variant = "gold",
}: GoldPillButtonProps) {
  const styles = {
    gold: {
      button:
        "bg-gold text-[#1A2822] hover:bg-gold-dark hover:text-white shadow-sm hover:shadow-md",
      badge: "bg-primary-dark text-white",
    },
    emerald: {
      button:
        "bg-primary text-white hover:bg-primary-dark shadow-sm hover:shadow-md",
      badge: "bg-white/20 text-white",
    },
    white: {
      button:
        "bg-white text-primary-dark hover:bg-primary-soft shadow-sm hover:shadow-md",
      badge: "bg-primary-soft text-primary-dark",
    },
  }[variant];

  const classes = cn(
    "group inline-flex items-center justify-center gap-2.5 rounded-full py-2 pl-6 pr-2.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2",
    styles.button,
    className,
  );

  const inner = (
    <>
      <span className="whitespace-nowrap">{label}</span>
      <span
        className={cn(
          "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
          styles.badge,
        )}
      >
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}
