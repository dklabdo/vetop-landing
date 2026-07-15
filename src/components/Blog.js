'use client';
import styles from './Blog.module.css';
import { useLanguage } from '../i18n/LanguageContext';

const BlogIcon = ({ type, size = 32 }) => {
  const s = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: '#21C1D6', strokeWidth: '1.6', strokeLinecap: 'round', strokeLinejoin: 'round' };
  const icons = {
    dog: <svg {...s}><path d="M10 5.172C10 3.782 8.423 2.679 6.5 3c-2.823.47-4.113 6.006-4 7 .137 1.217 1.5 2 2.5 2s1.858-.71 2-1.5c.356-.144.644-.144 1 0 .142.79 1 1.5 2 1.5s2.363-.783 2.5-2" /><path d="M14.267 5.172c0-1.39 1.577-2.493 3.5-2.172 2.823.47 4.113 6.006 4 7-.137 1.217-1.5 2-2.5 2s-1.858-.71-2-1.5c-.356-.144-.644-.144-1 0-.142.79-1 1.5-2 1.5" /><path d="M8 14v.5M16 14v.5" /><path d="M11.25 16.25h1.5L12 17l-.75-.75z" /><path d="M4.42 11.247A13.152 13.152 0 0 0 4 14.556C4 18.728 7.582 22 12 22s8-3.272 8-7.444a13.169 13.169 0 0 0-.42-3.309" /></svg>,
    cat: <svg {...s}><path d="M12 22c4.97 0 9-3.58 9-8s-4.03-8-9-8-9 3.58-9 8c0 1.5.45 2.9 1.22 4.08L3 22l3.58-.64A10.2 10.2 0 0 0 12 22z" /><path d="M9 13h.01M15 13h.01M10 17c.83.5 1.73.8 2 .8s1.17-.3 2-.8" /></svg>,
    rabbit: <svg {...s}><path d="M13 2L8.5 9.5" /><path d="M11 2l4.5 7.5" /><circle cx="12" cy="15" r="6" /><path d="M10 18h.01M14 18h.01" /><path d="M11.5 15.5h1L12 16l-.5-.5z" /></svg>,
  };
  return icons[type] || icons.dog;
};

const iconTypes = ['dog', 'cat', 'rabbit'];
const categoryColors = ['#2ECC71', '#16A6C9', '#9B59B6'];
const catIconColors = ['#E74C3C', '#2ECC71', '#9B59B6', '#21C1D6', '#F39C12', '#16A6C9'];

export default function Blog() {
  const { t } = useLanguage();
  const articles = t('blog.articles');
  const categories = t('blog.categories');

  const catIcons = [
    <svg key="h" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={catIconColors[0]} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>,
    <svg key="n" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={catIconColors[1]} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1" /><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" /><path d="M6 1v3M10 1v3M14 1v3" /></svg>,
    <svg key="b" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={catIconColors[2]} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a8 8 0 0 1 8 8c0 5.4-8 12-8 12S4 15.4 4 10a8 8 0 0 1 8-8z" /><circle cx="12" cy="10" r="3" /></svg>,
    <svg key="s" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={catIconColors[3]} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1" /><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" /></svg>,
    <svg key="m" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={catIconColors[4]} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><path d="M12 9v4M12 17h.01" /></svg>,
    <svg key="e" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={catIconColors[5]} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 20V10M12 20V4M6 20v-6" /></svg>,
  ];

  return (
    <section className={`section ${styles.blog}`} id="blog">
      <div className="container">
        <div className={styles.header}>
          <div>
            <div className="section-label">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#21C1D6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>
              {t('blog.label')}
            </div>
            <h2 className="section-title" style={{ marginTop: 12 }}>
              {t('blog.title1')} <span>{t('blog.title2')}</span>
            </h2>
            <p className="section-subtitle">
              {t('blog.subtitle')}
            </p>
          </div>
          <a href="#" className="btn-outline" style={{ alignSelf: 'flex-start', marginTop: 8 }}>
            <span>{t('blog.viewAll')}</span>
          </a>
        </div>

        <div className={styles.grid}>
          {Array.isArray(articles) && articles.map((a, i) => (
            <article key={i} className={`${styles.card} ${i === 0 ? styles.featured : ''}`}>
              <div className={styles.cardEmoji}><BlogIcon type={iconTypes[i]} /></div>
              <div className={styles.cardTop}>
                <span className={styles.category} style={{ color: categoryColors[i], background: categoryColors[i] + '18', borderColor: categoryColors[i] + '33' }}>
                  {a.category}
                </span>
                <span className={styles.readTime}>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign:'middle',marginRight:2}}><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
                  {a.readTime} {t('blog.readTime')}
                </span>
              </div>
              <h3 className={styles.title}>{a.title}</h3>
              <p className={styles.excerpt}>{a.excerpt}</p>
              <div className={styles.author}>
                <div className={styles.authorAvatar}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#21C1D6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                </div>
                <div>
                  <div className={styles.authorName}>{a.author}</div>
                  <div className={styles.authorDate}>{a.date}</div>
                </div>
              </div>
              <a href="#" className={styles.readMore} style={{ color: categoryColors[i] }}>
                {t('blog.readMore')}
              </a>
            </article>
          ))}
        </div>

        {/* Categories */}
        <div className={styles.categories}>
          <div className={styles.categoriesTitle}>{t('blog.exploreBy')}</div>
          <div className={styles.catGrid}>
            {Array.isArray(categories) && categories.map((c, i) => (
              <a key={i} href="#" className={styles.catItem}>
                <span className={styles.catIcon}>{catIcons[i]}</span>
                <span className={styles.catLabel}>{c.label}</span>
                <span className={styles.catCount}>{c.count} {t('blog.articles_label')}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
