'use client';
import { useState } from 'react';
import styles from './Pricing.module.css';

const plans = [
  {
    name: 'Propriétaire',
    price: 'Gratuit',
    period: '',
    desc: 'Pour les propriétaires d\'animaux',
    planIcon: <svg width="28" height="28" viewBox="0 0 38 38" fill="none"><ellipse cx="14" cy="7" rx="4.5" ry="5.5" fill="#21C1D6"/><ellipse cx="24" cy="7" rx="4.5" ry="5.5" fill="#21C1D6"/><ellipse cx="7" cy="15" rx="3.5" ry="4.5" fill="#21C1D6"/><ellipse cx="31" cy="15" rx="3.5" ry="4.5" fill="#21C1D6"/><path d="M19 13C11 13 8 19 9 25C10 31 14 33 19 33C24 33 28 31 29 25C30 19 27 13 19 13Z" fill="#21C1D6"/></svg>,
    features: [
      'Recherche de vétérinaires illimitée',
      'Prise de RDV en ligne',
      'Réservation hôtels animaux',
      'Accès au blog éducatif',
      'Marketplace et achats',
      'Suivi des commandes',
    ],
    cta: 'Télécharger gratuitement',
    highlighted: false,
  },
  {
    name: 'Vétérinaire Pro',
    price: '2 900',
    period: 'DA / mois',
    desc: 'Pour les professionnels de la santé animale',
    planIcon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#21C1D6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4.8 2.3A2 2 0 0 0 3 4.5v3.8a7 7 0 0 0 14 0V4.5a2 2 0 0 0-1.8-2.2M10 15v1a4 4 0 0 0 4 4h1a2 2 0 0 0 2-2v-1a3 3 0 0 0-3-3" /><circle cx="18" cy="18" r="1.5" fill="#21C1D6" /></svg>,
    features: [
      'Profil professionnel vérifié ✓',
      'Gestion d\'agenda avancée',
      'Consultations en ligne',
      'Publication d\'articles blog',
      'Statistiques et analytics',
      'Support prioritaire 24/7',
    ],
    cta: 'Commencer l\'essai gratuit',
    highlighted: true,
  },
  {
    name: 'Vendeur Premium',
    price: '1 500',
    period: 'DA / mois',
    desc: 'Pour les vendeurs et boutiques',
    planIcon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#21C1D6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4H6z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>,
    features: [
      'Boutique en ligne complète',
      'Produits illimités',
      'Dashboard analytics',
      'Commission réduite (5%)',
      'Produits mis en avant',
      'Livraison intégrée',
    ],
    cta: 'Devenir vendeur',
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section className={`section ${styles.pricing}`} id="pricing">
      <div className="container">
        <div className={styles.header}>
          <div className="section-label"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#21C1D6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" /></svg> Tarification</div>
          <h2 className="section-title">
            Des offres pour <span>chaque acteur</span>
          </h2>
          <p className="section-subtitle" style={{ textAlign: 'center' }}>
            Vetop est gratuit pour les propriétaires d'animaux. Des abonnements professionnels sont disponibles pour les vétérinaires et vendeurs.
          </p>
        </div>

        <div className={styles.grid}>
          {plans.map((plan) => (
            <div key={plan.name} className={`${styles.card} ${plan.highlighted ? styles.highlighted : ''}`}>
              {plan.highlighted && (
                <div className={styles.popularBadge}><svg width="12" height="12" viewBox="0 0 24 24" fill="#F4A523" stroke="#F4A523" strokeWidth="2" strokeLinejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg> Plus populaire</div>
              )}
              <div className={styles.planEmoji}>{plan.planIcon}</div>
              <div className={styles.planName}>{plan.name}</div>
              <div className={styles.planDesc}>{plan.desc}</div>
              <div className={styles.priceWrap}>
                <span className={styles.price}>{plan.price}</span>
                {plan.period && <span className={styles.period}> {plan.period}</span>}
              </div>
              <ul className={styles.features}>
                {plan.features.map((f) => (
                  <li key={f} className={styles.feature}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="12" fill={plan.highlighted ? 'rgba(176,255,255,0.2)' : 'rgba(46,204,113,0.12)'}/>
                      <path d="M7 12l3 3 7-7" stroke={plan.highlighted ? '#B0FFFF' : '#2ECC71'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#download"
                className={`${styles.cta} ${plan.highlighted ? styles.ctaHighlighted : ''}`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        {/* Commission note */}
        <div className={styles.note}>
          <span className={styles.noteIcon}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F39C12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 1 7 7c0 2.38-1.19 4.47-3 5.74V17a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 0 1 7-7z" /></svg></span>
          <span>
            <strong>Commission marketplace :</strong> Vetop prélève une commission de 10% sur chaque vente (5% pour les vendeurs Premium). 
            Exemple : produit à 5 000 DA → commission Vetop : 500 DA.
          </span>
        </div>
      </div>
    </section>
  );
}
