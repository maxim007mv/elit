import Link from 'next/link';

import { NewsCard } from '@/components/news-card';
import { getAllNews, getNewsStats } from '@/lib/news';

export const dynamic = 'force-static';

export const metadata = {
  title: 'Главная',
};

const CATEGORY_DESCRIPTIONS = {
  Соревнования: 'Хакатоны, чемпионаты и другие активности, где можно проявить себя.',
  Вакансии: 'Стажировки, карьерные встречи и предложения от компаний-партнёров.',
  Пересдачи: 'Обновления по графикам, срокам и важным учебным объявлениям.',
  'Студенческая жизнь': 'Анонсы событий кампуса, встречи и всё, что делает жизнь ярче.',
};

function getCategoryDescription(name) {
  return CATEGORY_DESCRIPTIONS[name] ?? 'Подборка публикаций по одной из ключевых тем ленты.';
}

export default async function HomePage() {
  const [news, stats] = await Promise.all([getAllNews(), getNewsStats()]);
  const featured = news.slice(0, 6);
  const highlights = stats.categories.slice(0, 4);

  return (
    <main className="page">
      <section className="hero">
        <div className="hero__content">
          <span className="eyebrow">Лента дня</span>
          <h1>Свежие новости института, события и объявления в одном месте.</h1>
          <p>
            Здесь собраны публикации о мероприятиях, вакансиях, пересдачах и жизни кампуса.
            Открывайте карточки, чтобы быстро просматривать детали и переходить к полной новости.
          </p>

          <div className="hero__actions">
            <Link href="/news/digest" className="solid-button">
              Смотреть подборку
            </Link>
            <Link href="/news/live" className="ghost-button">
              Открыть ленту
            </Link>
          </div>
        </div>

        <aside className="hero__aside">
          <div className="stat-card">
            <span>Публикаций в ленте</span>
            <strong>{stats.total}</strong>
          </div>
          <div className="stat-card">
            <span>Последнее обновление</span>
            <strong>{stats.newest?.formattedDate}</strong>
          </div>
          <div className="stat-card">
            <span>Рубрик</span>
            <strong>{stats.categories.length}</strong>
          </div>
        </aside>
      </section>

      <section className="section">
        <div className="section-head">
          <h2 className="section-title">Главные темы</h2>
        </div>

        <div className="mode-grid">
          {highlights.map((category) => (
            <div key={category.name} className="mode-card">
              <span className="mode-card__tag">{category.count} публикаций</span>
              <strong>{category.name}</strong>
              <p>{getCategoryDescription(category.name)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2 className="section-title">Все новости</h2>
          <span className="section-note">Откройте карточку, чтобы быстро просмотреть новость.</span>
        </div>

        <div className="news-grid">
          {featured.map((article, index) => (
            <NewsCard key={article.id} article={article} priority={index < 2} />
          ))}
        </div>

        {news.length > featured.length ? (
          <div className="archive-list">
            {news.slice(featured.length).map((article) => (
              <Link key={article.id} href={`/news/${article.id}`} scroll={false} className="archive-list__item">
                <span>{article.title}</span>
                <time dateTime={article.dateIso}>{article.formattedDate}</time>
              </Link>
            ))}
          </div>
        ) : null}
      </section>
    </main>
  );
}
