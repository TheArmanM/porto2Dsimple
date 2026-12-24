import type { FocusArea } from "@/lib/types";

export const focusAreas: readonly FocusArea[] = [
  {
    id: "data",
    title: "Analisis Data",
    hint: "Membersihkan data, menghitung churn dan penjualan, lalu menyusun laporan dan dashboard.",
    tools: ["SQL", "Excel", "Power BI", "Python pandas", "Tableau"],
  },
  {
    id: "security",
    title: "General IT · Cybersecurity",
    hint: "Forensik digital CCTV, dasar analisis kerentanan, dan jaringan komputer.",
    tools: ["Forensik digital", "FTK Imager", "Autopsy", "Linux", "Nmap"],
  },
  {
    id: "web",
    title: "Pengembangan Web",
    hint: "Membangun aplikasi web dengan Next.js dan TypeScript, termasuk situs portofolio ini.",
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
];
