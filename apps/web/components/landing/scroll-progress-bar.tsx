"use client";

import { motion, useScroll } from "framer-motion";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden
      style={{ scaleX: scrollYProgress }}
      className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-[var(--graph)]"
    />
  );
}
