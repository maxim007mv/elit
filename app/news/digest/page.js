import Link from 'next/link';

import { getLatestNews, getNewsStats } from '@/lib/news';

export const revalidate = 120;

export const metadata = {
  title: 'Подборка дня',
  description: 'Ключевые публикации, обзор рубрик и краткая сводка по новостной ленте.',
};

export default async function DigestPage() {
  const [stats, latest] = await Promise.all([getNewsStats(), getLatestNews(5)]);

  return (
    <main className="page">
      <section className="hero hero--compact">
        <div className="hero__content">
          <span className="eyebrow">Подборка дня</span>
          <h1>Главное за последнее время.</h1>
          <p>
            Краткий обзор свежих публикаций, активных рубрик и заметных обновлений, которые
            стоит посмотреть в первую очередь.
          </p>
        </div>
      </section>

      <section className="section section--two-columns">
        <div className="panel">
          <h2 className="section-title">Сводка</h2>
          <div className="stats-stack">
            <div className="stat-card">
              <span>Публикаций в ленте</span>
              <strong>{stats.total}</strong>
            </div>
            <div className="stat-card">
              <span>Последняя запись</span>
              <strong>{stats.newest?.formattedDate}</strong>
            </div>
            <div className="stat-card">
              <span>Первая запись в архиве</span>
              <strong>{stats.oldest?.formattedDate}</strong>
            </div>
          </div>
        </div>

        <div className="panel">
          <h2 className="section-title">Рубрики</h2>
          <div className="category-list">
            {stats.categories.map((category) => (
              <div key={category.name} className="category-list__item">
                <span>{category.name}</span>
                <strong>{category.count}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2 className="section-title">Свежие публикации</h2>
        </div>

        <div className="archive-list">
          {latest.map((article) => (
            <Link key={article.id} href={`/news/${article.id}`} className="archive-list__item">
              <span>{article.title}</span>
              <time dateTime={article.dateIso}>{article.formattedDate}</time>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
