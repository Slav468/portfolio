import { ContactIcon, contacts, socials } from '@/entities/profile';
import { ButtonLink, Card, SectionHeading } from '@/shared/ui';
import styles from './contact-cta-card.module.scss';

/**
 * Вместо формы: сайт публикуется как static export, без бэкенда, поэтому
 * предлагаем прямые контакты — Telegram и email.
 */
export function ContactCtaCard() {
  const email = contacts.find((item) => item.icon === 'mail');
  const telegram = socials.find((item) => item.icon === 'telegram');

  return (
    <Card as="section" variant="panel" interactive aria-labelledby="contact-cta-heading">
      <SectionHeading id="contact-cta-heading">Отправить сообщение</SectionHeading>
      <p className={styles.note}>
        Сайт статический, формы здесь нет — напишите напрямую, где удобнее.
      </p>
      <div className={styles.actions}>
        {telegram && (
          <ButtonLink href={telegram.href} size="lg">
            Написать в Telegram
            <ContactIcon name="telegram" />
          </ButtonLink>
        )}
        {email && (
          <ButtonLink href={email.href} variant="secondary" size="lg">
            Написать на email
            <ContactIcon name="mail" />
          </ButtonLink>
        )}
      </div>
    </Card>
  );
}
