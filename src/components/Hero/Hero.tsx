'use client';
import React, { useRef, useState } from 'react';
import Image from 'next/image';
import styles from './Hero.module.css';

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      containerRef.current.style.setProperty('--x', `${x}px`);
      containerRef.current.style.setProperty('--y', `${y}px`);
    }
  };

  return (
    <section 
      ref={containerRef} 
      className={styles.hero}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
    >
      {/* Imagem Base (mac1) */}
      <div className={styles.imageContainer}>
        <Image 
          src="/images/mac1.jpeg" 
          alt="Mac Base" 
          fill
          priority
          style={{ objectFit: 'cover', objectPosition: 'center' }}
        />
      </div>

      {/* Imagem Revelada no Hover (mac2) */}
      <div 
        className={`${styles.imageContainer} ${styles.hoverReveal}`}
        style={{
          opacity: isHovered ? 1 : 0
        }}
      >
        <Image 
          src="/images/mac2.png" 
          alt="Mac Revelado" 
          fill
          priority
          style={{ objectFit: 'cover', objectPosition: 'center' }}
        />
      </div>
    </section>
  );
}
