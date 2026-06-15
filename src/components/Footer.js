'use client';
import Image from 'next/image';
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
              
             <Image src="/logo-vetop.png" alt="Vetop" width={80} height={55} />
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
        

        {/* Bottom */}
        <div className={styles.bottom}>
          <div className={styles.copyright}>
            © 2026 Vetop. Tous droits réservés. 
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
