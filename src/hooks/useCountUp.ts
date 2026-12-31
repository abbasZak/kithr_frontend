import { useEffect, useRef, useState } from 'react';

/* Counts from the last value shown to the new one. */
export function useCountUp(target: number, duration = 800) {
  const [value, setValue] = useState(0);
  const shown = useRef(0);

  useEffect(() => {
    const from = shown.current;
    const start = performance.now();
    const skip = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;

    const step = (now: number) => {
      const progress = skip ? 1 : Math.min(1, Math.max(0, now - start) / duration);
      shown.current = Math.round(from + (target - from) * (1 - (1 - progress) ** 3));
      setValue(shown.current);
      if (progress < 1) frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);

  return value;
}
