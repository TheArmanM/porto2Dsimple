import { GeometricField } from "@/components/GeometricField";
import { Reveal } from "@/components/Reveal";

export function Hero() {
  return (
    <section className="hero" id="atas">
      <div className="container hero__grid">
        <div className="hero__copy">
          <Reveal>
            <h1>Web rapi, data jelas, bukti terbaca.</h1>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="hero__sentence">
              Saya mengerjakan pengembangan web, analisis data, dan forensik digital dari Brebes.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="hero__actions">
              <a className="btn" href="#proyek">Lihat Proyek</a>
              <a className="btn btn--quiet" href="#kontak">Kontak</a>
            </div>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="role-row">
              <span className="role-chip">Brebes</span>
              <span className="role-chip">S1 Informatika</span>
              <span className="role-chip">Database Administrator</span>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.12}>
          <GeometricField />
        </Reveal>
      </div>
    </section>
  );
}
