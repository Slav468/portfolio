import { IconSlot, UserIcon } from '@/shared/ui';
import { withBasePath } from '@/shared/config';
import styles from './profile-intro.module.scss';

export interface ProfileIntroProps {
  name: string;
  role: string;
  location: string;
  /** Путь к фото в /public; без фото показывается иконка-заглушка */
  photo?: string;
}

export function ProfileIntro({ name, role, location, photo }: ProfileIntroProps) {
  return (
    <div className={styles.intro}>
      {photo ? (
        <img
          className={styles.photo}
          src={withBasePath(photo)}
          alt=""
          width={320}
          height={320}
          loading="lazy"
        />
      ) : (
        <IconSlot size="2rem" className={styles.avatar}>
          <UserIcon />
        </IconSlot>
      )}
      <div className={styles.text}>
        <h2 className={styles.name}>{name}</h2>
        <p className={styles.role}>
          {role} · {location}
        </p>
      </div>
    </div>
  );
}
