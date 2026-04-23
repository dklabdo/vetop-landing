'use client';
import styles from './Services.module.css';

const SvgIcon = ({ children, size = 28, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{children}</svg>
);

const icons = {
  stethoscope: (c) => <SvgIcon color={c}><path d="M4.8 2.3A2 2 0 0 0 3 4.5v3.8a7 7 0 0 0 14 0V4.5a2 2 0 0 0-1.8-2.2M10 15v1a4 4 0 0 0 4 4h1a2 2 0 0 0 2-2v-1a3 3 0 0 0-3-3" /><circle cx="18" cy="18" r="1.5" fill={c} /></SvgIcon>,
  calendar: (c) => <SvgIcon color={c}><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /><rect x="7" y="14" width="3" height="3" rx="0.5" fill={c} stroke="none" /></SvgIcon>,
  building: (c) => <SvgIcon color={c}><path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" /><path d="M9 9v.01M9 12v.01M9 15v.01M9 18v.01" /></SvgIcon>,
  monitor: (c) => <SvgIcon color={c}><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /><circle cx="12" cy="10" r="2" fill={c} stroke="none" /></SvgIcon>,
  book: (c) => <SvgIcon color={c}><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /><path d="M8 7h8M8 11h5" /></SvgIcon>,
  shoppingBag: (c) => <SvgIcon color={c}><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4H6z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></SvgIcon>,
};

const services = [
  {
    iconEl: icons.stethoscope('#2ECC71'),
    color: '#e0fdf4',
    accent: '#2ECC71',
    title: 'Vétérinaires',
    desc: 'Trouvez des vétérinaires qualifiés près de chez vous. Filtrez par spécialité, consultez les avis et réservez directement.',
    features: ['Recherche géolocalisée', 'Filtres par spécialité', 'Avis et notes', 'Carte interactive'],
    badge: 'Populaire',
  },
  {
    iconEl: icons.calendar('#21C1D6'),
    color: '#e0f7fa',
    accent: '#21C1D6',
    title: 'Prise de RDV',
    desc: 'Réservez votre rendez-vous en quelques clics. Confirmations et rappels automatiques par notification.',
    features: ['Calendrier en temps réel', 'Confirmations auto', 'Rappels intelligents', 'Annulation facile'],
    badge: 'Rapide',
  },
  {
    iconEl: icons.building('#16A6C9'),
    color: '#f0f4ff',
    accent: '#16A6C9',
    title: 'Hôtels Animaux',
    desc: 'Réservez un séjour confortable pour votre animal. Consultez les services, les prix et la disponibilité.',
    features: ['Photos & services', 'Prix par nuit', 'Paiement sécurisé', 'Suivi en temps réel'],
    badge: 'Nouveau',
  },
  {
    iconEl: icons.monitor('#2ECC71'),
    color: '#f0fdf4',
    accent: '#2ECC71',
    title: 'Consultation En Ligne',
    desc: 'Consultez un vétérinaire depuis chez vous. Idéal pour les urgences légères ou les questions courantes.',
    features: ['Vidéo consultation', 'Chat sécurisé', 'Ordonnances digitales', 'Suivi médical'],
    badge: '24/7',
  },
  {
    iconEl: icons.book('#F39C12'),
    color: '#fef9e7',
    accent: '#F39C12',
    title: 'Blog Éducatif',
    desc: 'Accédez à des centaines d\'articles rédigés par des vétérinaires sur la santé, la nutrition et les soins.',
    features: ['Santé animale', 'Nutrition', 'Comportement', 'Conseils experts'],
    badge: 'Info',
  },
  {
    iconEl: icons.shoppingBag('#9B59B6'),
    color: '#fdf2f8',
    accent: '#9B59B6',
    title: 'Marketplace',
    desc: 'Achetez tous les produits pour votre animal : nourriture, jouets, accessoires et soins livrés chez vous.',
    features: ['Livraison rapide', 'Prix compétitifs', 'Vendeurs certifiés', 'Paiement sécurisé'],
    badge: 'E-commerce',
  },
];

export default function Services() {
  return (
    <section className={`section ${styles.services}`} id="services">
      <div className="container">
        <div className={styles.header}>
          <div className="section-label">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#21C1D6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l1.09 3.26L16.36 6l-2.63 2.17L14.54 12 12 9.72 9.46 12l.81-3.83L7.64 6l3.27-.74L12 2z"/><path d="M5 17l1.5-3M19 17l-1.5-3M12 22v-5"/></svg>
            Nos Services
          </div>
          <h2 className="section-title">
            Tout ce dont votre animal <span>a besoin</span>
          </h2>
          <p className="section-subtitle">
            Une plateforme complète pour simplifier la vie des propriétaires d'animaux et connecter les professionnels.
          </p>
        </div>

        <div className={styles.grid}>
          {services.map((s, i) => (
            <div
              key={s.title}
              className={styles.card}
              style={{
                '--accent': s.accent,
                '--card-color': s.color,
                animationDelay: `${i * 0.1}s`,
              }}
            >
              <div className={styles.iconWrap} style={{ background: s.color }}>
                <span className={styles.icon}>{s.iconEl}</span>
              </div>
              <div className={styles.badge} style={{ color: s.accent, borderColor: s.accent + '33', background: s.color }}>
                {s.badge}
              </div>
              <h3 className={styles.title}>{s.title}</h3>
              <p className={styles.desc}>{s.desc}</p>
              <ul className={styles.features}>
                {s.features.map((f) => (
                  <li key={f} className={styles.feature}>
                    <span className={styles.check} style={{ color: s.accent }}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#download" className={styles.cta} style={{ color: s.accent }}>
                En savoir plus →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
