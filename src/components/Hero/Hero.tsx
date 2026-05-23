'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import styles from './Hero.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subHeadlineRef = useRef<HTMLParagraphElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const scrollLineRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);

  const headlineText = "Poder absoluto nas suas mãos.";
  const subHeadlineText = "A experiência mais avançada em hardware. Desenhada para desafiar o impossível.";

  const headlineWords = headlineText.split(' ').map((word, i, arr) => (
    <React.Fragment key={i}>
      <span className={styles.wordWrapper}>
        <span className={styles.word}>{word}</span>
      </span>
      {i < arr.length - 1 && ' '}
    </React.Fragment>
  ));

  useGSAP(() => {
    // Inicialização da animação 3D do iPhone
    gsap.set(phoneRef.current, { scale: 0.6, y: 150, rotateX: 25, rotateY: -10, opacity: 0 });
    
    const words = gsap.utils.toArray(`.${styles.word}`, containerRef.current);
    gsap.set(words, { clipPath: 'inset(100% 0 0 0)', y: 40 });
    
    gsap.set([subHeadlineRef.current, ctaRef.current, scrollIndicatorRef.current], { opacity: 0, y: 20 });

    const tl = gsap.timeline({ delay: 0.3 });

    // 1. iPhone "voa" para o centro (espetáculo principal)
    tl.to(phoneRef.current, {
      scale: 1,
      y: 0,
      rotateX: 0,
      rotateY: 0,
      opacity: 1,
      duration: 1.5,
      ease: 'power3.out'
    }, 0);

    // 2. Revelação de palavras do texto
    tl.to(words, {
      clipPath: 'inset(0% 0 0 0)',
      y: 0,
      duration: 1,
      stagger: 0.05,
      ease: 'power3.out'
    }, 0.4);

    // 3. Sub-headline e CTA
    tl.to([subHeadlineRef.current, ctaRef.current], {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out'
    }, 0.8);

    // 4. Scroll indicator
    tl.to(scrollIndicatorRef.current, {
      opacity: 1,
      duration: 0.8,
      ease: 'power3.out',
      onComplete: () => {
        gsap.fromTo(scrollLineRef.current, 
          { opacity: 0.3 },
          { opacity: 1, duration: 1, ease: 'sine.inOut', yoyo: true, repeat: -1 }
        );
      }
    }, 1.1);

    // 5. Efeito Parallax no Scroll para o iPhone
    gsap.to(phoneRef.current, {
      y: -180,
      scale: 1.05,
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1.2
      }
    });

  }, { scope: containerRef });

  return (
    <section ref={containerRef} className={styles.hero}>
      <div className={styles.backgroundGlow}></div>
      
      <div className={styles.content}>
        <h1 ref={headlineRef} className={styles.headline}>
          {headlineWords}
        </h1>
        <p ref={subHeadlineRef} className={styles.subHeadline}>
          {subHeadlineText}
        </p>
        <div ref={ctaRef} className={styles.ctaGroup}>
          <button className={styles.btnPrimary}>Explorar Modelos</button>
          <button className={styles.btnSecondary}>Falar com Consultor</button>
        </div>
      </div>

      <div ref={phoneRef} className={styles.phoneContainer}>
        <img 
          src="https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=1200&auto=format&fit=crop" 
          alt="iPhone Ultra Premium" 
          className={styles.phoneImage}
        />
        <div className={styles.phoneGlow}></div>
      </div>

      <div ref={scrollIndicatorRef} className={styles.scrollIndicator}>
        <span>scroll</span>
        <div ref={scrollLineRef} className={styles.scrollLine} />
      </div>
    </section>
  );
}
