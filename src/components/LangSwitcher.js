'use client';
import { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import styles from './LangSwitcher.module.css';

const LANGS = [
  { code: 'ar', flag: '🇩🇿', label: 'العربية' },
  { code: 'en', flag: '🇬🇧', label: 'English' },
  { code: 'fr', flag: '🇫🇷', label: 'Français' },
];

export default function LangSwitcher() {
  const { locale, setLocale } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const current = LANGS.find((l) => l.code === locale) || LANGS[0];

  // Close on outside click
  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div className={styles.wrapper} ref={ref}>
      <button
        className={styles.trigger}
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className={styles.flag}>{current.flag}</span>
        <span className={styles.code}>{current.code.toUpperCase()}</span>
        <span className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`}>▼</span>
      </button>

      {open && (
        <div className={styles.dropdown} role="listbox">
          {LANGS.map((lang, i) => (
            <div key={lang.code}>
              {i > 0 && <div className={styles.divider} />}
              <button
                className={`${styles.option} ${locale === lang.code ? styles.optionActive : ''}`}
                onClick={() => { setLocale(lang.code); setOpen(false); }}
                role="option"
                aria-selected={locale === lang.code}
              >
                <span className={styles.optionFlag}>{lang.flag}</span>
                <span className={styles.optionLabel}>{lang.label}</span>
                {locale === lang.code && <span className={styles.check}>✓</span>}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
