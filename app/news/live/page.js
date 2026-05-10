import Link from 'next/link';

import { getLatestNews, getNewsStats, wait } from '@/lib/news';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Свежая лента',
  description: 'Последние новости, объявления и события в одном потоке.',
};

export default async function LiveNewsPage() {
  await wait(1200);

  const [latest, stats] = await Promise.all([getLatestNews(6), getNewsStats()]);
  const generatedAt = new Intl.DateTimeFormat('ru-RU', {
    dateStyle: 'full',
    timeStyle: 'medium',
    timeZone: 'Europe/Moscow',
  }).format(new Date());

  return (
    <main className="page">
      <section className="hero">
        <div className="hero__content">
          <span className="eyebrow">Свежая лента</span>
          <h1>Последние публикации в одном потоке.</h1>
          <p>
            Оперативная лента с объявлениями, событиями, вакансиями и обновлениями
            студенческой жизни.
          </p>

          <div className="hero__actions">
            <Link href="/" className="solid-button">
              На главную
            </Link>
            <Link href="/news/digest" className="ghost-button">
              Открыть подборку
            </Link>
          </div>
        </div>

        <aside className="hero__aside">
          <div className="stat-card">
            <span>Обновлено</span>
            <strong>{generatedAt}</strong>
          </div>
          <div className="stat-card">
            <span>Публикаций в архиве</span>
            <strong>{stats.total}</strong>
          </div>
        </aside>
      </section>

      <section className="section">
        <div className="section-head">
          <h2 className="section-title">Свежие публикации</h2>
        </div>

        <div className="server-list">
          {latest.map((article) => (
            <article key={article.id} className="server-list__item">
              <div>
                <span className="pill">{article.type}</span>
                <h2>{article.title}</h2>
                <p>{article.excerpt}</p>
              </div>
              <div className="server-list__meta">
                <time dateTime={article.dateIso}>{article.formattedDate}</time>
                <Link href={`/news/${article.id}`} className="ghost-button">
                  Открыть новость
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
