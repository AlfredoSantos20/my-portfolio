import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

/**
 * Initializes AOS once. AOS tracks scrolling itself; we only recalculate positions
 * after layout-affecting events (load / resize), never on every scroll event.
 * Pass a stable (module-level or memoized) options object.
 */
export const useAOS = (options = {}) => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false,
      disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      ...options,
    });

    let timer = 0;
    const handleRefresh = () => {
      clearTimeout(timer);
      timer = setTimeout(() => AOS.refresh(), 150);
    };

    window.addEventListener('load', handleRefresh);
    window.addEventListener('resize', handleRefresh);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('load', handleRefresh);
      window.removeEventListener('resize', handleRefresh);
    };
  }, [options]);
};
