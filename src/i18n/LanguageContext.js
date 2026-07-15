'use client';
import { createContext, useContext, useState, useEffect } from 'react';
import ar from './ar';
import en from './en';
import fr from './fr';

const translations = { ar, en, fr };

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [locale, setLocaleState] = useState('ar'); // Arabic default

  // On mount: read from localStorage and apply dir/lang
  useEffect(() => {
    const saved = localStorage.getItem('vetop-locale');
    const initial = saved && translations[saved] ? saved : 'ar';
    applyLocale(initial);
    setLocaleState(initial);
  }, []);

  function applyLocale(loc) {
    const isRtl = loc === 'ar';
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = loc;
    // Toggle Cairo font for Arabic
    document.body.classList.toggle('lang-ar', isRtl);
    document.body.classList.toggle('lang-ltr', !isRtl);
  }

  function setLocale(loc) {
    if (!translations[loc]) return;
    localStorage.setItem('vetop-locale', loc);
    applyLocale(loc);
    setLocaleState(loc);
  }

  // t('hero.title1') — nested key lookup
  function t(key) {
    const keys = key.split('.');
    let value = translations[locale];
    for (const k of keys) {
      if (value === undefined || value === null) return key;
      value = value[k];
    }
    return value ?? key;
  }

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t, translations }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
  return ctx;
}
