import { GeometricField } from "@/components/GeometricField";
import { Reveal } from "@/components/Reveal";

const proofPoints = [
  { value: "300", label: "baris pelanggan dibersihkan dari 310 baris mentah" },
  { value: "35,8%", label: "churn pelanggan Basic, 58 dari 162" },
  { value: "Rp5,72 jt", label: "pendapatan hilang per bulan yang terpetakan" },
] as const;

export function Hero() {
  return (
    <section className="hero" id="atas">
      <div className="container hero__grid">
        <div className="hero__copy">
          <Reveal>
            <p className="eyebrow">Data Analyst · Brebes, Indonesia</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h1>Data mentah jadi keputusan bisnis.</h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="hero__sentence">
              Saya mengubah data yang berantakan jadi temuan yang bisa ditindaklanjuti, dengan SQL,
              Excel, Power BI, dan Python. Latar saya General IT, cybersecurity dan pengembangan web.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="hero__actions">
              <a className="btn" href="#proyek">Lihat Proyek Data</a>
              <a className="btn btn--quiet" href="#kontak">Kontak</a>
            </div>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="role-row">
              <span className="role-chip">Brebes, Indonesia</span>
              <span className="role-chip">S1 Informatika</span>
              <span className="role-chip">BNSP Database Administrator</span>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.12}>
          <GeometricField />
        </Reveal>
      </div>
      <div className="container">
        <Reveal delay={0.2}>
          <div className="proof-strip">
            {proofPoints.map((point) => (
              <div className="proof-card" key={point.label}>
                <span className="proof-card__value">{point.value}</span>
                <span className="proof-card__label">{point.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
