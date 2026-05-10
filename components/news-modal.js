import Link from 'next/link';

import { NewsArticle } from '@/components/news-article';

export function NewsModal({ article, related }) {
  return (
    <div className="modal-backdrop">
      <div className="modal-shell" role="dialog" aria-modal="true" aria-labelledby={`modal-title-${article.id}`}>
        <div className="modal-shell__actions">
          <Link href="/" scroll={false} className="ghost-button">
            Закрыть
          </Link>
          <Link href={`/news/${article.id}`} className="solid-button">
            Полная новость
          </Link>
        </div>

        <div id={`modal-title-${article.id}`} className="sr-only">
          {article.title}
        </div>

        <NewsArticle article={article} related={related} compact />
      </div>
    </div>
  );
}
