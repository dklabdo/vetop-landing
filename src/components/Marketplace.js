'use client';
import { useState } from 'react';
import Image from 'next/image';
import styles from './Marketplace.module.css';

const categories = ['Tous', 'Nourriture', 'Jouets', 'Accessoires', 'Soins', 'Cages'];

const products = [
  { id: 1, name: 'Croquettes Premium Chien', cat: 'Nourriture', price: 2800, originalPrice: 3200, rating: 4.8, reviews: 124, image: '/product-croquettes.png', badge: 'Best-seller' },
  { id: 2, name: 'Jouet Interactif Chat', cat: 'Jouets', price: 1200, originalPrice: null, rating: 4.6, reviews: 89, image: '/product-cat-toy.png', badge: 'Nouveau' },
  { id: 3, name: 'Collier GPS Smart', cat: 'Accessoires', price: 4500, originalPrice: 5500, rating: 4.9, reviews: 213, image: '/product-gps-collar.png', badge: 'Tech' },
  { id: 4, name: 'Shampooing Anti-puces', cat: 'Soins', price: 850, originalPrice: null, rating: 4.5, reviews: 67, image: '/product-shampoo.png', badge: null },
  { id: 5, name: 'Cage Lapins XL', cat: 'Cages', price: 6800, originalPrice: 7500, rating: 4.7, reviews: 45, image: '/product-rabbit-cage.png', badge: 'Promo' },
  { id: 6, name: 'Pâtée Chaton Premium', cat: 'Nourriture', price: 650, originalPrice: null, rating: 4.8, reviews: 158, image: '/product-cat-food.png', badge: 'Populaire' },
];

function ProductCard({ product }) {
  const [inCart, setInCart] = useState(false);
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <div className={styles.productCard}>
      {product.badge && (
        <div className={styles.productBadge}>{product.badge}</div>
      )}
      {discount && (
        <div className={styles.discountBadge}>-{discount}%</div>
      )}
      <div className={styles.productImage}>
        <Image
          src={product.image}
          alt={product.name}
          width={200}
          height={200}
          className={styles.productImg}
        />
      </div>
      <div className={styles.productName}>{product.name}</div>
      <div className={styles.productCat}>{product.cat}</div>
      <div style={{ display: 'flex', gap: '3px', alignItems: 'center', margin: '4px 0' }}>
        {[1,2,3,4,5].map((n) => (
          <svg key={n} width="10" height="10" viewBox="0 0 24 24" fill={n <= Math.round(product.rating) ? '#F39C12' : '#ddd'}>
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
        ))}
        <span style={{ fontSize: '0.7rem', color: '#999', marginLeft: '4px' }}>({product.reviews})</span>
      </div>
      <div className={styles.priceRow}>
        <span className={styles.price}>{product.price.toLocaleString()} DA</span>
        {product.originalPrice && (
          <span className={styles.originalPrice}>{product.originalPrice.toLocaleString()} DA</span>
        )}
      </div>
      <button
        className={`${styles.addBtn} ${inCart ? styles.addBtnActive : ''}`}
        onClick={() => setInCart(!inCart)}
      >
        {inCart ? '✓ Ajouté' : '+ Panier'}
      </button>
    </div>
  );
}

export default function Marketplace() {
  const [activecat, setActiveCat] = useState('Tous');

  const filtered = activecat === 'Tous'
    ? products
    : products.filter((p) => p.cat === activecat);

  return (
    <section className={`section ${styles.marketplace}`} id="marketplace">
      <div className={`${styles.blobLeft} bg-blob`} style={{ width: 350, height: 350, background: 'radial-gradient(circle, rgba(33,193,214,0.12), transparent 70%)', bottom: 0, left: -100 }}></div>

      <div className="container">
        <div className={styles.header}>
          <div className="section-label"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#21C1D6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4H6z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg> Marketplace</div>
          <h2 className="section-title">
            Tout pour votre animal, <span>livré chez vous</span>
          </h2>
          <p className="section-subtitle" style={{ textAlign: 'center' }}>
            Des centaines de produits sélectionnés par nos vétérinaires partenaires. Nourriture, jouets, accessoires et soins.
          </p>
        </div>

        {/* Category filters */}
        <div className={styles.catFilter}>
          {categories.map((c) => (
            <button
              key={c}
              className={`${styles.catBtn} ${activecat === c ? styles.catBtnActive : ''}`}
              onClick={() => setActiveCat(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Product grid */}
        <div className={styles.productGrid}>
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        {/* Trust badges */}
        <div className={styles.trustBadges}>
          {[
            { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#21C1D6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13" rx="2" /><path d="M16 8h4l3 3v5h-7V8z" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg>, title: 'Livraison rapide', desc: '24-48h en Algérie' },
            { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#21C1D6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>, title: 'Paiement sécurisé', desc: 'CIB, Edahabia, Cash' },
            { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2ECC71" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><path d="M22 4L12 14.01l-3-3" /></svg>, title: 'Vendeurs certifiés', desc: 'Validés par Vetop' },
            { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#21C1D6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M1 4v10h10M23 20V10H13" /><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10M23 14l-4.64 4.36A9 9 0 0 1 3.51 15" /></svg>, title: 'Retour facile', desc: '7 jours garantis' },
          ].map((b) => (
            <div key={b.title} className={styles.trustBadge}>
              <span className={styles.trustIcon}>{b.icon}</span>
              <div>
                <div className={styles.trustTitle}>{b.title}</div>
                <div className={styles.trustDesc}>{b.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
