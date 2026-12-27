import type { CvLink } from '@/entities/profile';
import { cx } from '@/shared/lib';
import { ButtonLink, DownloadIcon, IconSlot } from '@/shared/ui';
import styles from './download-cv-buttons.module.scss';

export interface DownloadCvButtonsProps {
  links: CvLink[];
  /** Переопределение выравнивания/отступов обёртки */
  className?: string;
}

/** Кнопки скачивания резюме: первая — основная, остальные — вторичные. */
export function DownloadCvButtons({ links, className }: DownloadCvButtonsProps) {
  return (
    <div className={cx(styles.wrapper, className)}>
      {links.map((link, index) => (
        <ButtonLink key={link.href} href={link.href} variant={index === 0 ? 'primary' : 'secondary'}>
          {link.label}
          <IconSlot size="1.125rem">
            <DownloadIcon />
          </IconSlot>
        </ButtonLink>
      ))}
    </div>
  );
}
