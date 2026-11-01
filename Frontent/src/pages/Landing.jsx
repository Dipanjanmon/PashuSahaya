import React, { useState, useEffect } from 'react';
import LandingMobile from './LandingMobile';
import LandingDesktop from './LandingDesktop';

/**
 * Responsive viewport detector:
 * - Mobile screen (width <= 900px, or mobile phone user agent) => Dedicated Mobile UI/UX (Aniketh's built-in version)
 * - Desktop screen (width > 900px) => Dedicated Desktop UI/UX (workable 12-section master trilingual page)
 */
function detectMobile() {
  if (typeof window === 'undefined') return false;

  const width = window.innerWidth || document.documentElement.clientWidth || 0;
  if (width <= 900) return true;

  const ua = (typeof navigator !== 'undefined' && navigator.userAgent) || '';
  const uaMobile = /Android|iPhone|iPod|Mobile|IEMobile|BlackBerry/i.test(ua);
  if (uaMobile && width <= 900) return true;

  return false;
}

export default function Landing() {
  const [isMobile, setIsMobile] = useState(() => detectMobile());

  useEffect(() => {
    let timer = null;
    const handleResize = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        setIsMobile(detectMobile());
      }, 50);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, []);

  return isMobile ? <LandingMobile /> : <LandingDesktop />;
}
