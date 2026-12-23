import { useEffect, useState } from 'react';

const QUERIES = {
  reduce: '(prefers-reduced-motion: reduce)',
  portrait: '(max-aspect-ratio: 4/5)',
};

const detect = () => {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return { mode: 'static', tier: 'mobile' };
  }

  const match = (q) => window.matchMedia(q).matches;
  const nav = window.navigator;
  const saveData = Boolean(nav.connection?.saveData);
  const lowPower =
    (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2) ||
    (typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 2);

  const isStatic = match(QUERIES.reduce) || lowPower || saveData;

  return {
    // 'cinematic' = pinned, scroll-scrubbed image sequence; 'static' = poster + normal sections
    mode: isStatic ? 'static' : 'cinematic',
    // which image-sequence resolution to load
    tier: match(QUERIES.portrait) ? 'mobile' : 'desktop',
  };
};

/**
 * Decides how much of the cinematic experience a device should get, and re-evaluates
 * only when a relevant media query flips (not on every resize).
 */
export function useCinematicMode() {
  const [state, setState] = useState(detect);

  useEffect(() => {
    const lists = Object.values(QUERIES).map((q) => window.matchMedia(q));
    const update = () =>
      setState((prev) => {
        const next = detect();
        return prev.mode === next.mode && prev.tier === next.tier ? prev : next;
      });

    lists.forEach((list) => list.addEventListener('change', update));
    return () => lists.forEach((list) => list.removeEventListener('change', update));
  }, []);

  return state;
}
