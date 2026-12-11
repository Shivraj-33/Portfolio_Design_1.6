import { useEffect, useState } from 'react';

/**
 * Returns true on mobile/tablet viewports (< 1024px) so expensive scroll-linked
 * parallax can be gracefully disabled on touch and low-powered devices.
 */
export function useIsMobileViewport(breakpoint = 1024): boolean {
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < breakpoint;
  });

  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [breakpoint]);

  return isMobile;
}
