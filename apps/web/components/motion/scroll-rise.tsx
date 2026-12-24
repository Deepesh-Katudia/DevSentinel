"use client";

import { useRef, type ReactNode } from "react";
import { motion, useTransform } from "framer-motion";
import { useScrollProgress } from "@/hooks/use-scroll-progress";

interface ScrollRiseProps {
  children: ReactNode;
  className?: string;
  /** Horizontal distance in px the content travels in from. */
  fromX?: number;
}

/**
 * Ties a section to the scrollbar: it tilts upright and settles as it rises
 * through the bottom quarter of the viewport. Only use it on pages with
 * content below, since a section that cannot scroll that far stays tilted.
 */
export function ScrollRise({ children, className, fromX = 0 }: ScrollRiseProps) {
  // Measured on the outer box, which never moves.
  const boxRef = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(boxRef, ["start end", "start 0.75"]);

  const x = useTransform(progress, [0, 1], [fromX, 0]);
  const y = useTransform(progress, [0, 1], [80, 0]);
  const scale = useTransform(progress, [0, 1], [0.94, 1]);
  const rotateX = useTransform(progress, [0, 1], [14, 0]);
  const opacity = useTransform(progress, [0, 0.7], [0, 1]);

  return (
    <div ref={boxRef} className={className}>
      <motion.div
        className="h-full origin-top"
        style={{ x, y, scale, rotateX, opacity, transformPerspective: 1200 }}
      >
        {children}
      </motion.div>
    </div>
  );
}
