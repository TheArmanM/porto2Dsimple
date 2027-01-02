import Image from "next/image";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/Reveal";

const stats = [
  { value: "3", label: "proyek data, bisa dibuka dan dicek" },
  { value: "2.245", label: "transaksi cabang dianalisis" },
  { value: "35,8%", label: "churn Basic, segmen prioritas" },
  { value: "3 cara", label: "angka dibuktikan ulang" },
  { value: "DOI", label: "artikel jurnal, penulis pertama" },
] as const;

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
              Halo, saya <span className="grad-text">Dwi Arman</span>
            </h1>
            <p className="hero__tagline">Data mentah jadi keputusan bisnis.</p>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="hero__sentence">
              Saya membersihkan dan menganalisis data dengan SQL, Excel, Power BI, dan Python, lalu
              menuliskan temuannya supaya bisa dipakai mengambil keputusan. Latar saya General IT,
              cybersecurity, dan pengembangan web.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="hero__actions">
              <a className="btn" href="#proyek">Lihat Proyek →</a>
              <a className="btn btn--quiet" href="#kontak">Hubungi Saya</a>
            </div>
            <div className="hero__socials">
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={profile.instagram} target="_blank" rel="noreferrer">Instagram</a>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.12}>
          <div className="hero__visual">
            <div className="hero__ring">
              <Image
                className="hero__photo"
                src="/dwi-arman.jpg"
                alt="Zakaria Dwi Arman Maulana, Data Analyst dari Brebes, berjas navy dengan pose lengan bersedekap"
                width={1080}
                height={1350}
                priority
              />
            </div>
            <div className="hero__chip hero__chip--tools">
              <strong>SQL · Excel · Python</strong>
              <span>alat utama</span>
            </div>
            <div className="hero__chip hero__chip--bnsp">
              <strong>BNSP Database</strong>
              <span>Administrator 2026</span>
            </div>
            <div className="hero__chip hero__chip--churn">
              <strong>35,8% churn Basic</strong>
              <span>58 dari 162 pelanggan</span>
            </div>
          </div>
        </Reveal>
      </div>
      <div className="container">
        <Reveal delay={0.2}>
          <dl className="hero__stats">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="grad-text">{stat.value}</dt>
                <dd>{stat.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
