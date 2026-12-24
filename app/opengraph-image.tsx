import { ImageResponse } from "next/og";

export const alt = "Zakaria Dwi Arman Maulana, Data Analyst dari Brebes, Indonesia";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const metrics = [
  { value: "35,8%", label: "churn Basic tertinggi" },
  { value: "Rp5,72 jt", label: "pendapatan hilang per bulan" },
  { value: "300", label: "pelanggan dianalisis" },
];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #070a18 0%, #171233 62%, #2a1a5e 100%)",
          color: "#f4f7ff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ fontSize: 30, fontWeight: 700 }}>Zakaria Dwi Arman Maulana</div>
            <div style={{ fontSize: 22, color: "#b7a8e8" }}>dwiarman.my.id</div>
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 22px",
              border: "1px solid rgba(157,184,232,0.55)",
              borderRadius: 999,
              fontSize: 22,
              color: "#e9d5ff",
            }}
          >
            Data Analyst · Brebes, Indonesia
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              columnGap: 18,
              fontSize: 76,
              fontWeight: 800,
              lineHeight: 1.05,
              maxWidth: 980,
            }}
          >
            <span>Data mentah jadi</span>
            <span style={{ color: "#c084fc" }}>keputusan bisnis.</span>
          </div>
          <div style={{ fontSize: 28, color: "#d6ccf5" }}>
            SQL · Excel · Power BI · Python pandas
          </div>
        </div>

        <div style={{ display: "flex", gap: 20 }}>
          {metrics.map((metric) => (
            <div
              key={metric.label}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 4,
                flex: 1,
                padding: "20px 24px",
                border: "1px solid rgba(157,184,232,0.35)",
                borderRadius: 20,
                background: "rgba(255,255,255,0.05)",
              }}
            >
              <div style={{ fontSize: 42, fontWeight: 800, color: "#c084fc" }}>{metric.value}</div>
              <div style={{ fontSize: 21, color: "#d6ccf5" }}>{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
