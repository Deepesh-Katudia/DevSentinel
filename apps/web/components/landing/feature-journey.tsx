"use client";

import { useRef, type ReactNode } from "react";
import { motion, useTransform } from "framer-motion";
import {
  IncidentVisual,
  ReviewVisual,
  TrendVisual,
} from "@/components/landing/feature-visuals";
import { useScrollProgress } from "@/hooks/use-scroll-progress";

type Feature = { title: string; desc: string; visual: ReactNode };

const FEATURES: Feature[] = [
  {
    title: "AI Code Review",
    desc: "Claude reviews every PR — catching bugs, security issues, and performance problems before they reach production.",
    visual: <ReviewVisual />,
  },
  {
    title: "Incident Intelligence",
    desc: "Sentry alerts become structured incident rooms in seconds. AI triage pinpoints root causes instantly.",
    visual: <IncidentVisual />,
  },
  {
    title: "Team Quality Reports",
    desc: "Track per-engineer code quality trends, identify riskiest files, and celebrate improvements over time.",
    visual: <TrendVisual />,
  },
];

export function FeatureJourney() {
  const listRef = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(listRef, ["start center", "end center"]);

  return (
    <section className="overflow-x-clip px-6 py-24 md:py-36">
      <h2 className="mx-auto mb-16 max-w-6xl font-serif text-[clamp(2.5rem,7vw,6rem)] font-bold leading-none tracking-tight text-[var(--ink)] md:mb-28">
        Two modules.
        <br />
        <span className="text-[var(--graph)]">One mission.</span>
      </h2>

      <div ref={listRef} className="relative mx-auto max-w-6xl">
        <div
          aria-hidden
          className="absolute inset-y-0 left-1/2 hidden w-px bg-[var(--border)] md:block"
        />
        <motion.div
          aria-hidden
          style={{ scaleY: progress }}
          className="absolute inset-y-0 left-1/2 -ml-px hidden w-[3px] origin-top bg-[var(--graph)] md:block"
        />
        <div className="space-y-24 md:space-y-48">
          {FEATURES.map((feature, index) => (
            <FeatureRow
              key={feature.title}
              feature={feature}
              isFlipped={index % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureRow({
  feature,
  isFlipped,
}: {
  feature: Feature;
  isFlipped: boolean;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(rowRef, ["start end", "center center"]);
  const direction = isFlipped ? -1 : 1;
  const visualX = useTransform(progress, [0, 0.85], [direction * 120, 0]);
  const visualRotate = useTransform(progress, [0, 0.85], [direction * 5, 0]);
  const textY = useTransform(progress, [0, 0.85], [70, 0]);
  const opacity = useTransform(progress, [0.1, 0.6], [0, 1]);

  return (
    <div
      ref={rowRef}
      className="relative grid items-center gap-8 md:grid-cols-2 md:gap-28"
    >
      <motion.div
        style={{ y: textY, opacity }}
        className={isFlipped ? "md:order-2" : undefined}
      >
        <h3 className="font-serif text-[clamp(1.875rem,3.6vw,3rem)] font-bold leading-tight text-[var(--ink)]">
          {feature.title}
        </h3>
        <p className="mt-4 max-w-md text-[16px] leading-relaxed text-[var(--ink-3)] md:text-[17px]">
          {feature.desc}
        </p>
      </motion.div>
      <motion.div
        aria-hidden
        style={{ x: visualX, rotate: visualRotate, opacity }}
      >
        {feature.visual}
      </motion.div>
    </div>
  );
}
