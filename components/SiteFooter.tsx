import { profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__name">{profile.name}</p>
        <ul className="footer__links">
          <li><a href="#atas">Awal</a></li>
          <li><a href="#tentang">Tentang</a></li>
          <li><a href="#proyek">Proyek</a></li>
          <li><a href="#kontak">Kontak</a></li>
        </ul>
        <p className="footer__note">dwiarman.my.id · {profile.location}</p>
      </div>
    </footer>
  );
}
