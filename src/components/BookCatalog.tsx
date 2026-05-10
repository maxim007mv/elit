import { type FormEvent, useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';

import { booksApi, type Book, type CreateBookPayload } from '../api/api';
import { useCatalog, type CatalogFilters, type CatalogSortKey, type SortDirection } from '../hooks/useCatalog';

interface BookFormValues {
  title: string;
  author: string;
  genre: string;
  description: string;
  year: number;
  imageUrl: string;
  imageFile: FileList;
}

interface FilterFormValues extends CatalogFilters {
  sortKey: CatalogSortKey;
  sortDirection: SortDirection;
}

const emptyBookForm: BookFormValues = {
  title: '',
  author: '',
  genre: '',
  description: '',
  year: new Date().getFullYear(),
  imageUrl: '',
  imageFile: {} as FileList,
};

export const BookCatalog = () => {
  const {
    visibleBooks,
    authors,
    genres,
    loading,
    error,
    filters,
    sort,
    setSort,
    updateFilter,
    resetFilters,
    createBook,
    updateBook,
    deleteBook,
  } = useCatalog();
  const [activeBook, setActiveBook] = useState<Book | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmittingBook, setIsSubmittingBook] = useState<boolean>(false);

  const filterForm = useForm<FilterFormValues>({
    defaultValues: {
      search: filters.search,
      author: filters.author,
      genre: filters.genre,
      sortKey: sort.key,
      sortDirection: sort.direction,
    },
  });

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<BookFormValues>({
    defaultValues: emptyBookForm,
  });

  const watchedSearch = filterForm.watch('search');
  const watchedAuthor = filterForm.watch('author');
  const watchedGenre = filterForm.watch('genre');
  const watchedSortKey = filterForm.watch('sortKey');
  const watchedSortDirection = filterForm.watch('sortDirection');

  useEffect(() => {
    updateFilter('search', watchedSearch ?? '');
    updateFilter('author', watchedAuthor ?? '');
    updateFilter('genre', watchedGenre ?? '');
    setSort({
      key: watchedSortKey ?? 'title',
      direction: watchedSortDirection ?? 'asc',
    });
  }, [setSort, updateFilter, watchedAuthor, watchedGenre, watchedSearch, watchedSortDirection, watchedSortKey]);

  useEffect(() => {
    if (!activeBook) {
      reset(emptyBookForm);
      return;
    }

    reset({
      title: activeBook.title,
      author: activeBook.author,
      genre: activeBook.genre,
      description: activeBook.description,
      year: activeBook.year,
      imageUrl: activeBook.imageUrl,
      imageFile: {} as FileList,
    });
  }, [activeBook, reset]);

  const catalogStats = useMemo(() => `${visibleBooks.length} книг`, [visibleBooks.length]);

  const onSubmit = handleSubmit(async (values: BookFormValues) => {
    try {
      setIsSubmittingBook(true);
      setSubmitError(null);

      let imageUrl = values.imageUrl.trim();
      const file = values.imageFile?.item(0);

      if (file) {
        imageUrl = await booksApi.uploadImage(file);
        setValue('imageUrl', imageUrl);
      }

      const payload: CreateBookPayload = {
        title: values.title.trim(),
        author: values.author.trim(),
        genre: values.genre.trim(),
        description: values.description.trim(),
        year: Number(values.year),
        imageUrl,
      };

      if (activeBook) {
        await updateBook(activeBook.id, payload);
      } else {
        await createBook(payload);
      }

      setActiveBook(null);
      reset(emptyBookForm);
    } catch (requestError) {
      setSubmitError(requestError instanceof Error ? requestError.message : 'Не удалось сохранить книгу.');
    } finally {
      setIsSubmittingBook(false);
    }
  });

  const handleEdit = (book: Book) => {
    setActiveBook(book);
  };

  const handleDelete = async (id: Book['id']) => {
    try {
      await deleteBook(id);
      if (activeBook?.id === id) {
        setActiveBook(null);
        reset(emptyBookForm);
      }
    } catch (requestError) {
      setSubmitError(requestError instanceof Error ? requestError.message : 'Не удалось удалить книгу.');
    }
  };

  const handleCancelEdit = () => {
    setActiveBook(null);
    setSubmitError(null);
    reset(emptyBookForm);
  };

  const handleResetFilters = () => {
    resetFilters();
    filterForm.reset({
      search: '',
      author: '',
      genre: '',
      sortKey: 'title',
      sortDirection: 'asc',
    });
  };

  return (
    <section className="panel">
      <div className="panel__header">
        <div>
          <h2>Каталог книг</h2>
          <p className="panel__subtitle">Фильтрация, сортировка и CRUD для библиотеки.</p>
        </div>
        <span className="badge">{catalogStats}</span>
      </div>

      <form className="filters" onSubmit={(event: FormEvent<HTMLFormElement>) => event.preventDefault()}>
        <label className="field">
          <span>Поиск</span>
          <input type="search" placeholder="Название, автор, жанр" {...filterForm.register('search')} />
        </label>

        <label className="field">
          <span>Автор</span>
          <select {...filterForm.register('author')}>
            <option value="">Все авторы</option>
            {authors.map((author: string) => (
              <option key={author} value={author}>
                {author}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Жанр</span>
          <select {...filterForm.register('genre')}>
            <option value="">Все жанры</option>
            {genres.map((genre: string) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Сортировать по</span>
          <select {...filterForm.register('sortKey')}>
            <option value="title">Названию</option>
            <option value="author">Автору</option>
            <option value="genre">Жанру</option>
            <option value="year">Году</option>
          </select>
        </label>

        <label className="field">
          <span>Направление</span>
          <select {...filterForm.register('sortDirection')}>
            <option value="asc">По возрастанию</option>
            <option value="desc">По убыванию</option>
          </select>
        </label>

        <button className="button button--secondary" type="button" onClick={handleResetFilters}>
          Сбросить
        </button>
      </form>

      <div className="catalog-layout">
        <div className="catalog-list">
          {loading ? <p className="status">Загрузка каталога...</p> : null}
          {error ? <p className="status status--error">{error}</p> : null}
          {!loading && visibleBooks.length === 0 ? <p className="status">Книги не найдены.</p> : null}

          {visibleBooks.map((book: Book) => (
            <article key={book.id} className="book-card">
              <div className="book-card__cover">
                {book.imageUrl ? <img src={book.imageUrl} alt={book.title} /> : <div className="book-card__placeholder">Нет обложки</div>}
              </div>

              <div className="book-card__content">
                <div className="book-card__meta">
                  <h3>{book.title}</h3>
                  <span>{book.author}</span>
                </div>
                <p className="book-card__genre">{book.genre}</p>
                <p className="book-card__description">{book.description}</p>
                <div className="book-card__footer">
                  <span>{book.year}</span>
                  <div className="book-card__actions">
                    <button className="button button--ghost" type="button" onClick={() => handleEdit(book)}>
                      Редактировать
                    </button>
                    <button className="button button--danger" type="button" onClick={() => void handleDelete(book.id)}>
                      Удалить
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="editor-card">
          <div className="editor-card__header">
            <h3>{activeBook ? 'Редактирование книги' : 'Добавить книгу'}</h3>
            {activeBook ? (
              <button className="button button--secondary" type="button" onClick={handleCancelEdit}>
                Отмена
              </button>
            ) : null}
          </div>

          <form className="editor-form" onSubmit={onSubmit}>
            <label className="field">
              <span>Название</span>
              <input
                type="text"
                placeholder="Например, Мастер и Маргарита"
                {...register('title', { required: 'Укажите название книги.' })}
              />
              {errors.title ? <small className="field__error">{errors.title.message}</small> : null}
            </label>

            <label className="field">
              <span>Автор</span>
              <input type="text" placeholder="Автор" {...register('author', { required: 'Укажите автора.' })} />
              {errors.author ? <small className="field__error">{errors.author.message}</small> : null}
            </label>

            <label className="field">
              <span>Жанр</span>
              <input type="text" placeholder="Жанр" {...register('genre', { required: 'Укажите жанр.' })} />
              {errors.genre ? <small className="field__error">{errors.genre.message}</small> : null}
            </label>

            <label className="field">
              <span>Год</span>
              <input
                type="number"
                placeholder="2024"
                {...register('year', {
                  required: 'Укажите год издания.',
                  valueAsNumber: true,
                  min: {
                    value: 0,
                    message: 'Год должен быть положительным.',
                  },
                })}
              />
              {errors.year ? <small className="field__error">{errors.year.message}</small> : null}
            </label>

            <label className="field">
              <span>Ссылка на изображение</span>
              <input type="url" placeholder="https://..." {...register('imageUrl')} />
            </label>

            <label className="field">
              <span>Или загрузите файл</span>
              <input type="file" accept="image/*" {...register('imageFile')} />
            </label>

            <label className="field field--full">
              <span>Описание</span>
              <textarea
                rows={5}
                placeholder="Короткое описание книги"
                {...register('description', { required: 'Добавьте описание книги.' })}
              />
              {errors.description ? <small className="field__error">{errors.description.message}</small> : null}
            </label>

            {submitError ? <p className="status status--error">{submitError}</p> : null}

            <button className="button" disabled={isSubmittingBook} type="submit">
              {isSubmittingBook ? 'Сохранение...' : activeBook ? 'Сохранить изменения' : 'Добавить книгу'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
