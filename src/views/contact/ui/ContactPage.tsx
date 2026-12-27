import { contacts, profile, socials } from '@/entities/profile';
import { ROUTES } from '@/shared/config';
import { REVEAL_STAGGER_MS, ButtonLink, PageHeader, PageSection, Reveal } from '@/shared/ui';
import { ContactCtaCard } from './ContactCtaCard';
import { ContactsCard } from './ContactsCard';
import { ResumeCard } from './ResumeCard';
import { SocialsCard } from './SocialsCard';
import styles from './contact-page.module.scss';

// Свой текст страницы: SEO-ключи «связаться», «нанять frontend-разработчика»
// и наводка на резюме в карточке ниже. profile.summary — не дублируем приветствие.
const CONTACT_DESCRIPTION =
  'Обсудим проект или задачу? Напишите в Telegram или на почту — отвечаю каждый день. ' +
  'Резюме в PDF — в карточке ниже, телефон — для прямого разговора. ' +
  'Открыт к коммерческим проектам и предложениям.';

export function ContactPage() {
  return (
    <PageSection labelledBy="contact-heading" blobs={2}>
      {/* Заголовок первого экрана — без Reveal, как на других страницах */}
      <PageHeader
        titleId="contact-heading"
        kicker={profile.role}
        title="Контакты"
        description={CONTACT_DESCRIPTION}
      />

      <div className={styles.grid}>
        <Reveal>
          <ContactsCard items={contacts} />
        </Reveal>
        <Reveal delay={REVEAL_STAGGER_MS}>
          <SocialsCard items={socials} />
        </Reveal>
        <Reveal delay={REVEAL_STAGGER_MS * 2}>
          <ContactCtaCard />
        </Reveal>
        <Reveal delay={REVEAL_STAGGER_MS * 3}>
          <ResumeCard />
        </Reveal>
      </div>

      <ButtonLink href={ROUTES.home} variant="text" className={styles.back}>
        ← Вернуться на главную
      </ButtonLink>
    </PageSection>
  );
}
