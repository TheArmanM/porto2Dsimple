import { profile } from "@/data/profile";
import { Reveal } from "@/components/Reveal";

export function Contact() {
  return (
    <section className="section section--tight" id="kontak">
      <div className="container">
        <Reveal className="contact-panel">
          <div>
            <h2>Hubungi saya.</h2>
            <p>Saya terbuka untuk peluang Data Analyst, remote maupun di Pulau Jawa, dan bisa mulai segera.</p>
          </div>
          <div className="contact-links">
            <a className="contact-link" href={`mailto:${profile.email}`}>
              <span className="label">email</span>
              <span>{profile.email} ↗</span>
            </a>
            <a className="contact-link" href={profile.github}>
              <span className="label">github</span>
              <span>github.com/TheArmanM ↗</span>
            </a>
            <a className="contact-link" href={profile.linkedin}>
              <span className="label">linkedin</span>
              <span>Zakaria Dwi Arman Maulana ↗</span>
            </a>
            <a className="contact-link" href={profile.instagram}>
              <span className="label">instagram</span>
              <span>@dwiarmanm_ ↗</span>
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
