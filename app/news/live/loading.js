export default function LiveNewsLoading() {
  return (
    <main className="page">
      <section className="hero">
        <div className="hero__content">
          <span className="eyebrow">Свежая лента</span>
          <div className="skeleton skeleton--title" />
          <div className="skeleton skeleton--text" />
          <div className="skeleton skeleton--text skeleton--short" />
        </div>

        <aside className="hero__aside">
          <div className="stat-card stat-card--skeleton">
            <div className="skeleton skeleton--text skeleton--short" />
            <div className="skeleton skeleton--title skeleton--small" />
          </div>
        </aside>
      </section>

      <section className="section">
        <div className="server-list">
          {Array.from({ length: 4 }).map((_, index) => (
            <article key={index} className="server-list__item">
              <div className="server-list__item-column">
                <div className="skeleton skeleton--pill" />
                <div className="skeleton skeleton--title skeleton--small" />
                <div className="skeleton skeleton--text" />
              </div>

              <div className="server-list__meta">
                <div className="skeleton skeleton--text skeleton--short" />
                <div className="skeleton skeleton--button" />
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
