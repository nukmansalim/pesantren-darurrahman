import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Pondok Pesantren Darurrahman Sumenep",
    template: "%s | Pondok Pesantren Darurrahman Sumenep",
  },
  description:
    "Pusat informasi resmi Pondok Pesantren Darurrahman Sumenep, Jawa Timur. Pendidikan formal (SMP & SMA Yayasan Abdullah) dan diniyah (Isti'dad, Awaliyah, Wustho, Ulya).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} ${poppins.variable}`}>
      <body className="min-h-screen bg-surface text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
