export { Reveal, type RevealProps } from './Reveal';

/**
 * Единый шаг каскада появления для всех страниц: задержка Reveal = индекс × 100 мс.
 * Менять только здесь — анимации остаются согласованными на всём сайте.
 */
export const REVEAL_STAGGER_MS = 100;
