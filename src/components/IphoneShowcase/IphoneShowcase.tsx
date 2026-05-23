'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import styles from './IphoneShowcase.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function IphoneShowcase() {
  const containerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const phoneLeftRef = useRef<HTMLDivElement>(null);
  const phoneCenterRef = useRef<HTMLDivElement>(null);
  const phoneRightRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Inicia com todos os telefones agrupados no centro, para baixo e opacos
    gsap.set([phoneLeftRef.current, phoneCenterRef.current, phoneRightRef.current], { 
      y: 200, 
      opacity: 0,
      rotate: 0,
    });

    gsap.set(textRef.current, { opacity: 0, scale: 0.9, y: 50 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: '+=150%',
        pin: true,
        scrub: 1.2,
      }
    });

    // 1. Aparição majestosa dos três juntos do centro inferior
    tl.to([phoneLeftRef.current, phoneCenterRef.current, phoneRightRef.current], {
      y: 0,
      opacity: 1,
      duration: 0.3,
      ease: 'power3.out',
    }, 0);

    // 2. O texto entra e cresce no fundo
    tl.to(textRef.current, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.3,
      ease: 'power3.out'
    }, 0.1);

    // 3. Efeito Spread (Espalhamento)
    // O celular esquerdo vai pra esquerda e rotaciona
    tl.to(phoneLeftRef.current, {
      x: '-70%',
      y: '5%',
      rotate: -12,
      duration: 0.7,
      ease: 'power2.inOut'
    }, 0.3);

    // O celular do centro sobe e aproxima levemente
    tl.to(phoneCenterRef.current, {
      y: '-15%',
      scale: 1.05,
      duration: 0.7,
      ease: 'power2.inOut'
    }, 0.3);

    // O celular direito vai pra direita e rotaciona
    tl.to(phoneRightRef.current, {
      x: '70%',
      y: '5%',
      rotate: 12,
      duration: 0.7,
      ease: 'power2.inOut'
    }, 0.3);

    // O texto sobe um pouco para parallax e profundidade
    tl.to(textRef.current, {
      y: -60,
      duration: 0.7,
      ease: 'power2.inOut'
    }, 0.3);

  }, { scope: containerRef });

  return (
    <section ref={containerRef} className={styles.section}>
      <div ref={textRef} className={styles.textContainer}>
        <h2 className={styles.headline}>iPhone 15 Pro</h2>
        <p className={styles.subHeadline}>Titânio puro. Tão robusto quanto leve.</p>
      </div>

      <div className={styles.phonesWrapper}>
        <div ref={phoneLeftRef} className={`${styles.phone} ${styles.phoneLeft}`}>
          {/* Usando unsplash com aspecto vertical para simular tela de celular */}
          <img src="https://images.unsplash.com/photo-1616348436168-de43ad0db179?q=80&w=800&auto=format&fit=crop" alt="Tela abstrata" className={styles.phoneImage} />
        </div>
        <div ref={phoneCenterRef} className={`${styles.phone} ${styles.phoneCenter}`}>
          <img src="https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?q=80&w=800&auto=format&fit=crop" alt="Tela dinâmica" className={styles.phoneImage} />
        </div>
        <div ref={phoneRightRef} className={`${styles.phone} ${styles.phoneRight}`}>
          <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop" alt="Tela vibrante" className={styles.phoneImage} />
        </div>
      </div>
    </section>
  );
}
