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
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const reduced = useReducedMotion();
  const visible = filter === "semua" ? projects : projects.filter((project) => project.category === filter);
  const selected = visible.find((project) => project.id === selectedId);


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
            <p>Tiga proyek data, satu artikel jurnal forensik, dan satu aplikasi web desa. Klik kartunya untuk melihat konteks dan hasilnya.</p>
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
                    layoutId={reduced ? undefined : "filter-pill"}
                    className="filter-pill"
                    transition={transition}
                  />
                )}
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.16} className="work">
          <div className="work-list">
            {visible.map((project) => {
              const active = project.id === selected?.id;
              return (
                <div
                  className={`work-row${active ? " is-active" : ""}`}
                  key={project.id}
                >
                  <button
                    type="button"
                    className="work-row__btn"
                    onClick={() => setSelectedId(active ? null : project.id)}
                    aria-pressed={active}
                  >
                    <span className="work-num num">{project.index}</span>
                    <span className="work-main">
                      <span className="work-title">{project.title}</span>
                      <span className="work-sub">{project.summary}</span>
                    </span>
                    <span className="work-side">
                      <span className="work-meta">{project.category}</span>
                      <span className="work-arrow" aria-hidden="true">
                        ↗
                      </span>
                    </span>
                  </button>
                  {project.link ? (
                    <a
                      className="work-link"
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.linkLabel ?? "Lihat proyek"} ↗
                    </a>
                  ) : null}
                  {active && selected ? (
                    <div className="work-panel">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={selected.id}
                          initial={reduced ? false : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                          transition={transition}
                        >
                          <p className="work-panel__label">Detail proyek {selected.index}</p>
                          {selected.metric ? (
                            <p className="work-metric num">{selected.metric}</p>
                          ) : null}
                          {selected.metricNote ? (
                            <p className="work-metric-note">{selected.metricNote}</p>
                          ) : null}
                          <div className="work-body">
                            <p>
                              <strong>Konteks.</strong> {selected.context}
                            </p>
                            <p>
                              <strong>Yang dikerjakan.</strong> {selected.work}
                            </p>
                          </div>
                          <div className="work-tags">
                            {selected.tools.map((tool) => (
                              <span className="tag" key={tool}>
                                {tool}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
