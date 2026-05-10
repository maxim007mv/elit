import Link from "next/link";
import { notFound } from "next/navigation";

import { auth } from "@/auth";
import { getPostById, listCommentsByPostId } from "@/app/api/_store";
import { CommentForm } from "@/components/comment-form";
import { formatDate, formatDateTime } from "@/lib/format";

export const dynamic = "force-dynamic";

type PostPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function PostPage({ params }: PostPageProps) {
  const { id } = await params;
  const post = getPostById(id);

  if (!post) {
    notFound();
  }

  const session = await auth();
  const comments = listCommentsByPostId(post.id);

  return (
    <div className="stack-xl">
      <Link className="text-link" href="/">
        Вернуться к списку постов
      </Link>

      <article className="article-card">
        <div className="article-card__meta">
          <span>{post.category}</span>
          <span>{formatDate(post.publishedAt)}</span>
        </div>
        <h1>{post.title}</h1>
        <p className="article-card__author">Автор: {post.author}</p>

        <div className="article-body">
          {post.content.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>

      <section className="comments-layout">
        <div className="comments-column stack-lg">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Обсуждение</p>
              <h2>Комментарии</h2>
            </div>
            <span className="section-heading__meta">{comments.length}</span>
          </div>

          {comments.length > 0 ? (
            <div className="comment-list">
              {comments.map((comment) => (
                <article className="comment-card" key={comment.id}>
                  <div className="comment-card__head">
                    <strong>{comment.authorName}</strong>
                    <span>{formatDateTime(comment.createdAt)}</span>
                  </div>
                  <p>{comment.body}</p>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-card">
              <p>Пока нет комментариев. Станьте первым участником обсуждения.</p>
            </div>
          )}
        </div>

        <aside className="comment-panel stack-md">
          <div>
            <p className="eyebrow">Ваше действие</p>
            <h2>Оставить комментарий</h2>
          </div>

          {session ? (
            <>
              <p className="muted-text">
                Вы вошли как <strong>{session.user?.name}</strong>. Комментарий
                будет опубликован от имени этого профиля.
              </p>
              <CommentForm postId={post.id} />
            </>
          ) : (
            <div className="guest-lock">
              <p>
                Гостям доступно только чтение. Чтобы отправить комментарий,
                выполните вход.
              </p>
              <Link className="button button--primary" href={`/login?callbackUrl=/posts/${post.id}`}>
                Перейти к авторизации
              </Link>
            </div>
          )}
        </aside>
      </section>
    </div>
  );
}
