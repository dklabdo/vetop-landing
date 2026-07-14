'use client';
import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';
import Image from 'next/image';
const PawLogo = () => (
   <Image src="/logo-vetop.png" alt="Vetop" width={80} height={55} />
);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Accueil', href: '#hero' },
    { label: 'Services', href: '#services' },
    { label: 'Vétérinaires', href: '#vets' },
    { label: 'Marketplace', href: '#marketplace' },
    { label: 'Guide', href: '/guide' },
    { label: 'Blog', href: '#blog' },
    { label: 'Tarifs', href: '#pricing' },
  ];

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <a href="/" className={styles.logo}>
          <PawLogo />
         
        </a>

        <ul className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
          {navLinks.map((l) => (
            <li key={l.label}>
              <a href={l.href} className={styles.link} onClick={() => setMenuOpen(false)}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <a href="#contact" className="btn-outline" style={{ padding: '10px 22px', fontSize: '0.9rem' }}>
            <span>Connexion</span>
          </a>
          <a href="/download" className="btn-primary" style={{ padding: '10px 22px', fontSize: '0.9rem' }}>
            <span>Télécharger</span>
          </a>
        </div>

        <button className={styles.burger} onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          <span className={`${styles.burgerLine} ${menuOpen ? styles.line1Open : ''}`}></span>
          <span className={`${styles.burgerLine} ${menuOpen ? styles.line2Open : ''}`}></span>
          <span className={`${styles.burgerLine} ${menuOpen ? styles.line3Open : ''}`}></span>
        </button>
      </div>
    </nav>
  );
}
