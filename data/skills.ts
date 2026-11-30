import type { FocusArea } from "@/lib/types";

export const focusAreas: readonly FocusArea[] = [
  {
    id: "web",
    title: "Pengembangan Web",
    hint: "Antarmuka dan sisi server dalam satu alur kerja.",
    tools: ["Next.js", "React", "TypeScript", "JavaScript", "PHP", "Prisma ORM", "Tailwind CSS"],
  },
  {
    id: "data",
    title: "Data & Database",
    hint: "Dari query sampai gambaran yang bisa dibaca.",
    tools: ["SQL", "MySQL", "PostgreSQL", "Excel", "Power BI", "Tableau"],
  },
  {
    id: "security",
    title: "Keamanan & Forensik Digital",
    hint: "Kerentanan, bukti digital, dan jaringan komputer.",
    tools: ["Analisis kerentanan", "Forensik digital", "Jaringan komputer", "FTK Imager", "Autopsy", "Digital Forensics Framework"],
  },
];
