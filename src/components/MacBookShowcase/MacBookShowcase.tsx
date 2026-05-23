'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import styles from './MacBookShowcase.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function MacBookShowcase() {
  const containerRef = useRef<HTMLElement>(null);
  const laptopRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    // Inicia pequeno e mais para baixo
    gsap.set(laptopRef.current, { scale: 0.4, y: '30vh' });
    gsap.set(textRef.current, { opacity: 0, y: 50, scale: 0.95 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: '+=250%',
        pin: true,
        scrub: 1.2,
      }
    });

    // O texto surge com imponência
    tl.to(textRef.current, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.25,
      ease: 'power3.out'
    }, 0);

    // O laptop cresce de forma brutal para preencher a tela inteira com a imagem
    tl.to(laptopRef.current, {
      scale: 3.5,
      y: '5vh',
      duration: 1,
      ease: 'power2.inOut'
    }, 0);

    // O texto some (efeito parallax) quando o laptop fica gigante
    tl.to(textRef.current, {
      opacity: 0,
      y: -100,
      scale: 1.1,
      duration: 0.3,
      ease: 'power3.in'
    }, 0.5);

  }, { scope: containerRef });

  return (
    <section ref={containerRef} className={styles.section}>
      <h2 ref={textRef} className={styles.headline}>
        MacBook Pro.<br/>
        <span className={styles.gradientText}>Mente brilhante.</span>
      </h2>
      
      <div ref={laptopRef} className={styles.laptopContainer}>
        <div className={styles.screenBezel}>
          <img 
            src="https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=2560&auto=format&fit=crop" 
            alt="MacBook Pro Screen" 
            className={styles.screenImage} 
          />
        </div>
        <div className={styles.laptopBase}>
          <div className={styles.trackpadArea}></div>
        </div>
      </div>
    </section>
  );
}
