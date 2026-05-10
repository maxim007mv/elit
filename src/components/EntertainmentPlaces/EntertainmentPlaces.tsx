import { useMemo, useState } from 'react';
import type { EntertainmentFilter, EntertainmentPlace } from '../../types';
import styles from './EntertainmentPlaces.module.css';

interface EntertainmentPlacesProps {
  places: EntertainmentPlace[];
}

const filterOptions: EntertainmentFilter[] = ['Все', 'Музеи', 'Парки', 'Каналы'];

export const EntertainmentPlaces = ({ places }: EntertainmentPlacesProps) => {
  const [activeFilter, setActiveFilter] = useState<EntertainmentFilter>('Все');

  const filteredPlaces = useMemo<EntertainmentPlace[]>(() => {
    if (activeFilter === 'Все') {
      return places;
    }

    return places.filter((place) => place.category === activeFilter);
  }, [activeFilter, places]);

  return (
    <section className={styles.section} id="places">
      <div className={styles.container}>
        <div className={styles.heading}>
          <span className={styles.kicker}>Развлечения</span>
          <h2 className={styles.title}>Места, которые стоит посетить</h2>
        </div>

        <div className={styles.tabs}>
          {filterOptions.map((option) => {
            const isActive: boolean = option === activeFilter;

            return (
              <button
                key={option}
                className={`${styles.tab} ${isActive ? styles.activeTab : ''}`}
                type="button"
                onClick={() => setActiveFilter(option)}
              >
                {option}
              </button>
            );
          })}
        </div>

        <div className={styles.grid}>
          {filteredPlaces.map((place) => (
            <article className={styles.card} key={place.id}>
              <span className={styles.category}>{place.category}</span>
              <h3 className={styles.cardTitle}>{place.name}</h3>
              <p className={styles.description}>{place.description}</p>
              <p className={styles.address}>{place.address}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
