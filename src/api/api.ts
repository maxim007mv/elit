import axios, { type AxiosRequestConfig } from 'axios';

export const REST_API_BASE_URL = 'http://158.160.203.172:8080';

export type BookId = string | number;

export interface Book {
  id: BookId;
  title: string;
  author: string;
  genre: string;
  description: string;
  year: number;
  imageUrl: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface BooksQueryParams {
  search?: string;
  author?: string;
  genre?: string;
  sortBy?: string;
  sortDirection?: 'asc' | 'desc';
}

export type CreateBookPayload = Omit<Book, 'id' | 'createdAt' | 'updatedAt'>;
export type ReplaceBookPayload = CreateBookPayload;
export type UpdateBookPayload = Partial<CreateBookPayload>;

export interface UploadImageResponse {
  url: string;
}

type BooksResponse =
  | Book[]
  | {
      data?: Book[];
      items?: Book[];
      books?: Book[];
    };

type BookResponse =
  | Book
  | {
      data?: Book;
      book?: Book;
    };

const apiClient = axios.create({
  baseURL: REST_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const extractBooks = (payload: BooksResponse): Book[] => {
  if (Array.isArray(payload)) {
    return payload;
  }

  if (Array.isArray(payload.data)) {
    return payload.data;
  }

  if (Array.isArray(payload.items)) {
    return payload.items;
  }

  if (Array.isArray(payload.books)) {
    return payload.books;
  }

  return [];
};

const extractBook = (payload: BookResponse): Book => {
  if ('id' in payload) {
    return payload;
  }

  if (payload.data) {
    return payload.data;
  }

  if (payload.book) {
    return payload.book;
  }

  throw new Error('Некорректный ответ API книги.');
};

export const api = {
  get: async <TResponse>(url: string, config?: AxiosRequestConfig): Promise<TResponse> => {
    const response = await apiClient.get<TResponse>(url, config);
    return response.data;
  },

  post: async <TBody, TResponse>(
    url: string,
    body?: TBody,
    config?: AxiosRequestConfig,
  ): Promise<TResponse> => {
    const response = await apiClient.post<TResponse>(url, body, config);
    return response.data;
  },

  put: async <TBody, TResponse>(
    url: string,
    body: TBody,
    config?: AxiosRequestConfig,
  ): Promise<TResponse> => {
    const response = await apiClient.put<TResponse>(url, body, config);
    return response.data;
  },

  patch: async <TBody, TResponse>(
    url: string,
    body: TBody,
    config?: AxiosRequestConfig,
  ): Promise<TResponse> => {
    const response = await apiClient.patch<TResponse>(url, body, config);
    return response.data;
  },

  delete: async <TResponse>(url: string, config?: AxiosRequestConfig): Promise<TResponse> => {
    const response = await apiClient.delete<TResponse>(url, config);
    return response.data;
  },
};

export const booksApi = {
  getAll: async (params?: BooksQueryParams): Promise<Book[]> => {
    const response = await api.get<BooksResponse>('/books', { params });
    return extractBooks(response);
  },

  getById: async (id: BookId): Promise<Book> => {
    const response = await api.get<BookResponse>(`/books/${id}`);
    return extractBook(response);
  },

  create: async (payload: CreateBookPayload): Promise<Book> => {
    const response = await api.post<CreateBookPayload, BookResponse>('/books', payload);
    return extractBook(response);
  },

  update: async (id: BookId, payload: ReplaceBookPayload): Promise<Book> => {
    const response = await api.put<ReplaceBookPayload, BookResponse>(`/books/${id}`, payload);
    return extractBook(response);
  },

  patch: async (id: BookId, payload: UpdateBookPayload): Promise<Book> => {
    const response = await api.patch<UpdateBookPayload, BookResponse>(`/books/${id}`, payload);
    return extractBook(response);
  },

  delete: async (id: BookId): Promise<void> => {
    await api.delete<void>(`/books/${id}`);
  },

  uploadImage: async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await apiClient.post<
      UploadImageResponse | string | { data?: UploadImageResponse | string }
    >('/image/url', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    const payload = response.data;

    if (typeof payload === 'string') {
      return payload;
    }

    if (payload && typeof payload === 'object' && 'url' in payload && typeof payload.url === 'string') {
      return payload.url;
    }

    if (payload && typeof payload === 'object' && 'data' in payload) {
      const nestedPayload = payload.data;

      if (typeof nestedPayload === 'string') {
        return nestedPayload;
      }

      if (
        nestedPayload &&
        typeof nestedPayload === 'object' &&
        'url' in nestedPayload &&
        typeof nestedPayload.url === 'string'
      ) {
        return nestedPayload.url;
      }
    }

    throw new Error('Не удалось получить URL загруженного изображения.');
  },
};

export default apiClient;
