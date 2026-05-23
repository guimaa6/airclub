'use client';

import { ReactNode, useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    // Registra o ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Inicializa o Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // ease customizado e fluido
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    // Lenis alimenta o ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    // Integra o RAF do Lenis ao Ticker do GSAP para sincronia perfeita
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    // Evita lags em transições pesadas
    gsap.ticker.lagSmoothing(0);

    return () => {
      // Cleanup
      lenis.destroy();
      gsap.ticker.remove((time) => {
        lenis.raf(time * 1000);
      });
    };
  }, []);

  return <>{children}</>;
}
