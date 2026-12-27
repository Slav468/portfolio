import { projects } from '@/entities/project';
import {
  cvLinks,
  education,
  experience,
  profile,
  profileStats,
  skills,
} from '@/entities/profile';
import { DownloadCvButtons } from '@/features/download-cv';
import { PageHeader, PageSection, Reveal } from '@/shared/ui';
import { AboutStats } from './AboutStats';
import { EducationSection } from './EducationSection';
import { ExperienceSection } from './ExperienceSection';
import { ProfileIntro } from './ProfileIntro';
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
    <PageSection labelledBy="about-heading" blobs={3}>
      <div className={styles.stack}>
        <Reveal>
          <PageHeader
            titleId="about-heading"
            kicker={profile.role}
            title="Обо мне"
            className={styles.header}
          />
        </Reveal>

        <div className={styles.introGrid}>
          <Reveal>
            <p className={styles.bio}>{profile.bio}</p>
          </Reveal>

          <Reveal delay={100}>
            <ProfileIntro
              name={profile.shortName}
              role={profile.role}
              location={profile.location}
              photo={profile.photo}
            />
          </Reveal>
        </div>

        <Reveal>
          <AboutStats stats={getStats()} />
        </Reveal>

        <div className={styles.columns}>
          <Reveal>
            <ExperienceSection items={experience} />
          </Reveal>
          <Reveal delay={100}>
            <EducationSection items={education} />
          </Reveal>
        </div>

        <Reveal>
          <SkillsSection groups={skills} />
        </Reveal>

        <Reveal>
          <DownloadCvButtons links={cvLinks} />
        </Reveal>
      </div>
    </PageSection>
  );
}
