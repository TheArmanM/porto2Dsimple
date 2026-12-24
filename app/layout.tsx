import type { Metadata, Viewport } from "next";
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

const siteUrl = "https://dwiarman.my.id";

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
  creator: "Zakaria Dwi Arman Maulana",
  publisher: "Zakaria Dwi Arman Maulana",
  applicationName: "Portofolio Zakaria Dwi Arman Maulana",
  category: "technology",
  referrer: "origin-when-cross-origin",
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "profile",
    locale: "id_ID",
    url: siteUrl,
    siteName: "Portofolio Zakaria Dwi Arman Maulana",
    title: "Zakaria Dwi Arman Maulana | Data Analyst",
    description:
      "Portofolio Data Analyst dari Brebes. Analisis churn 300 pelanggan dan penjualan toko online dengan SQL, Excel, Power BI, dan Python.",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@dwiarmanm_",
    title: "Zakaria Dwi Arman Maulana | Data Analyst",
    description:
      "Portofolio Data Analyst dari Brebes. Analisis churn 300 pelanggan dan penjualan toko online dengan SQL, Excel, Power BI, dan Python.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const personId = `${siteUrl}/#person`;

const schemaGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Portofolio Zakaria Dwi Arman Maulana",
      inLanguage: "id-ID",
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profile`,
      url: siteUrl,
      name: "Zakaria Dwi Arman Maulana | Data Analyst",
      inLanguage: "id-ID",
      isPartOf: { "@id": `${siteUrl}/#website` },
      mainEntity: { "@id": personId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: "Zakaria Dwi Arman Maulana",
      alternateName: "Dwi Arman",
      jobTitle: "Data Analyst",
      description:
        "Data Analyst dari Brebes, Indonesia, berlatar General IT dan cybersecurity. Menganalisis data dengan SQL, Excel, Power BI, dan Python.",
      url: siteUrl,
      image: `${siteUrl}/dwi-arman.jpg`,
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
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        name: "BNSP Database Administrator",
        credentialCategory: "certification",
        recognizedBy: { "@type": "Organization", name: "Badan Nasional Sertifikasi Profesi" },
      },
      knowsLanguage: ["id", "en"],
      knowsAbout: [
        "Data Analysis",
        "SQL",
        "Microsoft Excel",
        "Power BI",
        "Python pandas",
        "Data Cleaning",
        "Data Visualization",
        "Churn Analysis",
        "Cybersecurity",
        "Digital Forensics",
      ],
      sameAs: [
        "https://github.com/TheArmanM",
        "https://www.linkedin.com/in/zakaria-dwi-arman-maulana-5229a82ba/",
        "https://www.instagram.com/dwiarmanm_/",
      ],
    },
    {
      "@type": "ItemList",
      name: "Proyek pilihan Zakaria Dwi Arman Maulana",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "CreativeWork",
            name: "Analisis Churn Pelanggan",
            url: "https://github.com/TheArmanM/analisis-churn-pelanggan",
            author: { "@id": personId },
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@type": "CreativeWork",
            name: "Analisis Penjualan Toko Online",
            url: "https://github.com/TheArmanM/analisis-penjualan-toko-online",
            author: { "@id": personId },
          },
        },
        {
          "@type": "ListItem",
          position: 3,
          item: {
            "@type": "ScholarlyArticle",
            name: "Digital Forensics Implementation on CCTV Using ISO/IEC 27037 and ISO/IEC 27042",
            url: "https://doi.org/10.37339/e-komtek.v9i2.2920",
            author: { "@id": personId },
          },
        },
      ],
    },
  ],
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f2ff" },
    { media: "(prefers-color-scheme: dark)", color: "#070a18" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${face.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: 'document.documentElement.classList.add("js");try{var m=localStorage.getItem("theme");document.documentElement.dataset.mode=(m==="light"||m==="dark")?m:"dark"}catch(e){}',
          }}
        />
      </head>
      <body>
        <a className="skip" href="#main">Lewati ke konten</a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
        />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
