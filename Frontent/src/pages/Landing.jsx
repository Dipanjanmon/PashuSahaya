import React, { useState, useEffect } from 'react';
import LandingMobile from './LandingMobile';
import LandingDesktop from './LandingDesktop';

/**
 * Responsive viewport detector:
 * - Mobile / Tablet devices (<= 900px, or coarse touch <= 1024px) => Mobile Landing Page (Built-in Aniketh UI/UX)
 * - Big screen laptops & desktops (> 900px) => Desktop Landing Page (Workable 12-section trilingual master UI/UX)
 */
function detectMobile() {
  if (typeof window === 'undefined') return false;

  const width = window.innerWidth || document.documentElement.clientWidth || 0;
  if (width <= 900) return true;

  const ua = (typeof navigator !== 'undefined' && navigator.userAgent) || '';
  const uaMobile = /Android|iPhone|iPad|iPod|Mobile|Tablet|Silk|Kindle|Opera Mini|IEMobile|Windows Phone|webOS|BlackBerry/i.test(ua);
  const touchPoints = (typeof navigator !== 'undefined' && navigator.maxTouchPoints) || 0;
  const iPadOnMac = /Macintosh/i.test(ua) && touchPoints > 1;

  let coarse = false;
  try {
    coarse = window.matchMedia('(pointer: coarse)').matches;
  } catch (e) {
    /* ignore */
  }

  // Touch devices that are not wide desktop monitors
  if ((uaMobile || iPadOnMac || coarse) && width <= 1024) return true;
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
