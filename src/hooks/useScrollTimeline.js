import { useState, useEffect, useRef } from 'react';

/**
 * useScrollTimeline
 *
 * Custom hook calculating normalized scroll progress (0 to 1) of a container
 * through the viewport, typically used for animated timeline progress bars
 * and scroll-synchronized step nodes.
 *
 * @param {Object} [options]
 * @param {number} [options.startOffset=0.75] - Viewport height multiplier where progress starts
 * @param {number} [options.endOffset=0.25]   - Viewport height multiplier where progress finishes
 * @returns {[React.RefObject, number, { isStepActive: (step: number) => boolean, lineProgressPercent: number, getSegmentFill: (index: number) => number }]}
 */
export default function useScrollTimeline({
  startOffset = 0.75,
  endOffset = 0.25,
} = {}) {
  const containerRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function updateTimeline() {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight =
        window.innerHeight || document.documentElement.clientHeight;

      const startPoint = windowHeight * startOffset;
      const endPoint = windowHeight * endOffset;

      const scrollDistance = startPoint - rect.top;
      const totalDistance = rect.height + (startPoint - endPoint);

      let p = scrollDistance / totalDistance;
      p = Math.max(0, Math.min(1, p));
      setProgress(p);
    }

    window.addEventListener('scroll', updateTimeline, { passive: true });
    window.addEventListener('resize', updateTimeline, { passive: true });
    updateTimeline();

    return () => {
      window.removeEventListener('scroll', updateTimeline);
      window.removeEventListener('resize', updateTimeline);
    };
  }, [startOffset, endOffset]);

  const isStepActive = (stepNumber) => {
    if (stepNumber === 1) return true;
    if (stepNumber === 2) return progress >= 0.45;
    if (stepNumber === 3) return progress >= 0.75;
    return true;
  };

  // Map progress (0 to 1) into line fill percentage (0% to 100%)
  const lineProgressPercent = Math.max(
    0,
    Math.min(100, ((progress - 0.15) / 0.7) * 100)
  );

  const getSegmentFill = (index) => {
    if (index === 0) {
      return Math.min(100, Math.max(0, (lineProgressPercent / 50) * 100));
    }
    if (index === 1) {
      return Math.min(100, Math.max(0, ((lineProgressPercent - 50) / 50) * 100));
    }
    return 0;
  };

  return [containerRef, progress, { isStepActive, lineProgressPercent, getSegmentFill }];
}
