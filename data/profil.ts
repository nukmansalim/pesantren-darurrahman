import type { Pengurus, Profil } from "@/types/database";

export const profilData: Profil[] = [
  {
    id: 1,
    nama: "Pondok Pesantren Darurrahman Sumenep",
    sejarah:
      "Pondok Pesantren Darurrahman Sumenep didirikan pada 23 September 2011 di Sumenep, Jawa Timur sebagai lembaga pendidikan Islam yang memadukan tradisi keilmuan pesantren dengan pendidikan formal modern.\n\nSejak awal berdiri, pesantren berkomitmen menghadirkan lingkungan belajar yang tenang, berakhlakul karimah, dan terjangkau bagi masyarakat. Dalam perjalanannya, lembaga mengembangkan pendidikan formal SMP dan SMA Yayasan Abdullah serta jenjang pendidikan diniyah berjenjang mulai dari Isti'dad, Awaliyah, Wustho, hingga Ulya.\n\nWebsite ini menjadi pusat informasi resmi pesantren agar masyarakat dan wali santri dapat mengakses panduan pendaftaran, kurikulum, fasilitas, serta kabar terbaru tanpa tertimbun arus unggahan media sosial.",
    visi: "Menjadi pesantren yang unggul dalam membina generasi berilmu amaliah, berakhlak karimah, mandiri, serta mampu mengintegrasikan nilai-nilai keislaman dan ilmu pengetahuan umum.",
    misi: "Menyelenggarakan pendidikan formal (SMP & SMA Yayasan Abdullah) yang bermutu dan berdaya saing.\nMenyelenggarakan pendidikan diniyah berjenjang (Isti'dad, Awaliyah, Wustho, Ulya) berbasis tradisi keilmuan pesantren.\nMembiasakan ibadah, adab, kemandirian, dan kepedulian sosial dalam kehidupan asrama sehari-hari.\nMenjalin komunikasi yang terbuka antara pesantren, wali santri, alumni, dan masyarakat luas.",
    alamat: "Jl. Contoh Pesantren No. 123, Sumenep, Jawa Timur (Alamat Placeholder)",
    telepon: "0812-3456-7890",
    email: "info@darurrahman.example",
    tahun_berdiri: "23 September 2011",
    peta_embed:
      "https://www.openstreetmap.org/export/embed.html?bbox=113.8400%2C-7.0300%2C113.8900%2C-6.9900&layer=mapnik",
  },
];

export const pengurusData: Pengurus[] = [
  {
    id: 1,
    profil_id: 1,
    nama: "KH. Ahmad Placeholder",
    jabatan: "Pengasuh Pondok Pesantren",
    foto: "/images/placeholder/pengurus-default.svg",
    urutan: 1,
  },
  {
    id: 2,
    profil_id: 1,
    nama: "Ust. Muhammad Fulan, M.Pd.",
    jabatan: "Ketua Yayasan & Pembina Pendidikan",
    foto: "/images/placeholder/pengurus-default.svg",
    urutan: 2,
  },
  {
    id: 3,
    profil_id: 1,
    nama: "Ust. Abdul Karim, S.Pd.I.",
    jabatan: "Kepala Kepesantrenan Putra",
    foto: "/images/placeholder/pengurus-default.svg",
    urutan: 3,
  },
  {
    id: 4,
    profil_id: 1,
    nama: "Ustadzah Siti Aminah, S.Ag.",
    jabatan: "Kepala Kepesantrenan Putri",
    foto: "/images/placeholder/pengurus-default.svg",
    urutan: 4,
  },
  {
    id: 5,
    profil_id: 1,
    nama: "Ust. Zainal Abidin, S.Pd.",
    jabatan: "Kepala Sekolah SMP Yayasan Abdullah",
    foto: "/images/placeholder/pengurus-default.svg",
    urutan: 5,
  },
  {
    id: 6,
    profil_id: 1,
    nama: "Ust. Rahmat Hidayat, M.Si.",
    jabatan: "Kepala Sekolah SMA Yayasan Abdullah",
    foto: "/images/placeholder/pengurus-default.svg",
    urutan: 6,
  },
];
