'use client';

import { AppLink, Card, IconSlot, GraduationIcon } from '@/shared/ui';
import type { EducationItem } from '../model/types';
import styles from './education-card.module.scss';

export interface EducationCardProps {
  education: EducationItem;
}

export function EducationCard({ education }: EducationCardProps) {
  const card = (
    <Card as="article" interactive className={styles.card}>
      <IconSlot size="1.75rem" className={styles.icon}>
        <GraduationIcon />
      </IconSlot>
      <div className={styles.content}>
        <h3 className={styles.title}>{education.course}</h3>
        <p className={styles.year}>
          {education.year}
          {education.certificate && (
            <span className={styles.certificate}> · Сертификат ↗</span>
          )}
        </p>
      </div>
    </Card>
  );

  // Курс с сертификатом: карточка целиком ведёт на документ. С JS клик
  // перехватывается и открывает сертификат в галерее события `certificate-open`;
  // ссылка остаётся фолбэком без JS (открывает JPG в новой вкладке)
  if (education.certificate) {
    return (
      <AppLink
        className={styles.link}
        href={education.certificate}
        title={`Сертификат: ${education.course}`}
        onClick={(event) => {
          event.preventDefault();
          window.dispatchEvent(
            new CustomEvent('certificate-open', { detail: education.certificate }),
          );
        }}
      >
        {card}
      </AppLink>
    );
  }

  return card;
}
