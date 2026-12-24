"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { projects } from "@/data/projects";
import type { ProjectCategory } from "@/lib/types";
import { Reveal } from "@/components/Reveal";

type Filter = ProjectCategory | "semua";

const filters: readonly { id: Filter; label: string }[] = [
  { id: "semua", label: "semua" },
  { id: "data", label: "data" },
  { id: "forensik", label: "forensik" },
  { id: "web", label: "web" },
];

export function ProjectIndex() {
  const [filter, setFilter] = useState<Filter>("semua");
  const [selectedId, setSelectedId] = useState<string>(projects[0]?.id ?? "");
  const reduced = useReducedMotion();
  const visible = filter === "semua" ? projects : projects.filter((project) => project.category === filter);
  const selected = visible.find((project) => project.id === selectedId) ?? visible[0];

  if (!selected) return null;

  const transition = reduced
    ? { duration: 0 }
    : { duration: 0.3, ease: [0.2, 0.8, 0.2, 1] as [number, number, number, number] };

  return (
    <section className="section" id="proyek">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <p className="section-eyebrow">Proyek pilihan</p>
            <h2>Proyek yang bisa dibuka dan dicek.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p>Dua proyek data, satu artikel jurnal forensik, dan satu aplikasi web desa. Klik kartunya untuk melihat konteks dan hasilnya.</p>
          </Reveal>
        </div>
        <Reveal delay={0.12}>
          <div className="filter-bar" role="tablist" aria-label="Filter proyek">
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                className="filter-btn"
                role="tab"
                aria-selected={filter === item.id}
                onClick={() => setFilter(item.id)}
              >
                {filter === item.id && (
                  <motion.span
                    className="filter-active"
                    layoutId="project-filter"
                    transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 34 }}
                  />
                )}
                <span>{item.label}</span>
              </button>
            ))}
          </div>
          <div className="project-grid">
            {visible.map((project) => (
              <article
                key={project.id}
                className={
                  project.id === "analisis-churn-pelanggan"
                    ? "project-card project-card--featured"
                    : "project-card"
                }
              >
                {selected.id === project.id && (
                  <motion.span
                    className="project-active"
                    layoutId="project-active"
                    transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 340, damping: 32 }}
                  />
                )}
                <button
                  type="button"
                  className="project-card__select"
                  aria-pressed={selected.id === project.id}
                  onClick={() => setSelectedId(project.id)}
                >
                  <span className="project-card__top">
                    <span className="project-card__index num">{project.index}</span>
                    <span className="project-card__index">{project.category}</span>
                  </span>
                  <span>
                    <span className="project-card__title">{project.title}</span>
                    <span className="project-card__summary">{project.summary}</span>
                  </span>
                  {project.metric && (
                    <span className="project-card__metric">
                      <span>{project.metricNote}</span>
                      <strong className="num">{project.metric}</strong>
                    </span>
                  )}
                  <span className="project-card__stack">
                    {project.tools.slice(0, 4).map((tool) => (
                      <span className="stack-chip" key={tool}>{tool}</span>
                    ))}
                  </span>
                </button>
                {project.link && (
                  <a
                    className="project-card__link"
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {project.linkLabel ?? "Lihat proyek"} →
                  </a>
                )}
              </article>
            ))}
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={selected.id}
              className="project-detail"
              role="tabpanel"
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 1 } : { opacity: 0, y: -10 }}
              transition={transition}
            >
              <div>
                <h3>{selected.title}</h3>
                <p>{selected.context}</p>
                <p>{selected.work}</p>
              </div>
              <div>
                <span className="label">alat</span>
                <div className="project-detail__tools">
                  {selected.tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>
                {selected.link && (
                  <p>
                    <a href={selected.link} target="_blank" rel="noreferrer">
                      {selected.linkLabel ?? "Lihat proyek"}
                    </a>
                  </p>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
