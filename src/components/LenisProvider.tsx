'use client';

import React, { useEffect, useState } from 'react';
import { ReactLenis } from 'lenis/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}
/**
 * Global Lenis smooth-scroll provider.
 *
 * Uses the official `lenis/react` ReactLenis component with `root` mode so
 * that a single Lenis instance is shared across the entire app via React
 * context (accessible via `useLenis()` in any child component).
 *
 * Key fixes vs the previous manual implementation:
 * - `autoRaf: true`  — Lenis manages its own RAF ticker internally, eliminating
 *   the manual requestAnimationFrame loop whose ID was never stored and could
 *   not be cancelled, causing memory leaks and duplicate loops in React
 *   StrictMode / HMR hot-reloads.
 * - `syncTouch: true` — enables native-feel touch/trackpad momentum while
 *   still allowing Lenis to sync scroll position, fixing the wheel vs
 *   touchpad discrepancy on desktop and poor feel on mobile.
 * - Cleanup is handled internally by ReactLenis on unmount (no manual destroy).
 * - StrictMode double-invocation is handled correctly by ReactLenis.
 */
export default function LenisProvider({ children }: { children: React.ReactNode }) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    // Refresh ScrollTrigger after component mounts (Lenis will initialize)
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, []);

  if (!isMounted) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        // syncTouch: true enables proper touchpad/mobile scroll feel.
        // It mimics native touch momentum while keeping Lenis in control
        // of the scroll position for synchronized animations.
        syncTouch: true,
        // autoRaf: true lets Lenis run its own internal requestAnimationFrame
        // loop. The previous manual raf() function did not store the RAF ID,
        // making it impossible to cancel — causing duplicate loops and
        // frame-drops on HMR / React StrictMode re-mounts.
        autoRaf: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}
