'use client';
import styles from './Services.module.css';
import { useLanguage } from '../i18n/LanguageContext';

const SvgIcon = ({ children, size = 28, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{children}</svg>
);

const iconEls = [
  (c) => <SvgIcon color={c}><path d="M4.8 2.3A2 2 0 0 0 3 4.5v3.8a7 7 0 0 0 14 0V4.5a2 2 0 0 0-1.8-2.2M10 15v1a4 4 0 0 0 4 4h1a2 2 0 0 0 2-2v-1a3 3 0 0 0-3-3" /><circle cx="18" cy="18" r="1.5" fill={c} /></SvgIcon>,
  (c) => <SvgIcon color={c}><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /><rect x="7" y="14" width="3" height="3" rx="0.5" fill={c} stroke="none" /></SvgIcon>,
  (c) => <SvgIcon color={c}><path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" /><path d="M9 9v.01M9 12v.01M9 15v.01M9 18v.01" /></SvgIcon>,
  (c) => <SvgIcon color={c}><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /><circle cx="12" cy="10" r="2" fill={c} stroke="none" /></SvgIcon>,
  (c) => <SvgIcon color={c}><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4H6z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></SvgIcon>,
];

const colors = ['#2ECC71', '#21C1D6', '#16A6C9', '#F39C12', '#9B59B6'];
const bgColors = ['#e0fdf4', '#e0f7fa', '#f0f4ff', '#fef9e7', '#fdf2f8'];

export default function Services() {
  const { t } = useLanguage();
  const items = t('services.items');

  return (
    <section className={`section ${styles.services}`} id="services">
      <div className="container">
        <div className={styles.header}>
          <div className="section-label">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#21C1D6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l1.09 3.26L16.36 6l-2.63 2.17L14.54 12 12 9.72 9.46 12l.81-3.83L7.64 6l3.27-.74L12 2z"/><path d="M5 17l1.5-3M19 17l-1.5-3M12 22v-5"/></svg>
            {t('services.label')}
          </div>
          <h2 className="section-title">
            {t('services.title1')} <span>{t('services.title2')}</span>
          </h2>
          <p className="section-subtitle">
            {t('services.subtitle')}
          </p>
        </div>

        <div className={styles.grid}>
          {Array.isArray(items) && items.map((s, i) => (
            <div
              key={i}
              className={styles.card}
              style={{
                '--accent': colors[i],
                '--card-color': bgColors[i],
                animationDelay: `${i * 0.1}s`,
              }}
            >
              <div className={styles.iconWrap} style={{ background: bgColors[i] }}>
                <span className={styles.icon}>{iconEls[i](colors[i])}</span>
              </div>
              <div className={styles.badge} style={{ color: colors[i], borderColor: colors[i] + '33', background: bgColors[i] }}>
                {s.badge}
              </div>
              <h3 className={styles.title}>{s.title}</h3>
              <p className={styles.desc}>{s.desc}</p>
              <ul className={styles.features}>
                {Array.isArray(s.features) && s.features.map((f) => (
                  <li key={f} className={styles.feature}>
                    <span className={styles.check} style={{ color: colors[i] }}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#download" className={styles.cta} style={{ color: colors[i] }}>
                {t('services.learnMore')}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
