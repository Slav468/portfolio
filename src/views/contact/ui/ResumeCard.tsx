import { cvLinks } from '@/entities/profile';
import { DownloadCvButtons } from '@/features/download-cv';
import { Card, SectionHeading } from '@/shared/ui';
import styles from './resume-card.module.scss';

/** Карточка со ссылками на скачивание резюме — RU и EN версии в PDF. */
export function ResumeCard() {
  return (
    <Card as="section" variant="panel" aria-labelledby="resume-heading">
      <SectionHeading id="resume-heading">Резюме</SectionHeading>
      <p className={styles.note}>Актуальные версии в PDF: русская и английская.</p>
      <DownloadCvButtons links={cvLinks} className={styles.actions} />
    </Card>
  );
}
