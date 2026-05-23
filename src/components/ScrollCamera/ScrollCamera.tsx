'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import styles from './ScrollCamera.module.css';

// Registro de plugins para garantir que rodem no client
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
  const titleRef = useRef<HTMLHeadingElement>(null);
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const card3Ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Definindo estados iniciais com gsap.set
    gsap.set(card1Ref.current, { x: '-120%', opacity: 0 });
    gsap.set(card2Ref.current, { y: 80, opacity: 0 });
    gsap.set(card3Ref.current, { x: '120%', opacity: 0 });
    gsap.set(titleRef.current, { y: 0 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: '+=200%',
        pin: true,
        scrub: 1.2,
      }
    });

    // 1. Mudança de background gradual ao longo de toda a timeline (duration: 1 representa 100% do scroll)
    tl.to(containerRef.current, {
      backgroundColor: '#0a0a0a',
      duration: 1,
      ease: 'none',
    }, 0);

    // 2. Parallax reverso do título: sobe 40px ao rolar para baixo, simulando proximidade
    tl.to(titleRef.current, {
      y: -40,
      duration: 1,
      ease: 'none',
    }, 0);

    // 3. Card 1 entra da esquerda aos 20% do scrub
    tl.to(card1Ref.current, {
      x: '0%',
      opacity: 1,
      duration: 0.25,
      ease: 'power3.out'
    }, 0.2);

    // 4. Card 2 entra de baixo aos 45% do scrub
    tl.to(card2Ref.current, {
      y: 0,
      opacity: 1,
      duration: 0.25,
      ease: 'power3.out'
    }, 0.45);

    // 5. Card 3 entra da direita aos 70% do scrub
    tl.to(card3Ref.current, {
      x: '0%',
      opacity: 1,
      duration: 0.25,
      ease: 'power3.out'
    }, 0.7);

  }, { scope: containerRef });

  return (
    <section ref={containerRef} className={styles.scrollCamera}>
      <h2 ref={titleRef} className={styles.title}>
        Uma nova visão.
      </h2>

      <div className={styles.cardsWrapper}>
        <div ref={card1Ref} className={styles.card}>
          <img src={card1Src} alt="Vision 1" className={styles.image} />
        </div>
        
        <div ref={card2Ref} className={styles.card}>
          <img src={card2Src} alt="Vision 2" className={styles.image} />
        </div>
        
        <div ref={card3Ref} className={styles.card}>
          <img src={card3Src} alt="Vision 3" className={styles.image} />
        </div>
      </div>
    </section>
  );
}
