import Link from 'next/link';

import './globals.css';

export const metadata = {
  title: {
    default: 'Vika.News',
    template: '%s | Vika.News',
  },
  description: 'Актуальные новости института, события, вакансии и объявления в одном месте.',
};

export default function RootLayout({ children, modal }) {
  return (
    <html lang="ru">
      <body>
        <div className="background-orb background-orb--red" />
        <div className="background-orb background-orb--blue" />

        <div className="site-shell">
          <header className="site-header">
            <Link href="/" className="brand">
              <span className="brand__mark">VN</span>
              <span className="brand__text">
                <strong>Vika.News</strong>
                <small>События, объявления и возможности</small>
              </span>
            </Link>

            <nav className="site-nav">
              <Link href="/" className="site-nav__link">
                Главная
              </Link>
              <Link href="/news/digest" className="site-nav__link">
                Подборка дня
              </Link>
              <Link href="/news/live" className="site-nav__link">
                Свежая лента
              </Link>
            </nav>
          </header>

          {children}
        </div>

        {modal}
      </body>
    </html>
  );
}
