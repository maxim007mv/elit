import type { Monument } from '../../types';
import styles from './Monuments.module.css';

interface MonumentsProps {
  monuments: Monument[];
}

export const Monuments = ({ monuments }: MonumentsProps) => {
  return (
    <section className={styles.section} id="monuments">
      <div className={styles.container}>
        <span className={styles.kicker}>Памятники</span>
        <h2 className={styles.title}>Исторические символы Амстердама</h2>

        <div className={styles.list}>
          {monuments.map((monument) => (
            <article className={styles.card} key={monument.id}>
              <div className={styles.top}>
                <h3 className={styles.cardTitle}>{monument.name}</h3>
                <span className={styles.year}>{monument.year}</span>
              </div>
              <p className={styles.description}>{monument.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
