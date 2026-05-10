import { useCallback, useEffect, useMemo, useState } from 'react';

import {
  booksApi,
  type Book,
  type BookId,
  type CreateBookPayload,
  type ReplaceBookPayload,
  type UpdateBookPayload,
} from '../api/api';

export type CatalogSortKey = 'title' | 'author' | 'genre' | 'year';
export type SortDirection = 'asc' | 'desc';

export interface CatalogFilters {
  search: string;
  author: string;
  genre: string;
}

export interface CatalogSort {
  key: CatalogSortKey;
  direction: SortDirection;
}

const defaultFilters: CatalogFilters = {
  search: '',
  author: '',
  genre: '',
};

const defaultSort: CatalogSort = {
  key: 'title',
  direction: 'asc',
};

const compareBooks = (left: Book, right: Book, sort: CatalogSort): number => {
  const directionFactor = sort.direction === 'asc' ? 1 : -1;

  if (sort.key === 'year') {
    return directionFactor * ((left.year ?? 0) - (right.year ?? 0));
  }

  return (
    directionFactor *
    String(left[sort.key] ?? '').localeCompare(String(right[sort.key] ?? ''), 'ru', {
      sensitivity: 'base',
    })
  );
};

const uniqueValues = (values: string[]): string[] =>
  Array.from(new Set(values.filter(Boolean))).sort((left, right) =>
    left.localeCompare(right, 'ru', { sensitivity: 'base' }),
  );

export const useCatalog = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [filters, setFilters] = useState<CatalogFilters>(defaultFilters);
  const [sort, setSort] = useState<CatalogSort>(defaultSort);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await booksApi.getAll();
      setBooks(data);
    } catch (requestError) {
      const message = requestError instanceof Error ? requestError.message : 'Не удалось загрузить каталог.';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const upsertBook = useCallback((nextBook: Book) => {
    setBooks((currentBooks: Book[]) => {
      const existingIndex = currentBooks.findIndex((book: Book) => book.id === nextBook.id);

      if (existingIndex === -1) {
        return [nextBook, ...currentBooks];
      }

      const updatedBooks = [...currentBooks];
      updatedBooks[existingIndex] = nextBook;
      return updatedBooks;
    });
  }, []);

  const createBook = useCallback(
    async (payload: CreateBookPayload) => {
      const createdBook = await booksApi.create(payload);
      upsertBook(createdBook);
      return createdBook;
    },
    [upsertBook],
  );

  const updateBook = useCallback(
    async (id: BookId, payload: ReplaceBookPayload) => {
      const updatedBook = await booksApi.update(id, payload);
      upsertBook(updatedBook);
      return updatedBook;
    },
    [upsertBook],
  );

  const patchBook = useCallback(
    async (id: BookId, payload: UpdateBookPayload) => {
      const updatedBook = await booksApi.patch(id, payload);
      upsertBook(updatedBook);
      return updatedBook;
    },
    [upsertBook],
  );

  const deleteBook = useCallback(async (id: BookId) => {
    await booksApi.delete(id);
    setBooks((currentBooks: Book[]) => currentBooks.filter((book: Book) => book.id !== id));
  }, []);

  const updateFilter = useCallback(<TKey extends keyof CatalogFilters>(key: TKey, value: CatalogFilters[TKey]) => {
    setFilters((currentFilters: CatalogFilters) => ({
      ...currentFilters,
      [key]: value,
    }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(defaultFilters);
    setSort(defaultSort);
  }, []);

  const authors = useMemo(() => uniqueValues(books.map((book: Book) => book.author)), [books]);
  const genres = useMemo(() => uniqueValues(books.map((book: Book) => book.genre)), [books]);

  const filteredBooks = useMemo(() => {
    const normalizedSearch = filters.search.trim().toLowerCase();

    return books.filter((book: Book) => {
      const matchesSearch =
        normalizedSearch.length === 0 ||
        [book.title, book.author, book.genre, book.description]
          .join(' ')
          .toLowerCase()
          .includes(normalizedSearch);

      const matchesAuthor = filters.author.length === 0 || book.author === filters.author;
      const matchesGenre = filters.genre.length === 0 || book.genre === filters.genre;

      return matchesSearch && matchesAuthor && matchesGenre;
    });
  }, [books, filters]);

  const visibleBooks = useMemo(
    () => [...filteredBooks].sort((left, right) => compareBooks(left, right, sort)),
    [filteredBooks, sort],
  );

  return {
    books,
    visibleBooks,
    filters,
    sort,
    loading,
    error,
    authors,
    genres,
    setSort,
    setFilters,
    updateFilter,
    resetFilters,
    refresh,
    createBook,
    updateBook,
    patchBook,
    deleteBook,
  };
};
