import type { Project } from "@/lib/types";


export const projects: readonly Project[] = [
  {
    id: "analisis-churn-pelanggan",
    index: "01",
    title: "Analisis Churn Pelanggan",
    category: "data",
    summary: "Kenapa pelanggan Basic paling banyak kabur, dan segmen mana yang diselamatkan dulu?",
    context:
      "310 baris data pelanggan layanan langganan digital dibersihkan jadi 300, lalu churn dihitung per segmen dengan penyebutnya masing-masing.",
    work:
      "Churn Basic 35,8% (58 dari 162) dengan kerugian Rp2,84 juta per bulan, hampir separuh total Rp5,72 juta yang hilang. Setiap angka dibuktikan tiga cara: PivotTable Excel, query SQL, dan pandas, sampai hasilnya sama.",
    tools: ["Excel", "SQL", "Python pandas", "Power BI"],
    metric: "35,8%",
    metricNote: "Churn Basic tertinggi, hampir separuh uang yang hilang.",
    link: "https://github.com/TheArmanM/analisis-churn-pelanggan",
    linkLabel: "Lihat repo dan laporan",
  },
  {
    id: "analisis-kinerja-cabang",
    index: "02",
    title: "Analisis Kinerja Penjualan dan Target Cabang",
    category: "data",
    summary: "2.245 transaksi bersih dari 5 cabang selama 2025, pencapaian target 100,78%.",
    context:
      "2.245 transaksi bersih dari 5 cabang selama 2025 dianalisis untuk melihat pencapaian target dan kinerja tiap cabang.",
    work:
      "Pencapaian target 100,78%. Surabaya pendapatan terbesar Rp326,3 juta dengan margin rate terendah 12,14%, sejalan diskon rata-rata 14,07%, dan Brebes pencapaian terendah 89,41%. Diverifikasi dengan Excel, SQL, dan Python pandas, lalu disajikan dalam dashboard Power BI dua halaman.",
    tools: ["Excel", "SQL", "Python pandas", "Power BI"],
    metric: "100,78%",
    metricNote: "Pencapaian target 2025, Brebes terendah 89,41%.",
    link: "https://github.com/TheArmanM/analisis-kinerja-cabang",
    linkLabel: "Lihat repo dan laporan",
  },
  {
    id: "analisis-penjualan-toko-online",
    index: "03",
    title: "Analisis Penjualan Toko Online",
    category: "data",
    summary: "52 transaksi dibersihkan jadi 48, lalu produk dan kota terlarisnya dihitung.",
    context:
      "52 baris transaksi mentah mengandung data ganda dan kosong, dibersihkan jadi 48 baris yang layak dianalisis.",
    work:
      "Pendapatan Rp20,1 juta dari 156 unit terjual. Earbuds teratas dengan 44% pendapatan dan Jakarta kota teratas. Hasil PivotTable dibuktikan ulang dengan query SQL.",
    tools: ["Excel", "PivotTable", "SQL", "Power BI"],
    metric: "Rp20,1 jt",
    metricNote: "Earbuds teratas 44%, Jakarta kota teratas.",
    link: "https://github.com/TheArmanM/analisis-penjualan-toko-online",
    linkLabel: "Lihat repo dan laporan",
  },
  {
    id: "forensik-cctv",
    index: "04",
    title: "Forensik Digital pada CCTV",
    category: "forensik",
    summary: "Akuisisi dan analisis barang bukti rekaman CCTV mengikuti standar internasional.",
    context: "Rekaman CCTV harus dijaga keutuhannya sejak diambil, supaya layak dipakai sebagai barang bukti.",
    work:
      "Menyusun prosedur akuisisi dan analisis mengikuti ISO/IEC 27037 dan 27042. Terbit sebagai artikel jurnal.",
    tools: ["FTK Imager", "Autopsy", "Digital Forensics Framework"],
    metric: "DOI",
    metricNote: "Artikel jurnal, penulis pertama.",
    link: "https://doi.org/10.37339/e-komtek.v9i2.2920",
    linkLabel: "Baca artikelnya (DOI)",
  },
  {
    id: "e-pajak-dawuhan",
    index: "05",
    title: "Sistem Informasi e-Pajak Desa Dawuhan",
    category: "web",
    summary: "Aplikasi pencatatan pajak desa berbasis Next.js dan PostgreSQL.",
    context: "Proyek web untuk mencatat dan mengelola data pajak tingkat desa.",
    work: "Dibangun dengan Next.js, TypeScript, Prisma ORM, dan PostgreSQL.",
    tools: ["Next.js", "TypeScript", "Prisma ORM", "PostgreSQL", "Tailwind CSS"],
  },
];

