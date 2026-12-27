import { useEffect, useState } from 'react';

/**
 * true, когда страница прокручена дальше threshold.
 * Для состояний, завязанных на факт прокрутки, а не на её направление
 * (например, фон липкой шапки).
 */
export function useScrolled(threshold = 8): boolean {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > threshold);
        ticking = false;
      });
    };

    // Начальное состояние — страница может быть открыта уже прокрученной
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return scrolled;
}
