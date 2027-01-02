import { site } from "@/data/site";
import { Reveal } from "@/components/Reveal";

export function Contact() {
  return (
    <section className="section section--contact" id="kontak">
      <div className="container">
        <Reveal className="contact-panel">
          <div>
            <p className="section-eyebrow">Kontak</p>
            <h2>Hubungi saya</h2>
            <p>
              Terbuka untuk posisi analis data, proyek lepas, atau diskusi soal
              analisis. Email cara tercepat; balas biasanya satu hari kerja.
            </p>
          </div>
          <div className="contact-links">
            <a className="contact-link contact-link--primary" href={`mailto:${site.email}`}>
              <span>Email</span>
              <strong>{site.email}</strong>
            </a>
            <a className="contact-link" href={site.linkedin} target="_blank" rel="noreferrer">
              <span>LinkedIn</span>
              <strong>linkedin.com/in/zakaria-dwi-arman-maulana</strong>
            </a>
            <a className="contact-link" href={site.github} target="_blank" rel="noreferrer">
              <span>GitHub</span>
              <strong>github.com/TheArmanM</strong>
            </a>
          </div>
          <figure className="location-map">
            <figcaption>
              <span>Lokasi</span>
              <strong>Kabupaten Brebes, Jawa Tengah</strong>
            </figcaption>
            <iframe
              title="Peta Kabupaten Brebes, Jawa Tengah"
              src="https://www.google.com/maps?q=Kabupaten+Brebes,+Jawa+Tengah&z=9&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
