/**
 * Автоподсчёт опыта: от начала коммерческой разработки (август 2023) до даты
 * сборки, с округлением к ближайшей половине года — 3,0 / 3,5 / 4.
 * Сайт — статический экспорт, поэтому «сейчас» — это момент деплоя:
 * цифра обновляется при каждой публикации в main.
 */
export const CAREER_START = new Date(2023, 7, 1);

function halfYears(from: Date, now: Date): number {
  const months =
    (now.getFullYear() - from.getFullYear()) * 12 +
    (now.getMonth() - from.getMonth());
  return Math.max(0.5, Math.round((months / 12) * 2) / 2);
}

/** «3,5» — крупное число для карточки статистики и hero. */
export function experienceYears(
  from: Date = CAREER_START,
  now: Date = new Date(),
): string {
  const value = halfYears(from, now);
  return Number.isInteger(value) ? String(value) : value.toFixed(1).replace('.', ',');
}

/** «3,5 года» / «4 года» / «5 лет» — для текстов «Обо мне» и summary. */
export function experienceYearsLabel(
  from: Date = CAREER_START,
  now: Date = new Date(),
): string {
  const value = halfYears(from, now);
  if (!Number.isInteger(value)) return `${experienceYears(from, now)} года`;
  const mod10 = value % 10;
  const mod100 = value % 100;
  const word =
    mod10 === 1 && mod100 !== 11
      ? 'год'
      : mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)
        ? 'года'
        : 'лет';
  return `${value} ${word}`;
}
