import { BookCatalog } from './components/BookCatalog';
import { Chat } from './components/Chat';

const App = () => {
  return (
    <div className="app-shell">
      <header className="hero">
        <div>
          <span className="hero__label">React + TypeScript</span>
          <h1>Каталог книг</h1>
          <p>
            Управляйте библиотекой книг, загружайте обложки через REST API и общайтесь с другими
            читателями в реальном времени.
          </p>
        </div>
      </header>

      <main className="content-grid">
        <BookCatalog />
        <Chat />
      </main>
    </div>
  );
};

export default App;
