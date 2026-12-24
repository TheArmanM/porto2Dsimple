import { Reveal } from "@/components/Reveal";

const skills = [
  { name: "Excel · PivotTable", level: "Menengah", width: "68%" },
  { name: "SQL", level: "Dasar, terbukti di proyek", width: "45%" },
  { name: "Python · pandas", level: "Dasar, terbukti di proyek", width: "45%" },
  { name: "Power BI", level: "Dasar, dashboard portofolio", width: "42%" },
  { name: "Tableau", level: "Dasar", width: "35%" },
  { name: "Data Cleaning", level: "Dasar, 310 jadi 300 baris", width: "50%" },
] as const;

export function Skills() {
  return (
    <section className="section section--tight" id="keahlian">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <p className="section-eyebrow">Keahlian</p>
            <h2>
              Alat yang saya pakai, <span className="grad-text">level apa adanya.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p>Tidak ada persen karangan. Setiap level di bawah punya buktinya di proyek portofolio.</p>
          </Reveal>
        </div>
        <div className="skill-grid">
          {skills.map((skill, index) => (
            <Reveal className="skill-card" key={skill.name} delay={index * 0.05}>
              <div className="skill-card__head">
                <strong>{skill.name}</strong>
                <span>{skill.level}</span>
              </div>
              <div className="skill-bar" aria-hidden="true">
                <span style={{ width: skill.width }} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
