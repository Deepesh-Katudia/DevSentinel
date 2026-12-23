"use client";

import { AnimatedCounter } from "@/components/ui/animated-counter";
import { useInView } from "@/hooks/use-in-view";
import { usePrefersReducedMotion } from "@/hooks/use-scroll-progress";

type Stat = { value: string; count?: number; suffix?: string; label: string };

const STATS: Stat[] = [
  { value: "142+", count: 142, suffix: "+", label: "PRs reviewed daily" },
  { value: "3×", count: 3, suffix: "×", label: "faster incident resolution" },
  { value: "99.9%", label: "uptime SLA" },
];

export function StatsBand() {
  const { ref, inView } = useInView(0.4);
  const isReduced = usePrefersReducedMotion();

  return (
    <section className="border-b border-[var(--border)] bg-[var(--surface)] py-16 md:py-24">
      <div
        ref={ref}
        className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-8 sm:grid-cols-3"
      >
        {STATS.map((stat) => (
          <div key={stat.label}>
            <p className="font-serif text-[clamp(3.5rem,8vw,6.5rem)] font-bold leading-none tracking-tight text-[var(--ink)] lining-nums">
              {stat.count !== undefined && inView && !isReduced ? (
                <AnimatedCounter value={stat.count} suffix={stat.suffix} />
              ) : (
                stat.value
              )}
            </p>
            <p className="mt-3 text-[14px] text-[var(--ink-3)]">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
