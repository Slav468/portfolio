import { projects } from '@/entities/project';
import {
  certificates,
  cvLinks,
  education,
  experience,
  profile,
  profileStats,
  skills,
} from '@/entities/profile';
import { CertificateGalleryHost } from '@/features/certificate-gallery';
import { DownloadCvButtons } from '@/features/download-cv';
import { ROUTES } from '@/shared/config';
import { ButtonLink } from '@/shared/ui';
import { withBasePath } from '@/shared/config';
import {
  Card,
  IconSlot,
  PageHeader,
  PageSection,
  REVEAL_STAGGER_MS,
  Reveal,
  UserIcon,
} from '@/shared/ui';
import { AboutStats } from './AboutStats';
import { EducationSection } from './EducationSection';
import { ExperienceSection } from './ExperienceSection';
import { SkillsSection } from './SkillsSection';
import styles from './about-page.module.scss';

/** Число проектов — фактическое по портфолио, как в hero на главной. */
function getStats(): typeof profileStats {
  return profileStats.map((stat) =>
    stat.label === 'Проектов' ? { ...stat, number: `${projects.length}+` } : stat,
  );
}

export function AboutPage() {
  return (
    <PageSection labelledBy="about-heading" blobs={3} className={styles.section}>
      <div className={styles.stack}>
        {/* Хиро-карточка без Reveal: внутри LCP-фото, а JS-гейт на видимость
            добавлял ~6с render delay до гидрации */}
        <Card as="section" variant="panel" className={styles.heroCard}>
            <div className={styles.heroContent}>
              <PageHeader
                titleId="about-heading"
                kicker={profile.role}
                title="Обо мне"
                className={styles.header}
              />

              {profile.about.lead.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className={styles.lead}>
                  {paragraph}
                </p>
              ))}

              <div className={styles.aboutGrid}>
                <div className={styles.aboutCol}>
                  <h2 className={styles.aboutHeading}>Мои инструменты</h2>
                  <ul className={styles.aboutList}>
                    {profile.about.tools.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className={styles.aboutCol}>
                  <h2 className={styles.aboutHeading}>Что важно для меня</h2>
                  <ul className={styles.aboutList}>
                    {profile.about.values.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <DownloadCvButtons links={cvLinks} className={styles.heroActions} />
            </div>

            <div className={styles.heroPhotoCol}>
              {profile.photo ? (
                <picture>
                  <source
                    srcSet={withBasePath(profile.photo.replace(/\.jpg$/, '.webp'))}
                    type="image/webp"
                  />
                  <img
                    className={styles.heroPhoto}
                    src={withBasePath(profile.photo)}
                    alt=""
                    width={640}
                    height={640}
                    fetchPriority="high"
                  />
                </picture>
              ) : (
                <IconSlot size="3.5rem" className={styles.heroAvatar}>
                  <UserIcon />
                </IconSlot>
              )}
              <h2 className={styles.heroName}>{profile.shortName}</h2>
              <p className={styles.heroLocation}>{profile.location}</p>
            </div>
        </Card>

        <Reveal>
          <AboutStats stats={getStats()} />
        </Reveal>

        <div className={styles.columns}>
          <Reveal>
            <ExperienceSection items={experience} />
          </Reveal>
          <Reveal delay={REVEAL_STAGGER_MS}>
            <EducationSection items={education} />
          </Reveal>
        </div>

        <Reveal>
          <SkillsSection groups={skills} />
        </Reveal>

        <ButtonLink href={ROUTES.home} variant="text" className={styles.back}>
          ← Вернуться на главную
        </ButtonLink>
      </div>

      {/* Один попап на страницу: клики по карточкам курсов подставляют
          сертификат в него динамически через `certificate-open` */}
      <CertificateGalleryHost
        items={certificates.map((cert) => ({
          file: cert.file,
          caption: `${cert.course} — ${cert.org} · ${cert.year}`,
        }))}
      />
    </PageSection>
  );
}
