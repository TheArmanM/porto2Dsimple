import Image from "next/image";
import { ProofPanel } from "@/components/ProofPanel";
import { Reveal } from "@/components/Reveal";

export function Hero() {
  return (
    <section className="hero" id="atas">
      <div className="container hero__grid">
        <div className="hero__copy">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              Data Analyst · Brebes, Indonesia
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h1>
              Data mentah jadi <em>keputusan bisnis.</em>
            </h1>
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
              <a className="btn btn--quiet" href="#kontak">Hubungi Saya</a>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.12}>
          <div className="hero__visual">
            <Image
              className="hero__photo"
              src="/dwi-arman.jpg"
              alt="Zakaria Dwi Arman Maulana, Data Analyst dari Brebes, berjas navy dengan pose lengan bersedekap"
              width={1080}
              height={1350}
              priority
            />
            <ProofPanel />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
