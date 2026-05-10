import styles from './Footer.module.css';

interface FooterProps {
  cityName: string;
  footerText: string;
}

export const Footer = ({ cityName, footerText }: FooterProps) => {
  const currentYear: number = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div>
          <h2 className={styles.title}>{cityName}</h2>
          <p className={styles.text}>{footerText}</p>
        </div>
        <p className={styles.copy}>© {currentYear} Лендинг города. Все права защищены.</p>
      </div>
    </footer>
  );
};
