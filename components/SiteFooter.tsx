import { profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p className="site-footer__name">{profile.name}</p>
        <ul className="site-footer__links">
          <li><a href="#atas">Awal</a></li>
          <li><a href="#tentang">Tentang</a></li>
          <li><a href="#proyek">Proyek</a></li>
          <li><a href="#kontak">Kontak</a></li>
        </ul>
        <p className="site-footer__note">{profile.location}</p>
      </div>
    </footer>
  );
}
