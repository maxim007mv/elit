import Link from "next/link";

export default function NotFound() {
  return (
    <section className="empty-card stack-md">
      <p className="eyebrow">404</p>
      <h1>Публикация не найдена</h1>
      <p>Возможно, ссылка устарела или пост был удалён из in-memory хранилища.</p>
      <Link className="text-link" href="/">
        Вернуться на главную
      </Link>
    </section>
  );
}
