'use client';

import { useState } from 'react';
import { certificates, profile } from '@/entities/profile';
import { CertificateGallery, type GalleryItem } from '@/features/certificate-gallery';
import { ROUTES, withBasePath } from '@/shared/config';
import {
  ButtonLink,
  PageHeader,
  PageSection,
  REVEAL_STAGGER_MS,
  Reveal,
} from '@/shared/ui';
import styles from './certificates-page.module.scss';

/** Миниатюра webp лежит в thumbs/ с тем же именем, что и оригинал. */
function thumbWebp(file: string): string {
  return file.replace('/certificates/', '/certificates/thumbs/').replace(/\.jpg$/, '.webp');
}

export function CertificatesPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const galleryItems: GalleryItem[] = certificates.map((cert) => ({
    file: cert.file,
    caption: `${cert.course} — ${cert.org} · ${cert.year}`,
  }));

  return (
    <PageSection labelledBy="certificates-heading" blobs={3} className={styles.section}>
      <div className={styles.stack}>
        <PageHeader
          titleId="certificates-heading"
          kicker={profile.role}
          title="Сертификаты"
          className={styles.header}
        />

        <p className={styles.lead}>
          Подтверждающие документы о прохождении курсов — {certificates.length} сертификатов
          от Udemy, RS School и GeekBrains. Каждый открывается в галерее в полном размере.
        </p>

        <div className={styles.grid}>
          {certificates.map((cert, index) => (
            <Reveal key={cert.id} delay={index * REVEAL_STAGGER_MS}>
              <button
                type="button"
                className={styles.card}
                onClick={() => setOpenIndex(index)}
                title={`Открыть сертификат: ${cert.course}`}
              >
                <picture className={styles.frame}>
                  <source srcSet={withBasePath(thumbWebp(cert.file))} type="image/webp" />
                  <img
                    className={styles.image}
                    src={withBasePath(cert.file)}
                    alt={`Сертификат: ${cert.course} — ${cert.org}`}
                    loading="lazy"
                    width={640}
                    height={476}
                  />
                </picture>
                <span className={styles.caption}>
                  <span className={styles.course}>{cert.course}</span>
                  <span className={styles.meta}>
                    {cert.org} · {cert.year}
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <ButtonLink href={ROUTES.home} variant="text" className={styles.back}>
          ← Вернуться на главную
        </ButtonLink>
      </div>

      <CertificateGallery
        items={galleryItems}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onIndexChange={setOpenIndex}
      />
    </PageSection>
  );
}
