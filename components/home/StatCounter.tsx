"use client";

import { useEffect, useRef, useState } from "react";
import { Building2, GraduationCap, ShieldCheck, Users } from "lucide-react";

export interface StatItem {
  label: string;
  target: number;
  suffix?: string;
  icon: "users" | "graduation" | "building" | "shield";
  useGrouping?: boolean;
}

function renderIcon(icon: StatItem["icon"]) {
  const cls = "h-8 w-8 text-gold";
  switch (icon) {
    case "users":
      return <Users className={cls} aria-hidden="true" />;
    case "graduation":
      return <GraduationCap className={cls} aria-hidden="true" />;
    case "building":
      return <Building2 className={cls} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={cls} aria-hidden="true" />;
  }
}

export function StatCounterGrid({ items }: { items: StatItem[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [values, setValues] = useState<number[]>(() => items.map(() => 0));

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setValues(items.map((item) => item.target));
      setStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [items]);

  useEffect(() => {
    if (!started) return;
    const duration = 1200;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValues(items.map((item) => Math.round(item.target * eased)));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [started, items]);

  return (
    <div
      ref={containerRef}
      className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
    >
      {items.map((item, idx) => {
        const display = item.useGrouping
          ? new Intl.NumberFormat("id-ID").format(values[idx] ?? 0)
          : String(values[idx] ?? 0);

        return (
          <div
            key={item.label}
            className="flex flex-col items-center gap-2 rounded-2xl border border-white/15 bg-primary-dark/65 px-5 py-7 text-center backdrop-blur-sm transition-transform duration-200 hover:-translate-y-1"
          >
            {renderIcon(item.icon)}
            <p className="font-heading text-4xl font-bold tracking-tight text-white sm:text-[42px]">
              {display}
              {item.suffix ?? ""}
            </p>
            <p className="text-xs font-medium text-white/85 sm:text-[13px]">
              {item.label}
            </p>
          </div>
        );
      })}
    </div>
  );
}
