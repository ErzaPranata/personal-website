"use client";
import { ReactLenis, useLenis } from '@studio-freight/react-lenis';
import { useReducedMotion } from 'framer-motion';
import { useEffect } from 'react';

// Link "#section" digulir lewat Lenis; lompatan bawaan browser tetap dipakai saat reduced motion
function AnchorScroll() {
  const lenis = useLenis();
  useEffect(() => {
    if (!lenis) return;
    const onClick = (e: MouseEvent) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
      const hash = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]')?.hash;
      const target = hash && document.getElementById(hash.slice(1));
      if (!target) return;
      e.preventDefault();
      history.pushState(null, '', hash);
      lenis.scrollTo(hash === '#about' ? 0 : target, { offset: hash === '#about' ? 0 : -100, duration: 1.2 });
      // Fokus ikut pindah agar Tab berikutnya mulai dari section tujuan
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [lenis]);
  return null;
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion() ?? false;
  return (
    <ReactLenis root options={{lerp: 0.1, smoothWheel: !reduceMotion, wheelMultiplier: 1}}>
      <>
        {!reduceMotion && <AnchorScroll />}
        {children}
      </>
    </ReactLenis>
  );
}
