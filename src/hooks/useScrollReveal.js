import { useState, useEffect, useRef } from 'react';

/**
 * useScrollReveal — Triggers smooth fade reveal when below-the-fold elements scroll into view.
 * Starts visible (true) during SSR and initial client hydration to avoid mismatches and
 * above-the-fold flashes, then enables scroll-reveal after mount for below-the-fold elements.
 *
 * @param {Object} [options]
 * @param {number} [options.threshold=0.15] - Percentage of the target's visibility needed to trigger
 * @param {string} [options.rootMargin='0px 0px -40px 0px'] - Margin around the root bounding box
 * @returns {[React.RefObject, boolean]} [containerRef, isVisible]
 */
export default function useScrollReveal(options = {}) {
  const { threshold = 0.15, rootMargin = '0px 0px -40px 0px' } = options;

  const [isVisible, setIsVisible] = useState(true);
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      return;
    }

    let observer = null;
    const rafId = window.requestAnimationFrame(() => {
      const viewportHeight =
        window.innerHeight || document.documentElement.clientHeight;
      const rect = el.getBoundingClientRect();

      // Keep above-the-fold / already-scrolled elements visible; animate only below-the-fold
      if (rect.top < viewportHeight) {
        return;
      }

      setIsVisible(false);

      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer?.disconnect();
          }
        },
        { threshold, rootMargin }
      );

      observer.observe(el);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [threshold, rootMargin]);

  return [containerRef, isVisible];
}
