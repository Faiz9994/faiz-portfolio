"use client";

import type { ReactNode } from "react";
import { motion, useScroll } from "framer-motion";

export const SWISS_EASE = [0.22, 1, 0.36, 1] as const;

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed left-0 right-0 top-0 z-[90] h-1 origin-left bg-accent"
      style={{ scaleX: scrollYProgress }}
      aria-hidden="true"
    />
  );
}

export function EditorialReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: SWISS_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
