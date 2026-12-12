import { useState, useEffect } from 'react';

/**
 * useMediaQuery — Subscribes to a CSS media query safely across SSR and hydration.
 * Initializes to `false` on SSR and initial client render to avoid hydration mismatches,
 * then syncs to the live media query match state after mount.
 *
 * @param {string} query - Valid CSS media query string
 * @returns {boolean}
 */
export default function useMediaQuery(query) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }

    const mediaQuery = window.matchMedia(query);
    const updateMatch = () => setMatches(mediaQuery.matches);
    const rafId = window.requestAnimationFrame(updateMatch);

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', updateMatch);
    } else {
      mediaQuery.addListener(updateMatch);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      if (typeof mediaQuery.removeEventListener === 'function') {
        mediaQuery.removeEventListener('change', updateMatch);
      } else {
        mediaQuery.removeListener(updateMatch);
      }
    };
  }, [query]);

  return matches;
}
