"use client";

import { useEffect, useRef, useState } from "react";

export function useDrawAnimation() {
  const [animating, setAnimating] = useState(false);
  const [duration, setDuration] = useState(3200);
  const animationTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (animationTimer.current) clearTimeout(animationTimer.current);
  }, []);

  function startAnimation(onComplete: () => void): void {
    const nextDuration = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 1
      : 3200;
    setDuration(nextDuration);
    setAnimating(true);
    animationTimer.current = setTimeout(() => {
      setAnimating(false);
      onComplete();
      animationTimer.current = null;
    }, nextDuration);
  }

  return { animating, duration, startAnimation };
}
