import Link from 'next/link';

export const metadata = {
  title: 'Страница не найдена',
};

export default function NotFoundPage() {
  return (
    <main className="page page--centered">
      <section className="empty-state">
        <span className="eyebrow">404</span>
        <h1>Такой страницы нет.</h1>
        <p>
          Возможно, публикация была перемещена, удалена или адрес был введён с ошибкой.
        </p>

        <div className="hero__actions">
          <Link href="/" className="solid-button">
            На главную
          </Link>
          <Link href="/news/live" className="ghost-button">
            Открыть ленту
          </Link>
        </div>
      </section>
    </main>
  );
}
