import type { Achievement, EventItem } from '../../types';
import styles from './Information.module.css';

interface InformationProps {
  description: string;
  achievements: Achievement[];
  events: EventItem[];
}

export const Information = ({
  description,
  achievements,
  events,
}: InformationProps) => {
  return (
    <section className={styles.section} id="information">
      <div className={styles.container}>
        <div className={styles.intro}>
          <span className={styles.kicker}>О городе</span>
          <h2 className={styles.title}>Амстердам вдохновляет с первого взгляда</h2>
          <p className={styles.description}>{description}</p>
        </div>

        <div className={styles.achievements}>
          {achievements.map((achievement) => (
            <article className={styles.achievementCard} key={achievement.id}>
              <span className={styles.achievementValue}>{achievement.value}</span>
              <h3 className={styles.achievementTitle}>{achievement.title}</h3>
            </article>
          ))}
        </div>

        <div className={styles.eventsBlock}>
          <h3 className={styles.subtitle}>Главные мероприятия</h3>
          <div className={styles.eventsList}>
            {events.map((event) => (
              <article className={styles.eventCard} key={event.id}>
                <div className={styles.eventTop}>
                  <h4 className={styles.eventTitle}>{event.title}</h4>
                  <span className={styles.eventDate}>{event.date}</span>
                </div>
                <p className={styles.eventDescription}>{event.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
