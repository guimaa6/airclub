'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import styles from './ScrollCamera.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface ScrollCameraProps {
  card1Src: string;
  card2Src: string;
  card3Src: string;
}

export default function ScrollCamera({ card1Src, card2Src, card3Src }: ScrollCameraProps) {
  const containerRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  
  // Um set de imagens suficientemente longo para cobrir telas grandes sem "buracos"
  const baseCards = [card1Src, card2Src, card3Src, card1Src, card2Src, card3Src];

  const { contextSafe } = useGSAP(() => {
    // Animação de fade in do título
    gsap.from(titleRef.current, {
      y: 40,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
      }
    });

    // Animação infinita (seamless loop) do carrossel
    // Movimentando para -50% (exatamente o final do set 1)
    const tl = gsap.timeline({ repeat: -1 });
    tl.to(trackRef.current, {
      xPercent: -50,
      duration: 35, // Velocidade moderada
      ease: 'none',
    });

    // Salvamos a timeline no container para acessar nos eventos de hover
    (containerRef.current as any).carouselTl = tl;

  }, { scope: containerRef });

  const handleMouseEnter = contextSafe((e: React.MouseEvent<HTMLDivElement>) => {
    const tl = (containerRef.current as any).carouselTl;
    if (tl) {
      // Desacelera a rolagem do carrossel no hover
      gsap.to(tl, { timeScale: 0.15, duration: 1, ease: 'power3.out' });
    }
    // Efeito premium de scale na imagem
    gsap.to(e.currentTarget, { scale: 1.05, duration: 0.6, ease: 'power3.out' });
  });

  const handleMouseLeave = contextSafe((e: React.MouseEvent<HTMLDivElement>) => {
    const tl = (containerRef.current as any).carouselTl;
    if (tl) {
      // Retorna a velocidade normal
      gsap.to(tl, { timeScale: 1, duration: 1, ease: 'power3.out' });
    }
    // Retorna o scale
    gsap.to(e.currentTarget, { scale: 1, duration: 0.6, ease: 'power3.out' });
  });

  return (
    <section ref={containerRef} className={styles.scrollCamera}>
      <h2 ref={titleRef} className={styles.title}>
        Uma nova visão.
      </h2>

      <div className={styles.cardsContainer}>
        <div ref={trackRef} className={styles.track}>
          <div className={styles.set}>
            {baseCards.map((src, index) => (
              <div 
                key={`set1-${index}`} 
                className={styles.card}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <img src={src} alt={`Vision ${index}`} className={styles.image} />
              </div>
            ))}
          </div>
          <div className={styles.set}>
            {baseCards.map((src, index) => (
              <div 
                key={`set2-${index}`} 
                className={styles.card}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <img src={src} alt={`Vision ${index}`} className={styles.image} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
