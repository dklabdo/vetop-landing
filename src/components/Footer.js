'use client';
import styles from './Footer.module.css';

const footerLinks = {
  Services: ['Vétérinaires', 'Prise de RDV', 'Consultation en ligne', 'Hôtels animaux', 'Marketplace', 'Blog'],
  Professionnels: ['Rejoindre en tant que vétérinaire', 'Devenir vendeur', 'Gérer un hôtel animaux', 'Dashboard pro', 'Tarification pro'],
  Vetop: ['À propos', 'Carrières', 'Presse', 'Blog', 'Contact', 'Partenaires'],
  Légal: ['Conditions d\'utilisation', 'Politique de confidentialité', 'Cookies', 'Mentions légales'],
};

export default function Footer() {
  return (
    <footer className={styles.footer} id="contact">
      <div className="container">
        {/* Top */}
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <svg width="40" height="40" viewBox="0 0 38 38" fill="none">
                <ellipse cx="14" cy="7" rx="4.5" ry="5.5" fill="url(#ft1)"/>
                <ellipse cx="24" cy="7" rx="4.5" ry="5.5" fill="url(#ft1)"/>
                <ellipse cx="7" cy="15" rx="3.5" ry="4.5" fill="url(#ft1)"/>
                <ellipse cx="31" cy="15" rx="3.5" ry="4.5" fill="url(#ft1)"/>
                <path d="M19 13C11 13 8 19 9 25C10 31 14 33 19 33C24 33 28 31 29 25C30 19 27 13 19 13Z" fill="url(#ft2)"/>
                <path d="M19 19C17 21 16 23 17 25C17.5 26.5 18.2 27 19 27C19.8 27 20.5 26.5 21 25C22 23 21 21 19 19Z" fill="white" opacity="0.9"/>
                <defs>
                  <linearGradient id="ft1" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#2ECC71"/><stop offset="1" stopColor="#21C1D6"/></linearGradient>
                  <linearGradient id="ft2" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#21C1D6"/><stop offset="1" stopColor="#16A6C9"/></linearGradient>
                </defs>
              </svg>
              <span className={styles.logoText}>Vetop</span>
            </div>
            <p className={styles.tagline}>
              La plateforme digitale de référence pour les services vétérinaires et la marketplace animaux en Algérie.
            </p>
            <div className={styles.socials}>
              {['Facebook', 'Instagram', 'Twitter', 'LinkedIn'].map((s) => (
                <a key={s} href="#" className={styles.social} title={s}>
                  {s[0]}
                </a>
              ))}
            </div>
            {/* Newsletter */}
            <div className={styles.newsletter}>
              <div className={styles.newsletterTitle}>Restez informé</div>
              <div className={styles.newsletterInput}>
                <input type="email" placeholder="Votre email" className={styles.input} />
                <button className={styles.subBtn}>S'abonner</button>
              </div>
            </div>
          </div>

          <div className={styles.links}>
            {Object.entries(footerLinks).map(([cat, items]) => (
              <div key={cat} className={styles.linkCol}>
                <div className={styles.colTitle}>{cat}</div>
                <ul className={styles.linkList}>
                  {items.map((item) => (
                    <li key={item}>
                      <a href="#" className={styles.link}>{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Store buttons */}
        <div className={styles.storeRow}>
          <span className={styles.storeLabel}>Télécharger l'application :</span>
          <div className={styles.storeBtns}>
            <a href="#" className={styles.storeBtn}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{marginRight:6}}><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
              App Store
            </a>
            <a href="#" className={styles.storeBtn}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{marginRight:6}}><path d="M3.18 23.76c.3.17.64.22.99.14l12.01-6.96-2.55-2.55-10.45 9.37zM.67 1.31C.25 1.76 0 2.44 0 3.28v17.44c0 .84.25 1.52.68 1.97l.1.09 9.77-9.77v-.23L.77 1.22l-.1.09zM20.93 10.5l-2.55-1.48-2.85 2.85 2.85 2.85 2.57-1.49c.73-.43.73-1.3-.02-1.73zM3.18.24l10.42 10.42-2.55 2.55L.99.1c.37-.1.75-.04 1.05.12l1.14.02z"/></svg>
              Google Play
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className={styles.bottom}>
          <div className={styles.copyright}>
            © 2026 Vetop. Tous droits réservés. Fait avec <svg width="12" height="12" viewBox="0 0 24 24" fill="#E74C3C" stroke="none" style={{verticalAlign:'middle',margin:'0 2px'}}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg> pour les animaux d'Algérie.
          </div>
          <div className={styles.langs}>
            <a href="#" className={styles.lang}>FR Français</a>
            <a href="#" className={styles.lang}>AR العربية</a>
            <a href="#" className={styles.lang}>EN English</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
