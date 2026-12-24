import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import "./globals.css";

const face = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-face",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-mono-face",
});

const siteUrl = "https://simpleporto.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Zakaria Dwi Arman Maulana | Data Analyst",
  description:
    "Portofolio Data Analyst Zakaria Dwi Arman Maulana dari Brebes, Indonesia. Analisis churn dan penjualan dengan SQL, Excel, Power BI, dan Python, berlatar General IT dan cybersecurity.",
  keywords: [
    "Zakaria Dwi Arman Maulana",
    "Data Analyst",
    "SQL",
    "Excel",
    "Power BI",
    "Python pandas",
    "analisis churn",
    "Brebes",
  ],
  authors: [{ name: "Zakaria Dwi Arman Maulana", url: siteUrl }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    locale: "id_ID",
    url: siteUrl,
    siteName: "Portofolio Zakaria Dwi Arman Maulana",
    title: "Zakaria Dwi Arman Maulana | Data Analyst",
    description:
      "Data mentah jadi keputusan bisnis. Proyek analisis churn dan penjualan dengan SQL, Excel, Power BI, dan Python.",
  },
  twitter: {
    card: "summary",
    title: "Zakaria Dwi Arman Maulana | Data Analyst",
    description:
      "Data mentah jadi keputusan bisnis. Proyek analisis churn dan penjualan dengan SQL, Excel, Power BI, dan Python.",
  },
  robots: { index: true, follow: true },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Zakaria Dwi Arman Maulana",
  jobTitle: "Data Analyst",
  url: siteUrl,
  email: "mailto:zakariadwi.arman@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Brebes",
    addressRegion: "Jawa Tengah",
    addressCountry: "ID",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Universitas Muhammadiyah Purwokerto",
  },
  knowsAbout: ["Data Analysis", "SQL", "Microsoft Excel", "Power BI", "Python", "Cybersecurity"],
  sameAs: [
    "https://github.com/TheArmanM",
    "https://www.linkedin.com/in/zakaria-dwi-arman-maulana-5229a82ba/",
    "https://www.instagram.com/dwiarmanm_/",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${face.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: 'document.documentElement.classList.add("js");try{var m=localStorage.getItem("theme");if(m==="light"||m==="dark")document.documentElement.dataset.mode=m}catch(e){}',
          }}
        />
      </head>
      <body>
        <a className="skip" href="#main">Lewati ke konten</a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
