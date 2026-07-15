'use client';
import styles from './Testimonials.module.css';
import { useLanguage } from '../i18n/LanguageContext';

const AvatarIcon = ({ variant = 'default' }) => {
  const colors = { default: '#21C1D6', alt: '#2ECC71', pro: '#16A6C9' };
  const c = colors[variant] || colors.default;
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>;
};

const avatarVariants = ['default', 'pro', 'alt', 'default', 'alt', 'pro'];

function Stars({ count }) {
  return (
    <div style={{ display: 'flex', gap: '3px' }}>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} style={{ color: '#F39C12', fontSize: '0.9rem' }}>★</span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const { t } = useLanguage();
  const items = t('testimonials.items');
  const numbers = t('testimonials.numbers');

  return (
    <section className={`section ${styles.section}`} id="testimonials">
      <div className="container">
        <div className={styles.header}>
          <div className="section-label">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#21C1D6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
            {t('testimonials.label')}
          </div>
          <h2 className="section-title">
            {t('testimonials.title1')} <span>{t('testimonials.title2')}</span>
          </h2>
          <p className="section-subtitle" style={{ textAlign: 'center' }}>
            {t('testimonials.subtitle')}
          </p>
        </div>

        <div className={styles.grid}>
          {Array.isArray(items) && items.map((t_item, i) => (
            <div key={i} className={`${styles.card} ${i === 1 || i === 4 ? styles.highlight : ''}`}>
              <Stars count={5} />
              <p className={styles.quote}>"{t_item.text}"</p>
              <div className={styles.author}>
                <div className={styles.avatar}><AvatarIcon variant={avatarVariants[i]} /></div>
                <div>
                  <div className={styles.name}>{t_item.name}</div>
                  <div className={styles.role}>{t_item.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Numbers band */}
        <div className={styles.numbers}>
          {Array.isArray(numbers) && numbers.map((n) => (
            <div key={n.label} className={styles.numberItem}>
              <div className={styles.numberValue}>{n.value}</div>
              <div className={styles.numberLabel}>{n.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
