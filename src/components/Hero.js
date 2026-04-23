'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import styles from './Hero.module.css';

const PawPrint = ({ size = 24, opacity = 0.15, style }) => (
  <svg width={size} height={size} viewBox="0 0 38 38" fill="none" style={{ opacity, ...style }}>
    <ellipse cx="14" cy="7" rx="4.5" ry="5.5" fill="#21C1D6"/>
    <ellipse cx="24" cy="7" rx="4.5" ry="5.5" fill="#21C1D6"/>
    <ellipse cx="7" cy="15" rx="3.5" ry="4.5" fill="#21C1D6"/>
    <ellipse cx="31" cy="15" rx="3.5" ry="4.5" fill="#21C1D6"/>
    <path d="M19 13C11 13 8 19 9 25C10 31 14 33 19 33C24 33 28 31 29 25C30 19 27 13 19 13Z" fill="#21C1D6"/>
  </svg>
);

const FloatingCard = ({ icon, label, value, style, className }) => (
  <div className={`${styles.floatCard} ${className || ''}`} style={style}>
    <span className={styles.floatCardIcon}>{icon}</span>
    <div>
      <div className={styles.floatCardValue}>{value}</div>
      <div className={styles.floatCardLabel}>{label}</div>
    </div>
  </div>
);

const PhoneMockup = () => (
  <div className={styles.phoneMockup}>
    <div className={styles.phoneBody}>
      <div className={styles.phoneNotch}></div>
      <div className={styles.phoneScreen}>
        <Image
          src="/app-screen.png"
          alt="Vetop mobile app - Welcome screen"
          width={280}
          height={560}
          className={styles.screenImage}
          priority
        />
      </div>
    </div>
  </div>
);

export default function Hero() {
  return (
    <section className={styles.hero} id="hero">
      {/* Background blobs */}
      <div className={`${styles.blob} ${styles.blob1}`}></div>
      <div className={`${styles.blob} ${styles.blob2}`}></div>
      <div className={`${styles.blob} ${styles.blob3}`}></div>

      {/* Scattered paw prints */}
      <PawPrint size={50} opacity={0.08} style={{ position:'absolute', top:'15%', left:'5%' }} />
      <PawPrint size={35} opacity={0.06} style={{ position:'absolute', top:'65%', left:'12%' }} />
      <PawPrint size={45} opacity={0.07} style={{ position:'absolute', top:'25%', right:'8%' }} />
      <PawPrint size={30} opacity={0.05} style={{ position:'absolute', bottom:'20%', right:'15%' }} />

      <div className={`container ${styles.content}`}>
        {/* Left side */}
        <div className={styles.left}>
          <div className={`section-label animate-fade-up`} style={{ opacity: 0, animationFillMode:'forwards' }}>
            <svg width="14" height="14" viewBox="0 0 38 38" fill="none">
              <ellipse cx="14" cy="7" rx="4.5" ry="5.5" fill="#21C1D6"/>
              <ellipse cx="24" cy="7" rx="4.5" ry="5.5" fill="#21C1D6"/>
              <ellipse cx="7" cy="15" rx="3.5" ry="4.5" fill="#21C1D6"/>
              <ellipse cx="31" cy="15" rx="3.5" ry="4.5" fill="#21C1D6"/>
              <path d="M19 13C11 13 8 19 9 25C10 31 14 33 19 33C24 33 28 31 29 25C30 19 27 13 19 13Z" fill="#21C1D6"/>
            </svg>
            Plateforme N°1 en Algérie
          </div>

          <h1 className={`${styles.heading} animate-fade-up delay-100`} style={{ opacity: 0, animationFillMode:'forwards' }}>
            Votre animal mérite{' '}
            <span className="gradient-text">les meilleurs soins</span>
          </h1>

          <p className={`${styles.subtext} animate-fade-up delay-200`} style={{ opacity: 0, animationFillMode:'forwards' }}>
            Vetop centralise la recherche de vétérinaires, la prise de rendez-vous, la réservation d'hôtels pour animaux et une marketplace de produits — tout dans une seule application.
          </p>

          <div className={`${styles.ctas} animate-fade-up delay-300`} style={{ opacity: 0, animationFillMode:'forwards' }}>
            <a href="#download" className="btn-primary">
              <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign:'middle',marginRight:4}}><rect x="5" y="2" width="14" height="20" rx="2" /><path d="M12 18h.01" /></svg>Télécharger l'app</span>
            </a>
            <a href="#services" className="btn-outline">
              <span>Découvrir →</span>
            </a>
          </div>

          {/* Stats */}
          <div className={`${styles.stats} animate-fade-up delay-400`} style={{ opacity: 0, animationFillMode:'forwards' }}>
            {[
              { value: '500+', label: 'Vétérinaires' },
              { value: '50K+', label: 'Propriétaires' },
              { value: '200+', label: 'Hôtels animaux' },
              { value: '4.9★', label: 'Note app' },
            ].map((s) => (
              <div key={s.label} className={styles.stat}>
                <div className={styles.statValue}>{s.value}</div>
                <div className={styles.statLabel}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right side — phone */}
        <div className={`${styles.right} animate-slide-left delay-200`} style={{ opacity: 0, animationFillMode:'forwards' }}>
          <div className={styles.phoneWrapper}>
            <PhoneMockup />
            {/* Floating cards */}
            <FloatingCard
              icon={<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M9 12l2 2 4-4" stroke="#2ECC71" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/><circle cx="12" cy="12" r="10" stroke="#2ECC71" strokeWidth="2"/></svg>}
              label="RDV confirmé"
              value="Dr. Benali · 10h00"
              style={{ top: '12%', left: '-90px' }}
              className={`${styles.floatCardAbs} animate-float`}
            />
            <FloatingCard
              icon={<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4H6z" stroke="#21C1D6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M3 6h18" stroke="#21C1D6" strokeWidth="2"/><path d="M16 10a4 4 0 01-8 0" stroke="#21C1D6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
              label="Commande livrée"
              value="Croquettes Premium"
              style={{ bottom: '20%', left: '-80px' }}
              className={`${styles.floatCardAbs} animate-float-reverse`}
            />
            <FloatingCard
              icon={<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="#F4A523" strokeWidth="2" fill="#F4A523" strokeLinejoin="round"/></svg>}
              label="Avis client"
              value="Excellent service!"
              style={{ top: '30%', right: '-85px' }}
              className={`${styles.floatCardAbs} animate-float delay-300`}
            />
          </div>
        </div>
      </div>

      {/* Wave */}
      <div className={styles.wave}>
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
}
