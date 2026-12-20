import type { ReactNode } from "react";
import {
  FloatingActions,
  Footer,
  Header,
  TopBar,
} from "@/components/public";
import {
  getMediaSosialLinks,
  getProfil,
  getVirtualTourLink,
} from "@/lib/data";

export default async function PublicLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [profil, virtualTour, mediaSosial] = await Promise.all([
    getProfil(),
    getVirtualTourLink(),
    getMediaSosialLinks(),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-surface text-ink">
      <TopBar profil={profil} mediaSosial={mediaSosial} />
      <Header
        profil={profil}
        virtualTour={virtualTour}
        mediaSosial={mediaSosial}
      />
      <main className="flex-1">{children}</main>
      <Footer
        profil={profil}
        virtualTour={virtualTour}
        mediaSosial={mediaSosial}
      />
      <FloatingActions telepon={profil.telepon} namaPesantren={profil.nama} />
    </div>
  );
}
