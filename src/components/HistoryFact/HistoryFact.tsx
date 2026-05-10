import { useState } from 'react';
import type { HistoryFactItem } from '../../types';
import styles from './HistoryFact.module.css';

interface HistoryFactProps {
  historyFacts: HistoryFactItem[];
}

export const HistoryFact = ({ historyFacts }: HistoryFactProps) => {
  const [expandedFactId, setExpandedFactId] = useState<number | null>(null);

  const handleToggle = (factId: number): void => {
    setExpandedFactId((currentFactId) => (currentFactId === factId ? null : factId));
  };

  return (
    <section className={styles.section} id="history">
      <div className={styles.container}>
        <span className={styles.kicker}>История</span>
        <h2 className={styles.title}>Интересные факты о городе</h2>

        <div className={styles.grid}>
          {historyFacts.map((fact) => {
            const isExpanded: boolean = expandedFactId === fact.id;

            return (
              <article className={styles.card} key={fact.id}>
                <h3 className={styles.cardTitle}>{fact.title}</h3>
                <p className={styles.shortText}>{fact.shortText}</p>
                {isExpanded && <p className={styles.fullText}>{fact.fullText}</p>}
                <button
                  className={`${styles.button} ${isExpanded ? styles.buttonActive : ''}`}
                  type="button"
                  onClick={() => handleToggle(fact.id)}
                >
                  {isExpanded ? 'Скрыть' : 'Показать больше'}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
