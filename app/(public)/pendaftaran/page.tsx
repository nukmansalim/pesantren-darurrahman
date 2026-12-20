import type { Metadata } from "next";
import { FadeUp } from "@/components/public";

export const metadata: Metadata = {
  title: "Informasi Pendaftaran",
};

export default function PendaftaranPlaceholderPage() {
  return (
    <section className="bg-primary-soft py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <FadeUp>
          <div className="card-surface p-8 sm:p-12">
            <span className="inline-block rounded-full bg-gold-soft px-3 py-1 text-xs font-semibold text-gold-dark">
              Route Sementara • Tahap 4
            </span>
            <h1 className="mt-3 text-3xl font-bold text-primary-dark">
              Informasi Pendaftaran (PSB)
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Halaman ini akan menampilkan status pendaftaran tahun ajaran aktif,
              alur pendaftaran bertahap, persyaratan, jadwal gelombang, serta
              kontak panitia PSB pada Tahap 4.
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
