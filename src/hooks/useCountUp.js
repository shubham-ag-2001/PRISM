import { useState, useEffect, useRef } from 'react';

/**
 * Custom hook that animates a number from 0 to the target value
 * when the element enters the viewport.
 *
 * @param {number} targetValue - The final number to animate to
 * @param {number} duration - Animation duration in ms
 * @param {string} suffix - Optional suffix (e.g., '%', '+', 'M')
 * @returns {{ ref: React.RefObject, displayValue: string }}
 */
export function useCountUp(targetValue, duration = 2000, suffix = '') {
  const [displayValue, setDisplayValue] = useState('0');
  const elementRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let startTime = null;
          const startValue = 0;

          const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(startValue + (targetValue - startValue) * eased);

            // Format with commas for large numbers
            setDisplayValue(current.toLocaleString() + suffix);

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setDisplayValue(targetValue.toLocaleString() + suffix);
            }
          };

          requestAnimationFrame(animate);
          observer.unobserve(element);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [targetValue, duration, suffix]);

  return { ref: elementRef, displayValue };
}
