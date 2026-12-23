"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

const DRAW = {
  initial: { pathLength: 0 },
  whileInView: { pathLength: 1 },
  viewport: { once: true, amount: 0.6 },
  transition: { duration: 1.6, ease: [0.16, 1, 0.3, 1] as const },
};

function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[#f2ece5] p-6 shadow-[0_30px_60px_-30px_rgba(28,25,23,0.35)] md:p-8">
      {children}
    </div>
  );
}

const CHECKS = [
  { name: "Bugs", result: "1 found", tone: "text-[var(--neg)]" },
  { name: "Security", result: "Clear", tone: "text-[var(--pos)]" },
  { name: "Performance", result: "Clear", tone: "text-[var(--pos)]" },
];

export function ReviewVisual() {
  return (
    <Frame>
      <div className="flex items-center gap-6 md:gap-8">
        <div className="relative h-32 w-32 shrink-0 md:h-40 md:w-40">
          <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
            <circle cx="50" cy="50" r="44" fill="none" stroke="var(--card)" strokeWidth="7" />
            <motion.path
              d="M94 50 A44 44 0 1 1 63.6 8.15"
              fill="none"
              stroke="var(--graph)"
              strokeWidth="7"
              strokeLinecap="round"
              {...DRAW}
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center font-serif text-[40px] font-bold text-[var(--ink)] lining-nums md:text-[52px]">
            80
          </span>
        </div>
        <ul className="flex-1 divide-y divide-[var(--border)] text-[14px]">
          {CHECKS.map((check) => (
            <li key={check.name} className="flex justify-between gap-3 py-2.5">
              <span className="text-[var(--ink-2)]">{check.name}</span>
              <span className={`font-semibold ${check.tone}`}>{check.result}</span>
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  );
}

export function IncidentVisual() {
  return (
    <Frame>
      <div className="flex items-center justify-between text-[13px]">
        <span className="rounded-md bg-[var(--neg)] px-2.5 py-1 font-bold text-[var(--bg)]">
          P1
        </span>
        <span className="text-[var(--ink-3)]">Opened from Sentry</span>
      </div>
      <p className="mt-5 font-serif text-[22px] font-bold leading-snug text-[var(--ink)] md:text-[26px]">
        TypeError in checkout session
      </p>
      <div className="mt-5 border-t border-[var(--border)] pt-4 text-[14px] leading-relaxed">
        <p className="font-semibold text-[var(--ink)]">Root cause</p>
        <p className="text-[var(--ink-2)]">
          The cart is read before the session finishes loading.
        </p>
      </div>
      <p className="mt-4 inline-block rounded-md bg-[var(--card)] px-2.5 py-1 text-[13px] text-[var(--ink-2)]">
        checkout/session.ts
      </p>
    </Frame>
  );
}

export function TrendVisual() {
  return (
    <Frame>
      <p className="text-[14px] font-semibold text-[var(--ink)]">
        Team review score
      </p>
      <svg viewBox="0 0 400 180" className="mt-4 w-full">
        {[30, 80, 130].map((y) => (
          <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="var(--border)" />
        ))}
        <motion.path
          d="M4 142 C50 136 62 112 104 118 S168 134 204 92 S272 82 306 56 S364 40 392 26"
          fill="none"
          stroke="var(--graph)"
          strokeWidth="4"
          strokeLinecap="round"
          {...DRAW}
        />
      </svg>
      <div className="flex justify-between text-[13px] text-[var(--ink-3)]">
        <span>Week 1</span>
        <span>Week 8</span>
      </div>
    </Frame>
  );
}
