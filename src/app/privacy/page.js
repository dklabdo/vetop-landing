'use client';
import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import styles from '../guide/guide.module.css';
import { useLanguage } from '../../i18n/LanguageContext';

const sectionIcons = ['📋', '📊', '⚙️', '🤝', '🗄️', '🔒', '⚖️', '👶', '🔄'];

export default function PrivacyPage() {
  const { t } = useLanguage();
  const sections = t('privacy.sections');

  return (
    <>
      <Navbar />
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroOverlay} />
        <div className={styles.heroBlob1} />
        <div className={styles.heroBlob2} />

        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            {t('privacy.heroTitle')}
          </h1>
          <p className={styles.heroSubtitle}>
            {t('privacy.heroSubtitle')}
          </p>
        </div>

        <div className={styles.heroScrollHint}>
          <span>{t('guide.scrollHint')}</span>
          <div className={styles.scrollLine} />
        </div>
      </section>

      {/* Content */}
      <section className={styles.page}>
        <div className={styles.pageInner}>
          <p className={styles.lastUpdated}>{t('privacy.lastUpdated')}</p>

          {/* Dynamic sections from translations */}
          {Array.isArray(sections) && sections.map((section, i) => (
            <div key={i} className={styles.section}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionIcon}>{sectionIcons[i] || '📄'}</span>
                {section.title}
              </h2>
              <p className={styles.paragraph}>{section.content}</p>
              {/* Data retention highlight */}
              {i === 4 && (
                <div className={styles.highlight}>
                  <p className={styles.highlightText}>
                    {t('privacy.contactEmail')}
                  </p>
                </div>
              )}
            </div>
          ))}

          {/* Contact */}
          <div className={`${styles.section} ${styles.contactSection}`}>
            <div className={styles.contactTitle}>{t('privacy.contactTitle')}</div>
            <div className={styles.contactDesc}>{t('privacy.contactDesc')}</div>
            <a href="mailto:support@vetop.space" className={styles.contactEmail}>
              {t('privacy.contactEmail')}
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}