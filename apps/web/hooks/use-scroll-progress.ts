"use client";
import { useSyncExternalStore, type RefObject } from "react";
import {
  useScroll,
  useTransform,
  type MotionValue,
  type UseScrollOptions,
} from "framer-motion";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** Hydration-safe: the server and first client render both assume full motion. */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false
  );
}

/**
 * 0 to 1 progress of an element through the viewport. With reduced motion it
 * stays at 1, so scroll-linked elements rest in their finished state.
 */
export function useScrollProgress(
  target: RefObject<HTMLElement | null>,
  offset: UseScrollOptions["offset"]
): MotionValue<number> {
  const isReduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset });
  return useTransform(scrollYProgress, (value) => (isReduced ? 1 : value));
}
