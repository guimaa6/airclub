'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import styles from './Navbar.module.css';
import Image from 'next/image';

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    // A navbar desce suavemente no carregamento
    gsap.fromTo(navRef.current, 
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 }
    );
  }, { scope: navRef });

  return (
    <nav ref={navRef} className={styles.navbar}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <Image src="/images/airlogo.png" alt="AirClub Logo" width={60} height={60} style={{ objectFit: 'contain' }} />
        </div>
        
        <div className={styles.links}>
          <a href="#macbooks">MacBook</a>
          <a href="#iphones">iPhone</a>
          <a href="#acessorios">Acessórios</a>
          <a href="#suporte">Suporte</a>
        </div>
        
        <div className={styles.actions}>
          <button className={styles.btnComprar}>Comprar</button>
        </div>
      </div>
    </nav>
  );
}
