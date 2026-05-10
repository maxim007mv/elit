import Link from 'next/link';

function renderParagraphs(article) {
  if (article.paragraphs.length === 0) {
    return (
      <p className="article__paragraph article__paragraph--single">
        {article.text}
      </p>
    );
  }

  return article.paragraphs.map((paragraph, index) => (
    <p key={`${article.id}-paragraph-${index}`} className="article__paragraph">
      {paragraph}
    </p>
  ));
}

export function NewsArticle({ article, related = [], compact = false }) {
  return (
    <article className={`article ${compact ? 'article--compact' : ''}`}>
      <header className="article__header">
        <div className="article__meta">
          <span className="pill">{article.type}</span>
          <time dateTime={article.dateIso}>{article.formattedDate}</time>
        </div>
        <h1 className="article__title">{article.title}</h1>
        <p className="article__lead">{article.excerpt}</p>
      </header>

      {article.coverImage ? (
        <div className="article__hero">
          <img
            src={article.coverImage.src}
            alt={article.title}
            className="article__image"
            loading="eager"
          />
        </div>
      ) : null}

      <div className="article__content">{renderParagraphs(article)}</div>

      {article.linkAttachment ? (
        <section className="article__source">
          <h2 className="section-title">Источник</h2>
          <a
            href={article.linkAttachment.link}
            target="_blank"
            rel="noreferrer"
            className="source-card"
          >
            <span className="source-card__eyebrow">{article.linkAttachment.caption ?? 'Внешняя ссылка'}</span>
            <strong className="source-card__title">
              {article.linkAttachment.titleLink ?? article.linkAttachment.link}
            </strong>
            <span className="source-card__url">{article.linkAttachment.link}</span>
          </a>
        </section>
      ) : null}

      {related.length > 0 ? (
        <section className="article__related">
          <div className="section-head">
            <h2 className="section-title">Похожие публикации</h2>
          </div>

          <div className="related-list">
            {related.map((relatedArticle) => (
              <Link
                key={relatedArticle.id}
                href={`/news/${relatedArticle.id}`}
                className="related-list__item"
              >
                <strong>{relatedArticle.title}</strong>
                <span>{relatedArticle.formattedDate}</span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}
