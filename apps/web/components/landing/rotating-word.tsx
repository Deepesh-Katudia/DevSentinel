"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/use-scroll-progress";

const WORDS = ["secure", "faster", "cleaner", "smarter", "reliable"];
const WORD_DURATION_MS = 2200;

function offsetFor(index: number, active: number): string {
  if (index === active) return "0%";
  return index < active ? "-110%" : "110%";
}

export function RotatingWord() {
  const [active, setActive] = useState(0);
  const isReduced = usePrefersReducedMotion();

  useEffect(() => {
    if (isReduced) return;
    const id = setInterval(
      () => setActive((prev) => (prev + 1) % WORDS.length),
      WORD_DURATION_MS
    );
    return () => clearInterval(id);
  }, [isReduced]);

  return (
    <span className="relative block overflow-hidden pb-[0.18em] text-[var(--graph)]">
      <span className="sr-only">{WORDS[0]}</span>
      <span aria-hidden className="invisible">
        {WORDS[0]}
      </span>
      {WORDS.map((word, index) => (
        <motion.span
          key={word}
          aria-hidden
          className="absolute inset-x-0 top-0"
          initial={false}
          animate={{
            y: offsetFor(index, active),
            opacity: index === active ? 1 : 0,
          }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}
