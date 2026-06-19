"use client";

import { useEffect, useState } from "react";

export type Countdown = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  /** Milliseconds remaining until the drop. <= 0 once it is live. */
  total: number;
};

function compute(target: number): Countdown {
  const total = Math.max(0, target - Date.now());
  const days = Math.floor(total / (1000 * 60 * 60 * 24));
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((total / (1000 * 60)) % 60);
  const seconds = Math.floor((total / 1000) % 60);
  return { days, hours, minutes, seconds, total };
}

/**
 * Ticks once per second toward `dropAt`. Returns zeroed fields once the
 * target has passed. SSR-safe: starts from a stable value and syncs on mount.
 */
export function useCountdown(dropAt: string | number | Date): Countdown {
  const target = new Date(dropAt).getTime();
  const [time, setTime] = useState<Countdown>(() => compute(target));

  useEffect(() => {
    // Sync immediately on mount (handles SSR/client time skew), then every second.
    setTime(compute(target));
    const id = setInterval(() => setTime(compute(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  return time;
}
