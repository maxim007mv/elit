'use client';

export default function Error({ error, reset }) {
  return (
    <main className="page page--centered">
      <section className="empty-state">
        <span className="eyebrow">Ошибка</span>
        <h1>Не удалось загрузить данные.</h1>
        <p>{error?.message ?? 'Произошла критическая ошибка при чтении новостей.'}</p>
        <button type="button" onClick={reset} className="solid-button button-reset">
          Попробовать снова
        </button>
      </section>
    </main>
  );
}
