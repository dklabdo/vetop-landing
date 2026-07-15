'use client';
import { useState } from 'react';
import Image from 'next/image';
import styles from './Marketplace.module.css';
import { useLanguage } from '../i18n/LanguageContext';

const productImages = [
  '/product-croquettes.png',
  '/product-cat-toy.png',
  '/product-gps-collar.png',
  '/product-shampoo.png',
  '/product-rabbit-cage.png',
  '/product-cat-food.png',
];
const productPrices = [2800, 1200, 4500, 850, 6800, 650];
const productOriginalPrices = [3200, null, 5500, null, 7500, null];
const productRatings = [4.8, 4.6, 4.9, 4.5, 4.7, 4.8];
const productReviews = [124, 89, 213, 67, 45, 158];

function ProductCard({ product, index, addToCart, added, priceLabel }) {
  const [inCart, setInCart] = useState(false);
  const origPrice = productOriginalPrices[index];
  const discount = origPrice ? Math.round((1 - productPrices[index] / origPrice) * 100) : null;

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
          src={productImages[index]}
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
          <svg key={n} width="10" height="10" viewBox="0 0 24 24" fill={n <= Math.round(productRatings[index]) ? '#F39C12' : '#ddd'}>
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
        ))}
        <span style={{ fontSize: '0.7rem', color: '#999', marginLeft: '4px' }}>({productReviews[index]})</span>
      </div>
      <div className={styles.priceRow}>
        <span className={styles.price}>{productPrices[index].toLocaleString()} DA</span>
        {origPrice && (
          <span className={styles.originalPrice}>{origPrice.toLocaleString()} DA</span>
        )}
      </div>
      <button
        className={`${styles.addBtn} ${inCart ? styles.addBtnActive : ''}`}
        onClick={() => setInCart(!inCart)}
      >
        {inCart ? added : addToCart}
      </button>
    </div>
  );
}

export default function Marketplace() {
  const { t } = useLanguage();
  const categories = t('marketplace.categories');
  const products = t('marketplace.products');
  const trust = t('marketplace.trust');

  const [activecat, setActiveCat] = useState(0); // index into categories

  const allLabel = Array.isArray(categories) ? categories[0] : 'All';
  const filtered = Array.isArray(products)
    ? (activecat === 0 ? products : products.filter((p) => p.cat === (Array.isArray(categories) ? categories[activecat] : '')))
    : [];

  const trustIcons = [
    <svg key="del" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#21C1D6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13" rx="2" /><path d="M16 8h4l3 3v5h-7V8z" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg>,
    <svg key="pay" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#21C1D6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>,
    <svg key="cert" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2ECC71" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><path d="M22 4L12 14.01l-3-3" /></svg>,
    <svg key="ret" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#21C1D6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M1 4v10h10M23 20V10H13" /><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10M23 14l-4.64 4.36A9 9 0 0 1 3.51 15" /></svg>,
  ];

  return (
    <section className={`section ${styles.marketplace}`} id="marketplace">
      <div className={`${styles.blobLeft} bg-blob`} style={{ width: 350, height: 350, background: 'radial-gradient(circle, rgba(33,193,214,0.12), transparent 70%)', bottom: 0, left: -100 }}></div>

      <div className="container">
        <div className={styles.header}>
          <div className="section-label">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#21C1D6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4H6z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
            {t('marketplace.label')}
          </div>
          <h2 className="section-title">
            {t('marketplace.title1')} <span>{t('marketplace.title2')}</span>
          </h2>
          <p className="section-subtitle" style={{ textAlign: 'center' }}>
            {t('marketplace.subtitle')}
          </p>
        </div>

        {/* Product grid */}
        <div className={styles.productGrid}>
          {filtered.map((p, i) => (
            <ProductCard
              key={i}
              product={p}
              index={activecat === 0 ? i : i}
              addToCart={t('marketplace.addToCart')}
              added={t('marketplace.added')}
            />
          ))}
        </div>

        {/* Trust badges */}
        <div className={styles.trustBadges}>
          {Array.isArray(trust) && trust.map((b, i) => (
            <div key={i} className={styles.trustBadge}>
              <span className={styles.trustIcon}>{trustIcons[i]}</span>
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
