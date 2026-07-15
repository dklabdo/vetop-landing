'use client';
import Image from 'next/image';
import styles from './Footer.module.css';
import { useLanguage } from '../i18n/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  const links = t('footer.links');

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
              {t('footer.tagline')}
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
              <div className={styles.newsletterTitle}>{t('footer.newsletter')}</div>
              <div className={styles.newsletterInput}>
                <input type="email" placeholder={t('footer.emailPlaceholder')} className={styles.input} />
                <button className={styles.subBtn}>{t('footer.subscribe')}</button>
              </div>
            </div>
          </div>

          <div className={styles.links}>
            {links && typeof links === 'object' && Object.entries(links).map(([cat, items]) => (
              <div key={cat} className={styles.linkCol}>
                <div className={styles.colTitle}>{cat}</div>
                <ul className={styles.linkList}>
                  {Array.isArray(items) && items.map((item) => (
                    <li key={item}>
                      <a href="#" className={styles.link}>{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className={styles.bottom}>
          <div className={styles.copyright}>
            {t('footer.copyright')}
          </div>
        </div>
      </div>
    </footer>
  );
}
