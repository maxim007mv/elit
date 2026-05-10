import Link from 'next/link';

export function NewsCard({ article, priority = false }) {
  return (
    <article className="news-card">
      {article.coverImage ? (
        <div className="news-card__media">
          <img
            src={article.coverImage.src}
            alt={article.title}
            className="news-card__image"
            loading={priority ? 'eager' : 'lazy'}
          />
        </div>
      ) : null}

      <div className="news-card__body">
        <div className="news-card__meta">
          <span className="pill">{article.type}</span>
          <time dateTime={article.dateIso}>{article.formattedDate}</time>
        </div>

        <h2 className="news-card__title">{article.title}</h2>
        <p className="news-card__excerpt">{article.excerpt}</p>

        <Link href={`/news/${article.id}`} scroll={false} className="news-card__link">
          Читать новость
        </Link>
      </div>
    </article>
  );
}
