'use client';
import styles from './Testimonials.module.css';

const AvatarIcon = ({ variant = 'default' }) => {
  const colors = { default: '#21C1D6', alt: '#2ECC71', pro: '#16A6C9' };
  const c = colors[variant] || colors.default;
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>;
};

const testimonials = [
  {
    name: 'Amira Boudiaf',
    role: 'Propriétaire de Milo',
    text: 'Vetop a changé ma façon de prendre soin de mon chien. Je trouve des vétérinaires disponibles en quelques secondes et je commande ses croquettes directement depuis l\'app. Incroyable !',
    rating: 5,
    avatarVariant: 'default',
  },
  {
    name: 'Dr. Nassim Zerrouk',
    role: 'Vétérinaire généraliste',
    text: 'Depuis que j\'ai rejoint Vetop, mon agenda est toujours plein. La gestion des rendez-vous est intuitive et les clients sont très satisfaits. C\'est la meilleure chose qui soit arrivée à ma pratique.',
    rating: 5,
    avatarVariant: 'pro',
  },
  {
    name: 'Fatima Khelifa',
    role: 'Propriétaire de Luna',
    text: 'J\'ai réservé un hôtel pour animaux pour ma chatte lors de mes vacances. L\'interface est simple, le personnel était au top. Je recommande à tous les propriétaires d\'animaux !',
    rating: 5,
    avatarVariant: 'alt',
  },
  {
    name: 'Youssef Belarbi',
    role: 'Vendeur sur Vetop',
    text: 'Le dashboard vendeur est très complet. Je gère mon stock, mes commandes et je suis mes ventes facilement. Mon chiffre d\'affaires a doublé en 3 mois !',
    rating: 5,
    avatarVariant: 'default',
  },
  {
    name: 'Houria Benhamida',
    role: 'Propriétaire de Simba',
    text: 'La consultation en ligne a été un vrai sauvetage pour mon lapin un dimanche soir. Le vétérinaire était disponible en 10 minutes. Vetop, c\'est la tranquillité d\'esprit.',
    rating: 5,
    avatarVariant: 'alt',
  },
  {
    name: 'Kamel Aziz',
    role: 'Gérant d\'hôtel animaux',
    text: 'Grâce à Vetop, nous avons multiplié nos réservations par 4. La plateforme gère tout automatiquement et les clients arrivent déjà informés. C\'est parfait.',
    rating: 5,
    avatarVariant: 'pro',
  },
];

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
  return (
    <section className={`section ${styles.section}`} id="testimonials">
      <div className="container">
        <div className={styles.header}>
          <div className="section-label"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#21C1D6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg> Témoignages</div>
          <h2 className="section-title">
            Ce que disent nos <span>utilisateurs</span>
          </h2>
          <p className="section-subtitle" style={{ textAlign: 'center' }}>
            Plus de 50 000 propriétaires, vétérinaires et professionnels font confiance à Vetop chaque jour.
          </p>
        </div>

        <div className={styles.grid}>
          {testimonials.map((t, i) => (
            <div key={t.name} className={`${styles.card} ${i === 1 || i === 4 ? styles.highlight : ''}`}>
              <Stars count={t.rating} />
              <p className={styles.quote}>"{t.text}"</p>
              <div className={styles.author}>
                <div className={styles.avatar}><AvatarIcon variant={t.avatarVariant} /></div>
                <div>
                  <div className={styles.name}>{t.name}</div>
                  <div className={styles.role}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Numbers band */}
        <div className={styles.numbers}>
          {[
            { value: '50K+', label: 'Utilisateurs actifs' },
            { value: '98%', label: 'Satisfaction client' },
            { value: '500+', label: 'Vétérinaires partenaires' },
            { value: '10K+', label: 'RDV par mois' },
          ].map((n) => (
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
