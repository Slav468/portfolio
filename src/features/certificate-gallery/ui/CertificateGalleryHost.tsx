'use client';

import { useState } from 'react';
import { CertificateGallery, type GalleryItem } from './CertificateGallery';

/**
 * Галерея с собственным состоянием для серверных страниц: один <dialog>,
 * картинка подставляется динамически по индексу. Слушает `certificate-open`
 * от карточек курсов — клик открывает нужный сертификат в этом же попапе.
 */
export function CertificateGalleryHost({ items }: { items: GalleryItem[] }) {
  const [index, setIndex] = useState<number | null>(null);

  return (
    <CertificateGallery
      items={items}
      index={index}
      onClose={() => setIndex(null)}
      onIndexChange={setIndex}
      listenToDom
    />
  );
}
