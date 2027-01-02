import { profile } from "@/data/profile";
import { Reveal } from "@/components/Reveal";


export function About() {
  return (
    <section className="section section--tight" id="tentang">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <h2>S1 Teknik Informatika, sertifikasi BNSP.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p>Saya lulusan Teknik Informatika Universitas Muhammadiyah Purwokerto. Tiga proyek data di bawah saya kerjakan dari data mentah sampai laporan, dan angka kuncinya saya hitung ulang dengan cara kedua sebelum ditulis.</p>
          </Reveal>
        </div>
        <div className="background-grid">
          <Reveal className="bg-card bg-card--lead">
            <span className="label">lokasi</span>
            <span className="bg-card__value">{profile.location}</span>
            <figure className="location-map location-map--card">
              <iframe
                title="Peta Kabupaten Brebes, Jawa Tengah"
                src="https://www.google.com/maps?q=Kabupaten+Brebes,+Jawa+Tengah&z=9&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </figure>
          </Reveal>
          <Reveal className="bg-card" delay={0.08}>
            <span className="label">pendidikan</span>
            <span className="bg-card__value">{profile.degree}</span>
          </Reveal>
          <Reveal className="bg-card" delay={0.16}>
            <span className="label">sertifikasi</span>
            <span className="bg-card__value">{profile.certification}</span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
