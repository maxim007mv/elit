import styles from './App.module.css';
import { cityData } from './data';
import { EntertainmentPlaces } from './components/EntertainmentPlaces/EntertainmentPlaces';
import { Footer } from './components/Footer/Footer';
import { Header } from './components/Header/Header';
import { HistoryFact } from './components/HistoryFact/HistoryFact';
import { Information } from './components/Information/Information';
import { Monuments } from './components/Monuments/Monuments';

export default function App() {
  return (
    <div className={styles.app}>
      <Header
        cityName={cityData.name}
        country={cityData.country}
        slogan={cityData.slogan}
        heroImage={cityData.heroImage}
      />
      <main className={styles.main}>
        <Information
          description={cityData.description}
          achievements={cityData.achievements}
          events={cityData.events}
        />
        <EntertainmentPlaces places={cityData.entertainmentPlaces} />
        <Monuments monuments={cityData.monuments} />
        <HistoryFact historyFacts={cityData.historyFacts} />
      </main>
      <Footer cityName={cityData.name} footerText={cityData.footerText} />
    </div>
  );
}
