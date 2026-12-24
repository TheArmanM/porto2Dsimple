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
    background_color: "#0d1322",
    theme_color: "#16233f",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
