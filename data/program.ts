import type { ProgramPendidikan } from "@/types/database";

export const programPendidikanData: ProgramPendidikan[] = [
  {
    id: 1,
    jenis: "formal",
    jenjang: "SMP",
    nama: "SMP Yayasan Abdullah",
    slug: "smp-yayasan-abdullah",
    deskripsi:
      "Pendidikan formal tingkat menengah pertama yang mengintegrasikan kurikulum nasional dengan pembinaan adab, pembiasaan ibadah harian, dan penguatan dasar literasi keislaman santri.",
    kurikulum:
      "Pendidikan Agama Islam & Budi Pekerti\nBahasa Indonesia, Bahasa Inggris & Bahasa Arab Dasar\nMatematika & Ilmu Pengetahuan Alam (IPA)\nIlmu Pengetahuan Sosial (IPS) & PKn\nInformatika Dasar & Keterampilan Digital\nTahsin & Pembiasaan Ibadah Harian",
    gambar: "/images/placeholder/program-default.svg",
    urutan: 1,
  },
  {
    id: 2,
    jenis: "formal",
    jenjang: "SMA",
    nama: "SMA Yayasan Abdullah",
    slug: "sma-yayasan-abdullah",
    deskripsi:
      "Pendidikan formal tingkat menengah atas yang menyiapkan lulusan berwawasan luas, berkarakter Islami, serta siap melanjutkan ke perguruan tinggi maupun pengabdian masyarakat.",
    kurikulum:
      "Kelompok Mata Pelajaran Umum Kurikulum Nasional\nMatematika Tingkat Lanjut, Sains & Sosial Humaniora\nBahasa Indonesia, Bahasa Inggris & Bahasa Arab\nPenguatan Literasi Riset & Penulisan Karya Ilmiah\nKepemimpinan, Organisasi & Muhadhoroh\nBimbingan Karir & Persiapan Perguruan Tinggi",
    gambar: "/images/placeholder/program-default.svg",
    urutan: 2,
  },
  {
    id: 3,
    jenis: "diniyah",
    jenjang: "Isti'dad",
    nama: "Madrasah Diniyah Isti'dad",
    slug: "diniyah-istidad",
    deskripsi:
      "Kelas persiapan dasar bagi santri baru untuk memantapkan kemampuan membaca Al-Qur'an, dasar tulis Arab, praktik ibadah harian, serta pengenalan budaya belajar pesantren.",
    kurikulum:
      "Tahsin & Dasar Tajwid Al-Qur'an\nImla' & Pengenalan Huruf Hijaiyah Bersambung\nFiqih Ibadah Praktis (Wudhu & Shalat)\nAkhlak & Adab Santri Sehari-hari\nHafalan Doa Harian & Surat Pendek",
    gambar: "/images/placeholder/program-default.svg",
    urutan: 3,
  },
  {
    id: 4,
    jenis: "diniyah",
    jenjang: "Awaliyah",
    nama: "Madrasah Diniyah Awaliyah",
    slug: "diniyah-awaliyah",
    deskripsi:
      "Tahap dasar pendidikan diniyah berjenjang yang membangun fondasi ilmu alat (nahwu dan sharaf dasar), tauhid, fiqih, serta sejarah Islam secara bertahap.",
    kurikulum:
      "Aqidah / Tauhid Dasar\nFiqih Ibadah & Muamalah Ringkas\nNahwu & Sharaf Pemula\nAkhlak lil Banin / Banat\nTarikh (Sejarah Nabi & Khulafaur Rasyidin)\nPraktik Baca Tulis Arab",
    gambar: "/images/placeholder/program-default.svg",
    urutan: 4,
  },
  {
    id: 5,
    jenis: "diniyah",
    jenjang: "Wustho",
    nama: "Madrasah Diniyah Wustho",
    slug: "diniyah-wustho",
    deskripsi:
      "Tahap menengah yang memperdalam penguasaan kaidah bahasa Arab, pembacaan kitab kuning tingkat dasar-menengah, serta penguatan pemahaman fiqih dan hadits.",
    kurikulum:
      "Nahwu & Sharaf Lanjutan\nFiqih & Pengantar Ushul Fiqih\nTafsir & Hadits Pilihan\nTauhid & Tasawuf Dasar\nBahasa Arab Aktif & Muhadhoroh\nLatihan Membaca Kitab Kuning",
    gambar: "/images/placeholder/program-default.svg",
    urutan: 5,
  },
  {
    id: 6,
    jenis: "diniyah",
    jenjang: "Ulya",
    nama: "Madrasah Diniyah Ulya",
    slug: "diniyah-ulya",
    deskripsi:
      "Tahap lanjutan bagi santri senior yang menitikberatkan pada pendalaman kitab turats, kajian fiqih kontemporer, penguasaan ilmu alat, serta kesiapan dakwah dan pengajaran.",
    kurikulum:
      "Kajian Kitab Kuning Lanjutan\nUshul Fiqih & Qawaid Fiqhiyyah\nUlumul Qur'an & Ulumul Hadits\nBalaghah & Mantiq Dasar\nFaraidh & Fiqih Muamalah\nPraktek Mengajar & Dakwah Masyarakat",
    gambar: "/images/placeholder/program-default.svg",
    urutan: 6,
  },
];
