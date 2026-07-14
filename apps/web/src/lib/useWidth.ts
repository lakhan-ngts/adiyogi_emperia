import { useState, useEffect } from 'react';

/** Window width + the responsive breakpoints from README §3. */
export function useWidth() {
  const [w, setW] = useState(typeof window !== 'undefined' ? window.innerWidth : 1280);
  useEffect(() => {
    const onResize = () => setW(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return {
    w,
    isMobile: w < 820, // bottom tab bar shows, header collapses
    isDesktop: w >= 820,
    navWide: w >= 1100, // full inline top nav
  };
}
