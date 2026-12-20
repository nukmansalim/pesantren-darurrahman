import type { Metadata } from "next";
import { FadeUp } from "@/components/public";

export const metadata: Metadata = {
  title: "Program Pendidikan",
};

export default function ProgramPendidikanPlaceholderPage() {
  return (
    <section className="bg-primary-soft py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <FadeUp>
          <div className="card-surface p-8 sm:p-12">
            <span className="inline-block rounded-full bg-gold-soft px-3 py-1 text-xs font-semibold text-gold-dark">
              Route Sementara • Tahap 3
            </span>
            <h1 className="mt-3 text-3xl font-bold text-primary-dark">
              Program Pendidikan
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Halaman ini akan menampilkan program Pendidikan Formal (SMP &amp;
              SMA Yayasan Abdullah) dan Pendidikan Diniyah (Isti&apos;dad,
              Awaliyah, Wustho, Ulya) beserta halaman detail pada Tahap 3.
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
