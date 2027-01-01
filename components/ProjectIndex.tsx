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
                    className="filter-active"
                    layoutId="project-filter"
                    transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 34 }}
                  />
                )}
                <span>{item.label}</span>
              </button>
            ))}
          </div>
