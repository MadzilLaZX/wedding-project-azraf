"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

/**
 * Hydration-safe replacement for framer-motion's useReducedMotion.
 *
 * framer's hook reads matchMedia during the first client render, so for
 * reduced-motion visitors the client's initial styles differ from the server
 * HTML and React throws a hydration mismatch. With useSyncExternalStore,
 * hydration uses the server snapshot (false) and React re-renders with the real
 * preference straight after, before anything has animated.
 */
export function useReducedMotionSafe(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false
  );
}
