'use client';

import { useEffect, useRef } from 'react';
import { withBasePath } from '@/shared/config';
import styles from './certificate-gallery.module.scss';

export interface GalleryItem {
  /** Оригинал сертификата в /public — показывается в полном размере */
  file: string;
  /** Подпись под изображением */
  caption: string;
}

export interface CertificateGalleryProps {
  items: GalleryItem[];
  /** Индекс открытого сертификата; null — галерея закрыта */
  index: number | null;
  onClose: () => void;
  onIndexChange: (index: number) => void;
  /** Слушать событие `certificate-open` (detail = путь файла): карточки курсов
   *  на «Обо мне» открывают свою галерею без проброса пропсов через entities */
  listenToDom?: boolean;
}

/**
 * Лайтбокс сертификатов на нативном <dialog>: showModal даёт фокус-трап
 * и закрытие по Esc из коробки; клик по подложке и × закрывают,
 * стрелки ←/→ и кнопки листают. Без внешних зависимостей.
 */
export function CertificateGallery({
  items,
  index,
  onClose,
  onIndexChange,
  listenToDom = false,
}: CertificateGalleryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const open = index !== null && index >= 0 && index < items.length;

  // Нативный dialog: закрытие по Esc стреляет событием close — синхронизируем state
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleNativeClose = () => onClose();
    dialog.addEventListener('close', handleNativeClose);
    return () => dialog.removeEventListener('close', handleNativeClose);
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // Открытый попап блокирует прокрутку страницы: сохраняем прежний overflow
  // и возвращаем его при закрытии
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  // Карточки курсов на «Обо мне» открывают эту галерею событием `certificate-open`
  // (detail = путь файла): entities не знают о feature — DOM-событие развязывает их
  useEffect(() => {
    if (!listenToDom) return;
    const handleOpen = (event: Event) => {
      const file = (event as CustomEvent<string>).detail;
      const target = items.findIndex((item) => item.file === file);
      if (target >= 0) onIndexChange(target);
    };
    window.addEventListener('certificate-open', handleOpen);
    return () => window.removeEventListener('certificate-open', handleOpen);
  }, [items, onIndexChange, listenToDom]);

  const item = open ? items[index] : null;

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-label="Просмотр сертификата"
      onClick={(event) => {
        // Клик по подложке закрывает; клики по контенту не долетают до dialog
        if (event.target === dialogRef.current) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight' && index !== null && index < items.length - 1) {
          onIndexChange(index + 1);
        }
        if (event.key === 'ArrowLeft' && index !== null && index > 0) {
          onIndexChange(index - 1);
        }
      }}
    >
      {item && (
        <div className={styles.body}>
          <img
            className={styles.image}
            src={withBasePath(item.file)}
            alt={item.caption}
          />
          <div className={styles.bar}>
            <span className={styles.counter}>
              {(index ?? 0) + 1} / {items.length}
            </span>
            <p className={styles.caption}>{item.caption}</p>
            <span className={styles.actions}>
              <button
                type="button"
                className={styles.nav}
                onClick={() => index !== null && onIndexChange(index - 1)}
                disabled={index === 0}
                aria-label="Предыдущий сертификат"
              >
                ←
              </button>
              <button
                type="button"
                className={styles.nav}
                onClick={() => index !== null && onIndexChange(index + 1)}
                disabled={index === items.length - 1}
                aria-label="Следующий сертификат"
              >
                →
              </button>
              <button
                type="button"
                className={styles.nav}
                onClick={onClose}
                aria-label="Закрыть"
              >
                ×
              </button>
            </span>
          </div>
        </div>
      )}
    </dialog>
  );
}
