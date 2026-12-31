import { useEffect, useRef, useState } from 'react';

/* Minutes after midnight */
export const DAY_START = 7 * 60;
export const DAY_END = 18 * 60;
const PLAY_FROM = 7 * 60 + 30;
const PLAY_TO = 14 * 60 + 20;
const PLAY_MS = 6500;

/* Plays the working day once, then leaves the time to the visitor. */
export function useWorkday() {
  const [time, setTime] = useState(PLAY_FROM);
  const frame = useRef(0);

  useEffect(() => {
    const skip = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = performance.now() + 500;

    const step = (now: number) => {
      const progress = skip ? 1 : Math.min(1, Math.max(0, now - start) / PLAY_MS);
      const eased = 1 - (1 - progress) ** 2;
      setTime(Math.round(PLAY_FROM + (PLAY_TO - PLAY_FROM) * eased));
      if (progress < 1) frame.current = requestAnimationFrame(step);
    };

    frame.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame.current);
  }, []);

  const changeTime = (value: number) => {
    cancelAnimationFrame(frame.current);
    setTime(value);
  };

  return { time, changeTime };
}
