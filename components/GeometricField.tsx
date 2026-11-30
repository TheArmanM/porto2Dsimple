"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { focusAreas } from "@/data/skills";

const tags: Record<string, string> = {
  web: "web",
  data: "data",
  security: "forensik",
};

export function GeometricField() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const area = focusAreas[active] ?? focusAreas[0];

  return (
    <div className="skill-panel">
      <div className="skill-panel__head">
        <span className="skill-panel__title">jalur kerja</span>
        <span className="label num">{String(focusAreas.length).padStart(2, "0")} bidang</span>
      </div>
      <div className="skill-lanes" role="tablist" aria-label="Bidang kerja">
        {focusAreas.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className="skill-lane"
            role="tab"
            aria-selected={active === index}
            aria-controls="skill-detail"
            onClick={() => setActive(index)}
          >
            {active === index && (
              <motion.span
                className="skill-lane__active"
                layoutId="skill-lane"
                transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 360, damping: 32 }}
              />
            )}
            <span className="skill-lane__index num">{String(index + 1).padStart(2, "0")}</span>
            <span className="skill-lane__title">{item.title}</span>
            <span className="skill-lane__tag">{tags[item.id] ?? item.id}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={area.id}
          id="skill-detail"
          className="skill-detail"
          role="tabpanel"
          initial={reduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
          transition={reduced ? { duration: 0 } : { duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <p>{area.hint}</p>
          <ul>
            {area.tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
