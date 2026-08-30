"use client";

import { useEffect, useState } from "react";

export type CountdownParts = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  reached: boolean;
};

function computeParts(target: number): CountdownParts {
  const diff = Math.max(0, target - Date.now());
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);
  const seconds = Math.floor((diff % 60_000) / 1000);
  return { days, hours, minutes, seconds, reached: diff <= 0 };
}

const ZERO: CountdownParts = { days: 0, hours: 0, minutes: 0, seconds: 0, reached: false };

/**
 * Ticks once per second; pauses while the tab is hidden to avoid wasted repaints.
 * Starts from a fixed zero state (not Date.now()) so server and client render
 * identically on hydration — the real value is set client-side in the effect,
 * which resolves before the section is ever scrolled into view.
 */
export function useCountdown(isoDateTime: string): CountdownParts {
  const target = new Date(isoDateTime).getTime();
  const [parts, setParts] = useState<CountdownParts>(ZERO);

  useEffect(() => {
    let id: ReturnType<typeof setInterval> | undefined;

    const tick = () => setParts(computeParts(target));
    const start = () => {
      tick();
      id = setInterval(tick, 1000);
    };
    const stop = () => {
      if (id) clearInterval(id);
    };

    if (document.visibilityState === "visible") start();

    const onVisibility = () => {
      if (document.visibilityState === "visible") start();
      else stop();
    };

    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [target]);

  return parts;
}
