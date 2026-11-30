"use client";

import { motion, useReducedMotion } from "framer-motion";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

const ease: [number, number, number, number] = [0.2, 0.8, 0.2, 1];

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const reduced = useReducedMotion();

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      data-enter
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay, ease }}
      viewport={{ once: true, amount: 0.15 }}
    >
      {children}
    </motion.div>
  );
}
