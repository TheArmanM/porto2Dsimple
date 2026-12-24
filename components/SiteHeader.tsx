"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";

const links = [
  { id: "atas", href: "#atas", label: "Beranda" },
  { id: "tentang", href: "#tentang", label: "Tentang" },
  { id: "keahlian", href: "#keahlian", label: "Keahlian" },
  { id: "fokus", href: "#fokus", label: "Fokus" },
  { id: "proyek", href: "#proyek", label: "Proyek" },
  { id: "kontak", href: "#kontak", label: "Kontak" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("atas");
  const reduced = useReducedMotion();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-28% 0px -56% 0px", threshold: [0, 0.2, 0.6] },
    );

    links.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header className="topbar">
      <div className="container topbar__inner">
        <a className="wordmark" href="#atas" aria-label="Zakaria Dwi Arman Maulana, kembali ke awal">
          <strong><span className="wordmark__mark" aria-hidden="true">◆</span> DwiArman</strong>
          <span>dwiarman.my.id</span>
        </a>
        <nav className="nav-rail" id="primary-navigation" aria-label="Navigasi utama" data-open={open}>
          {links.map((link) => (
            <a
              key={link.id}
              href={link.href}
              aria-current={active === link.id ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              {active === link.id && (
                <motion.span
                  className="nav-active"
                  layoutId="nav-active"
                  transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 34 }}
                />
              )}
              <span>{link.label}</span>
            </a>
          ))}
        </nav>
        <div className="topbar__actions">
          <a className="btn btn--cv" href="/CV-Zakaria-Dwi-Arman-Maulana.pdf" download>Unduh CV</a>
          <ThemeToggle />
          <button
            type="button"
            className="icon-btn menu-btn"
            aria-expanded={open}
            aria-controls="primary-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            <span aria-hidden="true">{open ? "Tutup" : "Menu"}</span>
            <span className="visually-hidden">{open ? "Tutup navigasi" : "Buka navigasi"}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
