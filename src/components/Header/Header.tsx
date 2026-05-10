import styles from './Header.module.css';

interface HeaderProps {
  cityName: string;
  country: string;
  slogan: string;
  heroImage: string;
}

export const Header = ({
  cityName,
  country,
  slogan,
  heroImage,
}: HeaderProps) => {
  return (
    <header
      className={styles.header}
      style={{
        backgroundImage: `linear-gradient(rgba(8, 28, 51, 0.6), rgba(8, 28, 51, 0.72)), url(${heroImage})`,
      }}
    >
      <div className={styles.content}>
        <p className={styles.country}>{country}</p>
        <h1 className={styles.title}>{cityName}</h1>
        <p className={styles.slogan}>{slogan}</p>
        <a className={styles.button} href="#information">
          Открыть город
        </a>
      </div>
    </header>
  );
};
