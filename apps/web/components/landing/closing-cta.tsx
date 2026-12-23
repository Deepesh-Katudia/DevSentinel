"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useTransform, type MotionValue } from "framer-motion";
import InteractiveHoverButton from "@/components/ui/interactive-hover-button";
import { useScrollProgress } from "@/hooks/use-scroll-progress";

const WORDS = "Ready to ship with confidence?".split(" ");
const DIM_OPACITY = 0.15;

export function ClosingCta() {
  const sectionRef = useRef<HTMLElement>(null);
  const progress = useScrollProgress(sectionRef, ["start 0.8", "center center"]);
  const horizonY = useTransform(progress, [0, 1], ["70%", "0%"]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden px-6 pb-56 pt-24 text-center md:pb-80 md:pt-36"
    >
      <h2 className="mx-auto max-w-5xl font-serif text-[clamp(2.75rem,8.5vw,7.5rem)] font-bold leading-[0.98] tracking-[-0.03em] text-[var(--ink)]">
        {WORDS.map((word, index) => (
          <Word key={word} word={word} index={index} progress={progress} />
        ))}
      </h2>
      <p className="mx-auto mt-8 max-w-xl text-[17px] leading-relaxed text-[var(--ink-3)]">
        Connect your GitHub repos in under 2 minutes. No enterprise contract
        required.
      </p>
      <div className="relative z-10 mt-8 flex justify-center">
        <Link href="/sign-up">
          <InteractiveHoverButton
            text="Get started free"
            className="h-12 rounded-lg px-8 text-[15px]"
          />
        </Link>
      </div>

      {/* The hero's horizon returns at dusk and runs into the footer. */}
      <motion.div
        aria-hidden
        style={{ y: horizonY }}
        className="absolute inset-x-0 bottom-0 h-36 md:h-52"
      >
        <div className="absolute left-1/2 top-0 aspect-square w-[max(160vw,900px)] -translate-x-1/2 rounded-full bg-[var(--ink)]" />
      </motion.div>
    </section>
  );
}

function Word({
  word,
  index,
  progress,
}: {
  word: string;
  index: number;
  progress: MotionValue<number>;
}) {
  const start = index / WORDS.length;
  const opacity = useTransform(
    progress,
    [start * 0.8, (start + 1 / WORDS.length) * 0.8],
    [DIM_OPACITY, 1]
  );
  return <motion.span style={{ opacity }}>{word} </motion.span>;
}
