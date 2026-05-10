import Link from 'next/link';
import { notFound } from 'next/navigation';

import { NewsArticle } from '@/components/news-article';
import { getNewsById, getRelatedNews, getStaticNewsParams } from '@/lib/news';

export const dynamic = 'force-static';
export const dynamicParams = false;

export async function generateStaticParams() {
  return getStaticNewsParams();
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const article = await getNewsById(id);

  if (!article) {
    return {
      title: 'Новость не найдена',
    };
  }

  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function NewsPage({ params }) {
  const { id } = await params;
  const article = await getNewsById(id);

  if (!article) {
    notFound();
  }

  const related = await getRelatedNews(article.typeKey, article.id);

  return (
    <main className="page">
      <div className="page-toolbar">
        <Link href="/" className="ghost-button">
          Назад к главной
        </Link>
        <Link href="/news/live" className="ghost-button">
          Свежая лента
        </Link>
      </div>

      <NewsArticle article={article} related={related} />
    </main>
  );
}
