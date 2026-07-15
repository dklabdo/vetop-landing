'use client';
import styles from './Vets.module.css';
import { useLanguage } from '../i18n/LanguageContext';

const VetIcon = ({ type }) => {
  const icons = {
    stethoscope: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#21C1D6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4.8 2.3A2 2 0 0 0 3 4.5v3.8a7 7 0 0 0 14 0V4.5a2 2 0 0 0-1.8-2.2M10 15v1a4 4 0 0 0 4 4h1a2 2 0 0 0 2-2v-1a3 3 0 0 0-3-3" /><circle cx="18" cy="18" r="1.5" fill="#21C1D6" /></svg>,
    surgeon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#21C1D6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><path d="M14 2v6h6" /><path d="M9 15h6M12 12v6" /></svg>,
    microscope: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#21C1D6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18h8M3 22h18M14 22a7 7 0 1 0 0-14h-1" /><path d="M9 14h2M9 2v6l3 2" /><circle cx="9" cy="8" r="2" /></svg>,
    eye: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#21C1D6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>,
  };
  return icons[type] || icons.stethoscope;
};

const iconTypes = ['stethoscope', 'surgeon', 'microscope', 'eye'];
const ratings = [4.9, 4.8, 4.7, 4.9];
const reviewCounts = [248, 195, 130, 310];
const distances = ['0.5 km', '1.2 km', '2.3 km', '0.8 km'];

function StarRating({ rating }) {
  return (
    <div style={{ display: 'flex', gap: '2px', alignItems: 'center' }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n} width="12" height="12" viewBox="0 0 24 24" fill={n <= Math.round(rating) ? '#F39C12' : '#ddd'}>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ))}
      <span style={{ fontWeight: 700, fontSize: '0.8rem', color: '#336666', marginLeft: '4px' }}>{rating}</span>
    </div>
  );
}

export default function Vets() {
  const { t } = useLanguage();
  const steps = t('vets.steps');
  const tags = t('vets.tags');
  const vets = t('vets.vets');

  return (
    <section className={`section ${styles.vets}`} id="vets">
      <div className={`${styles.blob1} bg-blob`} style={{ width: 400, height: 400, background: 'radial-gradient(circle, rgba(46,204,113,0.15), transparent 70%)', top: -100, right: -100 }}></div>
      <div className="container">
        <div className={styles.inner}>
          {/* Left */}
          <div className={styles.left}>
            <div className="section-label">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#21C1D6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.8 2.3A2 2 0 0 0 3 4.5v3.8a7 7 0 0 0 14 0V4.5a2 2 0 0 0-1.8-2.2M10 15v1a4 4 0 0 0 4 4h1a2 2 0 0 0 2-2v-1a3 3 0 0 0-3-3" /><circle cx="18" cy="18" r="1.5" fill="#21C1D6" /></svg>
              {t('vets.label')}
            </div>
            <h2 className="section-title">
              {t('vets.title1')} <span>{t('vets.title2')}</span> {t('vets.title3')}
            </h2>
            <p className="section-subtitle">
              {t('vets.subtitle')}
            </p>

            <div className={styles.steps}>
              {Array.isArray(steps) && steps.map((s) => (
                <div key={s.num} className={styles.step}>
                  <div className={styles.stepNum}>{s.num}</div>
                  <div>
                    <div className={styles.stepTitle}>{s.title}</div>
                    <div className={styles.stepDesc}>{s.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.tags}>
              {Array.isArray(tags) && tags.map((tag) => (
                <span key={tag} className={styles.tag}>{tag}</span>
              ))}
            </div>
          </div>

          {/* Right — vet cards */}
          <div className={styles.right}>
            <div className={styles.vetGrid}>
              {Array.isArray(vets) && vets.map((v, i) => (
                <div key={i} className={`${styles.vetCard} ${i % 2 === 1 ? styles.offset : ''}`}>
                  <div className={styles.vetAvatarWrap}>
                    <div className={styles.vetAvatar}><VetIcon type={iconTypes[i]} /></div>
                    {v.available && <div className={styles.availableDot}></div>}
                  </div>
                  <div className={styles.vetName}>{v.name}</div>
                  <div className={styles.vetSpec}>{v.spec}</div>
                  <StarRating rating={ratings[i]} />
                  <div className={styles.vetMeta}>
                    <span>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#669999" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign:'middle',marginRight:3}}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
                      {reviewCounts[i]} {t('vets.reviews')}
                    </span>
                    <span>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#669999" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign:'middle',marginRight:3}}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                      {distances[i]}
                    </span>
                  </div>
                  <div className={`${styles.availability} ${v.available ? styles.available : styles.unavailable}`}>
                    {v.available ? t('vets.availableToday') : t('vets.nextAvailable')}
                  </div>
                  {v.available && (
                    <button className={styles.rdvBtn}>{t('vets.bookBtn')}</button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
