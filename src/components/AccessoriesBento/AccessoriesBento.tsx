'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import styles from './AccessoriesBento.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function AccessoriesBento() {
  const containerRef = useRef<HTMLElement>(null);
  
  useGSAP(() => {
    const cards = gsap.utils.toArray(`.${styles.bentoCard}`, containerRef.current);
    
    // Entradas sutis de baixo para cima
    gsap.set(cards, { y: 100, opacity: 0 });

    ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top 75%',
      onEnter: () => {
        gsap.to(cards, {
          y: 0,
          opacity: 1,
          duration: 1.2, // Duração longa para efeito cinemático e peso
          stagger: 0.15,
          ease: 'power3.out'
        });
      }
    });

  }, { scope: containerRef });

  return (
    <section ref={containerRef} className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.headline}>Magia nos detalhes.</h2>
        <p className={styles.subHeadline}>Acessórios projetados para a perfeição.</p>
      </div>

      <div className={styles.bentoGrid}>
        <div className={`${styles.bentoCard} ${styles.cardLarge}`}>
          <img src="https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?q=80&w=1500&auto=format&fit=crop" alt="Apple Watch" className={styles.cardImage} />
          <div className={styles.cardContent}>
            <h3>Apple Watch Series 9</h3>
            <p>Mais brilhante do que nunca.</p>
          </div>
        </div>

        <div className={`${styles.bentoCard} ${styles.cardMedium}`}>
          <img src="https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?q=80&w=1000&auto=format&fit=crop" alt="AirPods Pro" className={styles.cardImage} />
          <div className={styles.cardContent}>
            <h3>AirPods Pro</h3>
            <p>Cancelamento ativo de ruído.</p>
          </div>
        </div>

        <div className={`${styles.bentoCard} ${styles.cardSmall1}`}>
          <img src="https://images.unsplash.com/photo-1627522460108-215683baaf9e?q=80&w=800&auto=format&fit=crop" alt="AirTag" className={styles.cardImage} />
          <div className={styles.cardContent}>
            <h3>AirTag</h3>
            <p>Perder não é mais uma opção.</p>
          </div>
        </div>

        <div className={`${styles.bentoCard} ${styles.cardSmall2}`}>
          <img src="https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=800&auto=format&fit=crop" alt="MagSafe" className={styles.cardImage} />
          <div className={styles.cardContent}>
            <h3>Acessórios MagSafe</h3>
            <p>Encaixe no lugar certo.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
