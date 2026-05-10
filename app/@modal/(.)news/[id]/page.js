import { notFound } from 'next/navigation';

import { NewsModal } from '@/components/news-modal';
import { getNewsById, getRelatedNews, getStaticNewsParams } from '@/lib/news';

export const dynamic = 'force-static';
export const dynamicParams = false;

export async function generateStaticParams() {
  return getStaticNewsParams();
}

export default async function NewsModalPage({ params }) {
  const { id } = await params;
  const article = await getNewsById(id);

  if (!article) {
    notFound();
  }

  const related = await getRelatedNews(article.typeKey, article.id);

  return <NewsModal article={article} related={related} />;
}
