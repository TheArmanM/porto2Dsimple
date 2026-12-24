import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Zakaria Dwi Arman Maulana | Data Analyst",
    short_name: "Dwi Arman",
    description:
      "Portofolio Data Analyst dari Brebes, Indonesia: analisis churn dan penjualan dengan SQL, Excel, Power BI, dan Python.",
    lang: "id",
    start_url: "/",
    display: "standalone",
    background_color: "#070a18",
    theme_color: "#171233",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
