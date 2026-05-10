import Link from "next/link";

import { listPosts } from "@/app/api/_store";
import { formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const posts = listPosts();

  return (
    <section className="stack-xl">
      <section className="hero-card">
        <p className="eyebrow">Учебный прототип</p>
        <h1>Блог на Next.js с комментариями, Auth.js и Server Actions</h1>
        <p className="hero-card__lead">
          Гости читают публикации и комментарии, авторизованные пользователи
          оставляют комментарии и получают доступ к личному кабинету.
        </p>
      </section>

      <section className="stack-lg">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Публикации</p>
            <h2>Все посты</h2>
          </div>
          <span className="section-heading__meta">{posts.length} материала</span>
        </div>

        <div className="post-grid">
          {posts.map((post) => (
            <article className="post-card" key={post.id}>
              <div className="post-card__meta">
                <span>{post.category}</span>
                <span>{formatDate(post.publishedAt)}</span>
              </div>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <div className="post-card__footer">
                <span>{post.author}</span>
                <Link className="text-link" href={`/posts/${post.id}`}>
                  Читать пост
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
}
