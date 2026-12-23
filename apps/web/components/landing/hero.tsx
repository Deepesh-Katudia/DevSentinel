"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useTransform } from "framer-motion";
import { MoveRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import InteractiveHoverButton from "@/components/ui/interactive-hover-button";
import { ReviewPanel } from "@/components/landing/review-panel";
import { RotatingWord } from "@/components/landing/rotating-word";
import { useScrollProgress } from "@/hooks/use-scroll-progress";

// Share of the pinned scroll at which each beat ends.
const INTRO_END = 0.28;
const RISE_END = 0.42;
const SCAN_END = 0.88;

export function Hero() {
  const trackRef = useRef<HTMLElement>(null);
  const progress = useScrollProgress(trackRef, ["start start", "end end"]);

  const introOpacity = useTransform(progress, [0.06, INTRO_END], [1, 0]);
  const introY = useTransform(progress, [0, INTRO_END], [0, -140]);
  const introScale = useTransform(progress, [0, INTRO_END], [1, 0.92]);
  // Faded-out links must not stay clickable or focusable.
  const introVisibility = useTransform(progress, (v) =>
    v >= INTRO_END ? "hidden" : "visible"
  );

  const horizon = useTransform(progress, [0, RISE_END], [36, 150]);
  const horizonClip = useMotionTemplate`circle(${horizon}vmax at 50% calc(100% + 18vmax))`;

  const panelY = useTransform(progress, [0, RISE_END], ["50vh", "0vh"]);
  const panelTilt = useTransform(progress, [0, RISE_END], [28, 0]);
  const panelScale = useTransform(progress, [0, RISE_END], [0.88, 1]);
  const captionOpacity = useTransform(progress, [INTRO_END, RISE_END], [0, 1]);
  const scan = useTransform(progress, [RISE_END, SCAN_END], [0, 1]);

  return (
    <section
      ref={trackRef}
      aria-label="Introduction"
      className="relative h-[320vh] motion-reduce:h-auto"
    >
      <div className="sticky top-[60px] h-[calc(100svh-60px)] overflow-hidden motion-reduce:static motion-reduce:h-auto">
        <motion.div
          aria-hidden
          className="absolute inset-0 bg-[var(--surface)]"
          style={{ clipPath: horizonClip }}
        />

        <motion.div
          className="relative z-10 flex flex-col items-center px-5 pt-[5vh] text-center motion-reduce:!visible motion-reduce:!transform-none motion-reduce:!opacity-100"
          style={{
            opacity: introOpacity,
            y: introY,
            scale: introScale,
            visibility: introVisibility,
          }}
        >
          <Link
            href="/changelog"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-1.5 text-[12px] font-semibold text-[var(--ink-3)] transition-colors hover:border-[var(--ink-4)] hover:text-[var(--ink)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--pos)]" />
            Now in beta — free for small teams
            <MoveRight className="h-3.5 w-3.5" />
          </Link>

          <h1 className="mt-[3vh] font-serif text-[clamp(2.75rem,min(11.5vw,17vh),10.5rem)] font-bold leading-[0.95] tracking-[-0.03em] text-[var(--ink)]">
            <span className="block whitespace-nowrap">Ship something</span>
            <RotatingWord />
          </h1>

          <p className="mt-[2vh] max-w-2xl text-[16px] leading-relaxed text-[var(--ink-3)] md:text-lg">
            DevSentinel reviews every pull request and turns raw Sentry alerts
            into structured incident rooms — so your team catches problems
            before they ship and resolves them faster when they don&apos;t.
          </p>

          <div className="mt-[3vh] flex gap-3">
            <Button size="lg" variant="outline" asChild>
              <Link href="/pricing">See pricing</Link>
            </Button>
            <Link href="/sign-up">
              <InteractiveHoverButton
                text="Start free"
                className="h-10 px-8 text-[15px]"
              />
            </Link>
          </div>
        </motion.div>

        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-4 [perspective:1400px] motion-reduce:static motion-reduce:py-16">
          <motion.div
            className="w-full max-w-5xl"
            style={{ y: panelY, rotateX: panelTilt, scale: panelScale }}
          >
            <motion.h2
              style={{ opacity: captionOpacity }}
              className="mb-5 text-center font-serif text-[clamp(1.75rem,4.2vw,3.5rem)] font-bold leading-tight tracking-tight text-[var(--ink)] md:mb-8"
            >
              Every line, read{" "}
              <span className="text-[var(--graph)]">before the merge.</span>
            </motion.h2>
            <ReviewPanel scan={scan} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
