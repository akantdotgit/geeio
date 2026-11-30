import { useState, useEffect, useRef } from 'react';

/**
 * useScrollReveal — Triggers smooth fade reveal when element is scrolled into view.
 * Encapsulates the IntersectionObserver setup with safe fallback and automatic disconnect.
 *
 * @param {Object} [options]
 * @param {number} [options.threshold=0.15] - Percentage of the target's visibility needed to trigger
 * @param {string} [options.rootMargin='0px 0px -40px 0px'] - Margin around the root bounding box
 * @returns {[React.RefObject, boolean]} [containerRef, isVisible]
 */
export default function useScrollReveal(options = {}) {
  const { threshold = 0.15, rootMargin = '0px 0px -40px 0px' } = options;

  const [isVisible, setIsVisible] = useState(
    () => typeof IntersectionObserver === 'undefined'
  );
  const containerRef = useRef(null);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );

    const el = containerRef.current;
    if (el) {
      observer.observe(el);
    }

    return () => {
      if (el) {
        observer.unobserve(el);
      }
    };
  }, [threshold, rootMargin]);

  return [containerRef, isVisible];
}
