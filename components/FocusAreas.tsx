import { focusAreas } from "@/data/skills";
import { Reveal } from "@/components/Reveal";

export function FocusAreas() {
  return (
    <section className="section" id="fokus">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <p className="section-eyebrow">Bidang</p>
            <h2>Tiga bidang yang saya tekuni.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p>Analisis data yang utama. Dua bidang lain adalah latar pendukung dari kuliah dan magang.</p>
          </Reveal>
        </div>
        <div className="cap-grid">
          {focusAreas.map((area, index) => (
            <Reveal className="cap-card" key={area.id} delay={index * 0.08}>
              <span className="cap-card__index num">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{area.title}</h3>
                <p>{area.hint}</p>
              </div>
              <div className="cap-card__tools">
                {area.tools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
