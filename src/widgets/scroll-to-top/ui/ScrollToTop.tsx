'use client';

import { useEffect, useState } from 'react';
import styles from './scroll-to-top.module.scss';

/** Порог появления: 30% прокрутки страницы */
const SHOW_PROGRESS = 0.3;

/**
 * Кнопка «наверх»: появляется, когда страница прокручена на 30%,
 * возвращает к началу плавным скроллом (мгновенным при reduced motion).
 */
export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const getProgress = () => {
      const el = document.scrollingElement ?? document.documentElement;
      const scrollable = el.scrollHeight - el.clientHeight;
      return scrollable > 0 ? el.scrollTop / scrollable : 0;
    };

    const handleScroll = () => setVisible(getProgress() >= SHOW_PROGRESS);

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  if (!visible) return null;

  return (
    <button
      type="button"
      className={styles.button}
      onClick={scrollToTop}
      aria-label="Наверх"
      title="Наверх"
    >
      ↑
    </button>
  );
}
