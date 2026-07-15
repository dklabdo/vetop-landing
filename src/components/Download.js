'use client';
import styles from './Download.module.css';
import { useLanguage } from '../i18n/LanguageContext';

export default function Download() {
  const { t } = useLanguage();
  const features = t('download.features');

  const featureIcons = [
    <svg key="free" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2ECC71" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><path d="M22 4L12 14.01l-3-3" /></svg>,
    <svg key="secure" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#21C1D6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>,
    <svg key="avail" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F39C12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg>,
  ];

  return (
    <section className={`section ${styles.download}`} id="download">
      <div className="container">
        <div className={styles.inner}>
          {/* Left */}
          <div className={styles.left}>
            <div className="section-label" style={{ alignSelf: 'flex-start' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#21C1D6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" /><path d="M12 18h.01" /></svg>
              {t('download.label')}
            </div>
            <h2 className={styles.heading}>
              {t('download.heading1')} <span className="gradient-text">Vetop</span><br />
              {t('download.heading2')}
            </h2>
            <p className={styles.desc}>
              {t('download.desc')}
            </p>

            <div className={styles.storeBtns}>
              <a href="#" className={styles.storeBtn}>
                <div className={styles.storeBtnIcon}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                  </svg>
                </div>
                <div>
                  <div className={styles.storeBtnSub}>{t('download.appStoreSub')}</div>
                  <div className={styles.storeBtnMain}>{t('download.appStoreMain')}</div>
                </div>
              </a>
              <a href="#" className={styles.storeBtn}>
                <div className={styles.storeBtnIcon}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3.18 23.76c.3.17.64.22.99.14l12.01-6.96-2.55-2.55-10.45 9.37zM.67 1.31C.25 1.76 0 2.44 0 3.28v17.44c0 .84.25 1.52.68 1.97l.1.09 9.77-9.77v-.23L.77 1.22l-.1.09zM20.93 10.5l-2.55-1.48-2.85 2.85 2.85 2.85 2.57-1.49c.73-.43.73-1.3-.02-1.73zM3.18.24l10.42 10.42-2.55 2.55L.99.1c.37-.1.75-.04 1.05.12l1.14.02z"/>
                  </svg>
                </div>
                <div>
                  <div className={styles.storeBtnSub}>{t('download.playStoreSub')}</div>
                  <div className={styles.storeBtnMain}>{t('download.playStoreMain')}</div>
                </div>
              </a>
            </div>

            <div className={styles.features}>
              {Array.isArray(features) && features.map((text, i) => (
                <div key={i} className={styles.featureItem}>
                  <span>{featureIcons[i]}</span>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — decorative phones */}
          <div className={styles.right}>
            <div className={styles.phonesWrap}>
              {/* Main phone */}
              <div className={styles.mainPhone}>
                <div className={styles.phoneBody}>
                  <div className={styles.phoneNotch}></div>
                  <div className={styles.phoneScreen}>
                    <div className={styles.splashScreen}>
                      <div className={styles.splashLogo}>
                        <svg width="60" height="60" viewBox="0 0 38 38" fill="none">
                          <ellipse cx="14" cy="7" rx="4.5" ry="5.5" fill="url(#dl1)"/>
                          <ellipse cx="24" cy="7" rx="4.5" ry="5.5" fill="url(#dl1)"/>
                          <ellipse cx="7" cy="15" rx="3.5" ry="4.5" fill="url(#dl1)"/>
                          <ellipse cx="31" cy="15" rx="3.5" ry="4.5" fill="url(#dl1)"/>
                          <path d="M19 13C11 13 8 19 9 25C10 31 14 33 19 33C24 33 28 31 29 25C30 19 27 13 19 13Z" fill="url(#dl2)"/>
                          <path d="M19 19C17 21 16 23 17 25C17.5 26.5 18.2 27 19 27C19.8 27 20.5 26.5 21 25C22 23 21 21 19 19Z" fill="white" opacity="0.9"/>
                          <defs>
                            <linearGradient id="dl1" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#2ECC71"/><stop offset="1" stopColor="#21C1D6"/></linearGradient>
                            <linearGradient id="dl2" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#21C1D6"/><stop offset="1" stopColor="#16A6C9"/></linearGradient>
                          </defs>
                        </svg>
                        <div className={styles.splashAppName}>Vetop</div>
                        <div className={styles.splashTagline}>{t('download.tagline')}</div>
                      </div>

                      <div className={styles.splashFeatures}>
                        {[
                          <><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign:'middle',marginRight:3}}><path d="M4.8 2.3A2 2 0 0 0 3 4.5v3.8a7 7 0 0 0 14 0V4.5a2 2 0 0 0-1.8-2.2" /><circle cx="18" cy="18" r="1.5" /></svg>{t('nav.vets')}</>,
                          <><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign:'middle',marginRight:3}}><path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" /></svg>{t('services.items') && Array.isArray(t('services.items')) ? t('services.items')[2]?.title : 'Hotels'}</>,
                          <><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign:'middle',marginRight:3}}><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4H6z" /><path d="M3 6h18" /></svg>{t('nav.marketplace')}</>,
                          <><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign:'middle',marginRight:3}}><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>{t('nav.blog')}</>,
                        ].map((f, i) => (
                          <div key={i} className={styles.splashFeature}>{f}</div>
                        ))}
                      </div>

                      <div className={styles.splashCta}>
                        <div className={styles.splashBtn}>{t('download.startBtn')}</div>
                        <div className={styles.splashSignin}>{t('download.alreadyAccount')}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <div className={`${styles.badge1} animate-float`}>
                <span><svg width="14" height="14" viewBox="0 0 24 24" fill="#F4A523" stroke="#F4A523" strokeWidth="2" strokeLinejoin="round" style={{verticalAlign:'middle',marginRight:4}}><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>4.9</span>
                <span>{t('download.reviews')}</span>
              </div>
              <div className={`${styles.badge2} animate-float-reverse`}>
                <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign:'middle',marginRight:4}}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="M7 10l5 5 5-5" /><path d="M12 15V3" /></svg></span>
                <span>{t('download.downloads')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
