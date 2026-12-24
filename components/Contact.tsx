import { profile } from "@/data/profile";
import { Reveal } from "@/components/Reveal";

export function Contact() {
  return (
    <section className="section section--tight" id="kontak">
      <div className="container">
        <Reveal className="contact-panel">
          <div>
            <h2>Punya data yang belum terbaca?</h2>
            <p>Terbuka peluang Data Analyst, remote maupun di Pulau Jawa.</p>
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
        </Reveal>
      </div>
    </section>
  );
}
