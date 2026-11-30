import { profile } from "@/data/profile";
import { Reveal } from "@/components/Reveal";

export function Contact() {
  return (
    <section className="section section--tight" id="kontak">
      <div className="container">
        <Reveal className="contact-panel">
          <div>
            <h2>Email Brebes, kode di Github.</h2>
            <p>Dua jalur ini cukup untuk melanjutkan kerja sama.</p>
          </div>
          <div className="contact-links">
            <a className="contact-link" href={`mailto:${profile.email}`}>
              <span className="label">email</span>
              <span>{profile.email}</span>
            </a>
            <a className="contact-link" href={profile.github}>
              <span className="label">github</span>
              <span>{profile.github}</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
