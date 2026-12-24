"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/use-scroll-progress";
import { cn } from "@/lib/utils";

type HeroSize = "full" | "compact";

interface HorizonHeroProps {
  /** Each line rises into place in turn. */
  lines: string[];
  subtitle: ReactNode;
  eyebrow?: ReactNode;
  actions?: ReactNode;
  size?: HeroSize;
}

// Radius growth and centre depth of the horizon circle, in vmax.
const HORIZON: Record<HeroSize, { radius: [number, number]; depth: number }> = {
  full: { radius: [36, 110], depth: 18 },
  compact: { radius: [60, 120], depth: 51 },
};

const LINE_STAGGER_S = 0.12;

/** Full-bleed page opener that carries the landing page's horizon into the app. */
export function HorizonHero({
  lines,
  subtitle,
  eyebrow,
  actions,
  size = "compact",
}: HorizonHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isReduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 60px", "end 60px"],
  });
  // Rests at the opening state, not the end, when motion is reduced.
  const progress = useTransform(scrollYProgress, (value) => (isReduced ? 0 : value));

  const { radius, depth } = HORIZON[size];
  const horizon = useTransform(progress, [0, 0.8], radius);
  const clipPath = useMotionTemplate`circle(${horizon}vmax at 50% calc(100% + ${depth}vmax))`;
  const y = useTransform(progress, [0, 1], [0, 90]);
  const scale = useTransform(progress, [0, 1], [1, 0.93]);
  const opacity = useTransform(progress, [0.35, 0.95], [1, 0]);

  const isFull = size === "full";

  return (
    <section
      ref={sectionRef}
      className={cn(
        "relative -mt-8 mx-[calc(50%-50vw)] overflow-hidden",
        isFull ? "min-h-[min(68svh,640px)] pb-28 pt-16 text-center" : "mb-8 pb-14 pt-12"
      )}
    >
      <motion.div aria-hidden className="absolute inset-0 bg-[var(--surface)]" style={{ clipPath }} />
      <motion.div
        className={cn(
          "relative mx-auto flex max-w-6xl px-8",
          isFull ? "flex-col items-center gap-7" : "flex-wrap items-end justify-between gap-6"
        )}
        style={{ y, scale, opacity }}
      >
        <div className="min-w-0 max-w-full">
          {eyebrow}
          <h1
            className={cn(
              "font-serif font-bold tracking-[-0.03em] text-[var(--ink)] [overflow-wrap:anywhere]",
              isFull
                ? "text-[clamp(2.5rem,7.5vw,6.5rem)] leading-[1]"
                : "text-[clamp(2.25rem,5.5vw,4.5rem)] leading-[1.02]"
            )}
          >
            {lines.map((line, index) => (
              // The padding keeps descenders inside the mask.
              <span key={index} className="-mb-[0.16em] block overflow-hidden pb-[0.16em]">
                <motion.span
                  className={cn("block", index > 0 && "text-[var(--graph)]")}
                  initial={{ y: "115%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, delay: index * LINE_STAGGER_S, ease: [0.16, 1, 0.3, 1] }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <div
            className={cn(
              "animate-fade-up-2 mt-4 text-[15px] leading-relaxed text-[var(--ink-3)] motion-reduce:animate-none motion-reduce:opacity-100",
              isFull && "mx-auto max-w-xl md:text-[17px]"
            )}
          >
            {subtitle}
          </div>
        </div>
        {actions && (
          <div className="animate-fade-up-3 flex flex-wrap items-center justify-center gap-3 motion-reduce:animate-none motion-reduce:opacity-100">
            {actions}
          </div>
        )}
      </motion.div>
    </section>
  );
}
