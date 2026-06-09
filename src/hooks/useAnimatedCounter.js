import { useState, useEffect, useRef } from 'react';

/**
 * Hook that animates a number from 0 to the target value.
 * Uses requestAnimationFrame for smooth 60fps animation.
 */
export function useAnimatedCounter(targetValue, duration = 1500, startOnMount = true) {
  const [current, setCurrent] = useState(0);
  const animationRef = useRef(null);
  const startTimeRef = useRef(null);

  useEffect(() => {
    if (!startOnMount) return;

    const target = Number(targetValue) || 0;
    if (target === 0) {
      setCurrent(0);
      return;
    }

    // Easing function — ease-out cubic
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

    const animate = (timestamp) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutCubic(progress);

      setCurrent(Math.floor(easedProgress * target));

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        setCurrent(target);
      }
    };

    startTimeRef.current = null;
    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [targetValue, duration, startOnMount]);

  return current;
}

export default useAnimatedCounter;
