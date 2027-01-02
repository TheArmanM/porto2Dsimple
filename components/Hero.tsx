import Image from "next/image";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/Reveal";

type Tool = {
  name: string;
  icon?: string;
  generic?: "sheet" | "database" | "chart" | "pie" | "shield";
  color?: string;
};

const tools: readonly Tool[] = [
  { name: "Microsoft Excel", generic: "sheet", color: "#21a366" },
  { name: "SQL", generic: "database", color: "#38bdf8" },
  {
    name: "Python",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
  },
  {
    name: "pandas",
    icon: "https://cdn.simpleicons.org/pandas/ffffff",
  },
  { name: "Power BI", generic: "chart", color: "#f2c811" },
  { name: "Tableau", generic: "pie", color: "#e97627" },
  {
    name: "Linux",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg",
  },
  { name: "Wazuh", generic: "shield", color: "#3585f9" },
  {
    name: "Hack The Box",
    icon: "https://cdn.simpleicons.org/hackthebox",
  },
];

function GenericIcon({ kind, color }: { kind: NonNullable<Tool["generic"]>; color?: string }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ color }} {...common}>
      {kind === "sheet" && (
        <>
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <path d="M4 9h16M4 15h16M10 3v18M16 3v18" />
        </>
      )}
      {kind === "database" && (
        <>
          <ellipse cx="12" cy="5" rx="7" ry="3" />
          <path d="M5 5v14c0 1.7 3.1 3 7 3s7-1.3 7-3V5" />
          <path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" />
        </>
      )}
      {kind === "chart" && (
        <>
          <path d="M4 20V10M10 20V4M16 20v-8M22 20H2" />
        </>
      )}
      {kind === "pie" && (
        <>
          <path d="M12 3v9l7.8 4.5A9 9 0 1 1 12 3Z" />
          <path d="M15.5 2.6A9 9 0 0 1 21.4 9H15.5Z" />
        </>
      )}
      {kind === "shield" && (
        <>
          <path d="M12 3l7 3v5c0 5-3.1 8.4-7 10-3.9-1.6-7-5-7-10V6Z" />
          <path d="m9 12 2 2 4-4" />
        </>
      )}
    </svg>
  );
}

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
          <ul className="hero__stats hero__tools" aria-label="Tools data analyst dan cyber">
            {tools.map((tool) => (
              <li key={tool.name} className="hero__tool">
                {tool.icon ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={tool.icon} alt="" width={40} height={40} loading="lazy" />
                ) : tool.generic ? (
                  <GenericIcon kind={tool.generic} color={tool.color} />
                ) : null}
                <span>{tool.name}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
