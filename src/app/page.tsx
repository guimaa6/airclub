'use client';

import { useRef } from "react";
import Hero from "@/components/Hero/Hero";
import ScrollCamera from "@/components/ScrollCamera/ScrollCamera";
import MacBookShowcase from "@/components/MacBookShowcase/MacBookShowcase";
import IphoneShowcase from "@/components/IphoneShowcase/IphoneShowcase";
import AccessoriesBento from "@/components/AccessoriesBento/AccessoriesBento";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Image from "next/image";

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function Home() {
  const mainRef = useRef<HTMLElement>(null);
  const transitionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Anima a cor de fundo do main (Dark to Light) quando o usuário passa do ScrollCamera
    ScrollTrigger.create({
      trigger: transitionRef.current,
      start: 'top 50%',
      end: 'bottom top',
      scrub: true,
      onEnter: () => gsap.to(document.body, { backgroundColor: '#ffffff', color: '#111111', duration: 0.5 }),
      onLeaveBack: () => gsap.to(document.body, { backgroundColor: '#030303', color: '#ffffff', duration: 0.5 }),
    });

  }, { scope: mainRef });

  return (
    <main ref={mainRef}>
      <Hero />
      
      <ScrollCamera 
        card1Src="https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=1000&auto=format&fit=crop"
        card2Src="https://images.unsplash.com/photo-1606813907291-d86efa9b94db?q=80&w=1000&auto=format&fit=crop"
        card3Src="https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?q=80&w=1000&auto=format&fit=crop"
      />
      
      {/* Elemento invisível usado como trigger para a mudança de tema global */}
      <div ref={transitionRef} style={{ height: '1px', width: '100%' }} />

      <MacBookShowcase />
      <IphoneShowcase />
      <AccessoriesBento />
      
      {/* Footer minimalista Apple */}
      <footer style={{ padding: '4rem 2rem', textAlign: 'center', backgroundColor: '#f5f5f7', color: '#86868b', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
        <Image src="/images/airlogo.png" alt="AirClub Logo" width={40} height={40} style={{ opacity: 0.5 }} />
        <p>Copyright © 2026 AirClub. Todos os direitos reservados.</p>
      </footer>
    </main>
  );
}
